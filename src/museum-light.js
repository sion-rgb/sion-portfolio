import * as T from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

// The stone and the reflected view share a surface, so no transparent duplicate
// floor has to compete with the glass, the hair or the contact shadow.
export function polishedFloor(renderer, stone, mobile, depth = 60) {
  const geometry = new T.PlaneGeometry(9.2, depth);
  if (!renderer.extensions.has('EXT_color_buffer_float')) {
    return new T.Mesh(
      geometry,
      new T.MeshStandardMaterial({
        color: '#665f57',
        map: stone,
        roughness: 0.34,
        metalness: 0.26
      })
    );
  }
  const shader = {
    ...Reflector.ReflectorShader,
    uniforms: { ...Reflector.ReflectorShader.uniforms, stone: { value: null } },
    vertexShader: `
      uniform mat4 textureMatrix;
      varying vec4 mirror;
      varying vec2 floorUV;
      varying float grazing;
      void main() {
        floorUV = uv;
        mirror = textureMatrix * vec4(position, 1.);
        vec4 world = modelMatrix * vec4(position, 1.);
        grazing = 1. - abs(normalize(cameraPosition-world.xyz).y);
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform sampler2D stone;
      varying vec4 mirror;
      varying vec2 floorUV;
      varying float grazing;
      void main() {
        vec2 tiles = floorUV * vec2(6., 40.);
        vec3 grain = texture2D(stone, tiles).rgb;
        vec2 coord = mirror.xy / mirror.w;
        coord.y += (grain.r-.4)*.004;
        vec2 blur = vec2(.001, .002 + .006*grazing);
        vec3 gloss = texture2D(tDiffuse,coord).rgb * .34;
        gloss += (texture2D(tDiffuse,coord+blur).rgb + texture2D(tDiffuse,coord-blur).rgb)*.21;
        gloss += (texture2D(tDiffuse,coord+blur*2.).rgb + texture2D(tDiffuse,coord-blur*2.).rgb)*.12;
        vec2 f = min(fract(tiles),1.-fract(tiles)) / max(fwidth(tiles),vec2(.0001));
        float seam = smoothstep(.05,.725,min(f.x,f.y));
        float edge = smoothstep(.0,.13,min(floorUV.x,1.-floorUV.x));
        vec3 base = grain * vec3(.093,.098,.12) * (.63+.37*edge);
        vec3 color = base + min(gloss,vec3(2.8))*(.12+.29*pow(grazing,3.));
        gl_FragColor = vec4(color*(.76+.24*seam), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  };
  const floor = new Reflector(geometry, {
    shader,
    clipBias: 0.003,
    multisample: 0,
    textureWidth: mobile ? 384 : 768,
    textureHeight: mobile ? 432 : 480
  });
  floor.material.uniforms.stone.value = stone;
  return floor;
}

// Bake soft pools of lamplight into the wall finish instead of running a
// separate shadow-casting spotlight for every painting.
export function galleryWash() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#31343e';
  ctx.fillRect(0, 0, 512, 512);
  const light = ctx.createRadialGradient(256, 164, 4, 256, 240, 275);
  light.addColorStop(0, '#fff3d4');
  light.addColorStop(0.48, '#e2cdae');
  light.addColorStop(0.84, '#82694f');
  light.addColorStop(1, '#393b41');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 512, 512);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

export function softGlow() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, '#ffdf9fe6');
  gradient.addColorStop(0.18, '#ffc78773');
  gradient.addColorStop(0.39, '#ffaf622b');
  gradient.addColorStop(1, '#ff9a3100');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  return new T.SpriteMaterial({
    map,
    transparent: true,
    opacity: 0.54,
    blending: T.AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  });
}
