import * as T from 'three';

// Keep the original rig, UVs, skin weights and expressions. The evening fabric is
// shaded in the garment's rest coordinates so the weave follows every fold.
function silk(source) {
  const material = new T.MeshPhysicalMaterial({
    map: source.map,
    alphaTest: source.alphaTest || 0.5,
    side: T.DoubleSide,
    color: 0xffffff,
    roughness: 0.65,
    metalness: 0.08,
    sheen: 0.36,
    sheenColor: 0x619999,
    sheenRoughness: 0.54
  });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec3 stitch;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n stitch = position;'
      );
    shader.fragmentShader =
      'varying vec3 stitch;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      #include <map_fragment>
      float height = stitch.y;
      float radius = atan(stitch.x, stitch.z);
      float pleat = cos(36.*radius);
      float waist = abs(height-.758);
      float metallicThread = 1.-smoothstep(.0012,.0021,min(abs(waist-.011),abs(height-.388)));
      metallicThread = max(metallicThread,1.-smoothstep(.0006,.0013,abs(height-.395)));
      vec3 silkColor = mix(vec3(.009,.034,.054),vec3(.023,.107,.128),.55+.45*pleat);
      silkColor = mix(silkColor,vec3(.012,.068,.09),smoothstep(.51,.73,height));
      silkColor *= .968+.032*cos(870.*height+radius*23.);
      vec2 weave = vec2(radius * 6.,height*23.);
      weave.x += .5*mod(floor(weave.y),2.);
      vec2 motif=abs(fract(weave)-.5);
      float star=1.-smoothstep(.002,.006,(motif.x+.009)*(motif.y+.009));
      metallicThread=max(metallicThread,star*(1.-smoothstep(.43,.72,height))*.7);
      if(waist<.009) silkColor*=.32;
      diffuseColor.rgb *= mix(silkColor,vec3(1.,.69,.31),metallicThread);
    `
      );
  };
  return material;
}

// Mount small accessories in model space, then let the corresponding raw
// humanoid bone carry them. This also keeps them aligned in the floor reflection.
function anchor(vrm, name, x, y, z) {
  const joint = vrm.humanoid.getRawBoneNode(name);
  const mount = new T.Group();
  mount.position.copy(joint.worldToLocal(vrm.scene.localToWorld(new T.Vector3(x, y, z))));
  mount.quaternion
    .copy(joint.getWorldQuaternion(new T.Quaternion()))
    .invert()
    .multiply(vrm.scene.getWorldQuaternion(new T.Quaternion()));
  joint.add(mount);
  return mount;
}

export function dressGuide(vrm) {
  vrm.scene.traverse((mesh) => {
    if (!mesh.isMesh) return;
    const mat = mesh.material;
    if (mat.name.includes('Tops_01')) mesh.material = silk(mat);
    else if (mat.name.includes('Shoes_01'))
      mesh.material = new T.MeshStandardMaterial({
        map: mat.map,
        color: '#242829',
        metalness: 0.2,
        roughness: 0.47,
        alphaTest: 0.5,
        side: T.DoubleSide
      });
    else if (mat.name.includes('_SKIN')) {
      mat.color.set('#ffdfcb');
      mat.shadeColorFactor.set('#e4a5a0');
      mat.shadingToonyFactor = 0.36;
      mat.giEqualizationFactor = 0.57;
      mat.parametricRimColorFactor.set('#71422e');
      mat.parametricRimFresnelPowerFactor = 3.8;
    } else if (mat.name.includes('_HAIR')) {
      mat.parametricRimColorFactor.set('#967253');
      mat.rimLightingMixFactor = 0.38;
      mat.parametricRimFresnelPowerFactor = 3.6;
      mat.matcapFactor.set('#938675');
      // Lift just the centre of the fringe above the eye line.
      const original = mat.onBeforeCompile;
      mat.onBeforeCompile = function (shader, renderer) {
        original.call(this, shader, renderer);
        shader.vertexShader = shader.vertexShader.replace(
          '#include <begin_vertex>',
          `
          #include <begin_vertex>
          float fringe=smoothstep(.035,.052,position.z)*(1.-smoothstep(.038,.062,abs(position.x)));
          transformed.y += .012*fringe*(1.-smoothstep(1.065,1.108,position.y));
        `
        );
      };
    }
  });
  const gold = new T.MeshStandardMaterial({
    color: 0xffce85,
    emissive: 0x926126,
    emissiveIntensity: 0.35,
    roughness: 0.27,
    metalness: 0.69
  });
  const pearl = new T.MeshPhysicalMaterial({
    color: 0xffefcb,
    roughness: 0.23,
    metalness: 0.08,
    clearcoat: 1,
    emissive: 0x674520
  });
  const bead = new T.SphereGeometry(1, 14, 10);
  function jewel(parent, x, y, z, r, m = pearl) {
    const mesh = new T.Mesh(bead, m);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(r);
    parent.add(mesh);
    return mesh;
  }
  const star = new T.Shape();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      r = i % 2 ? 0.26 : 1;
    const x = Math.cos(a) * r,
      y = Math.sin(a) * r * 1.32;
    if (i) star.lineTo(x, y);
    else star.moveTo(x, y);
  }
  star.closePath();
  const starGeo = new T.ExtrudeGeometry(star, {
    depth: 0.1,
    bevelThickness: 0.042,
    bevelSize: 0.04,
    bevelSegments: 2
  });
  function sparkle(parent, x, y, s) {
    const m = new T.Mesh(starGeo, gold);
    m.position.set(x, y, 0);
    m.scale.setScalar(s);
    parent.add(m);
    jewel(parent, x, y, s * 0.14, s * 0.19);
  }
  const clip = anchor(vrm, 'head', 0.057, 1.089, 0.051);
  clip.rotation.y = 0.58;
  clip.rotation.z = 0.22;
  sparkle(clip, 0, 0, 0.013);
  sparkle(clip, 0.014, 0.012, 0.006);
  sparkle(clip, -0.014, -0.009, 0.004);
  const chain = anchor(vrm, 'upperChest', 0, 0.912, 0.086);
  const curve = new T.CatmullRomCurve3(
    [
      [-0.032, 0.037, -0.078],
      [-0.031, 0.018, -0.037],
      [0, 0, 0],
      [0.031, 0.018, -0.037],
      [0.032, 0.037, -0.078]
    ].map((p) => new T.Vector3(...p))
  );
  chain.add(new T.Mesh(new T.TubeGeometry(curve, 30, 0.001, 6, false), gold));
  sparkle(chain, 0, -0.008, 0.0075);
}
