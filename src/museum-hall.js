import { loadStudy } from './collection.js';
import { makeStudies } from './museum-objects.js';
import * as T from 'three';
import { polishedFloor, galleryWash, softGlow } from './museum-light.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { museumStops } from './museum-stops.js';

export const gap = 6.4;
export const endWall = -(museumStops.length - 1) * gap - 5;
const startWall = 9.6;
const depth = startWall - endWall;
const centre = (startWall + endWall) / 2;
export const sideOf = (i) => (i % 2 ? -1 : 1);
const assets = import.meta.env.BASE_URL + 'assets/';
function lettering(line, sub, ink) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = ink;
  ctx.font = 'italic 86px Georgia';
  ctx.fillText(line, 16, 115, 984);
  ctx.fillRect(18, 151, 75, 3);
  ctx.font = '32px "Microsoft JhengHei", sans-serif';
  ctx.fillText(sub, 18, 220, 975);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
}

export function buildHall(scene, renderer, refresh) {
  const pmrem = new T.PMREMGenerator(renderer),
    studio = new RoomEnvironment();
  const lightmap = pmrem.fromScene(studio, 0.04);
  scene.environment = lightmap.texture;
  scene.environmentIntensity = 0.29;
  studio.dispose();
  pmrem.dispose();
  scene.background = new T.Color('#172a49');
  scene.fog = new T.FogExp2('#111a27', 0.021);
  const mobile = matchMedia('(max-width: 780px)').matches;
  const key = new T.DirectionalLight(0xffe4d1, 1.36);
  key.position.set(-3, 5, 4);
  const sky = new T.DirectionalLight(0x9ccaff, 1.06);
  sky.position.set(4, 2, -3);
  scene.add(new T.HemisphereLight(0xfff2e5, 0xb7afbb, 0.81), key, sky);

  const loader = new T.TextureLoader();
  function finish(name, u = 1, v = 1) {
    const tex = loader.load(assets + 'museum/' + name + '.webp', refresh);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(u, v);
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return tex;
  }
  const panorama = finish('harbour');
  panorama.repeat.set(3, 1);
  panorama.offset.x = 0.17;
  const harbour = new T.Mesh(
    new T.CylinderGeometry(49, 49, 38, 120, 1, true),
    new T.MeshBasicMaterial({ map: panorama, side: T.BackSide, fog: false, toneMapped: false })
  );
  harbour.position.set(0, 6.35, centre);
  scene.add(harbour);
  const blockMap = finish('stone', 2, 2),
    plaster = finish('plaster');
  const stone = (color) => new T.MeshStandardMaterial({ color, roughness: 0.82 });
  const cream = stone('#685e58'),
    trim = stone('#625249'),
    cove = stone('#393c46');
  cream.map = blockMap;
  trim.map = blockMap;
  cove.map = plaster;
  const wood = new T.MeshStandardMaterial({ color: '#b9a28a', map: finish('walnut'), roughness: 0.5 });
  const brass = new T.MeshStandardMaterial({ color: '#dea970', metalness: 0.77, roughness: 0.28 });
  const patina = new T.MeshStandardMaterial({ color: '#665331', metalness: 0.66, roughness: 0.32 });
  const dark = stone('#26282d'),
    linen = stone('#f7e7c9');
  const glow = new T.MeshBasicMaterial({ color: new T.Color(2.6, 1.35, 0.49) });
  const lightStrip = new T.MeshBasicMaterial({ color: '#f5c687', toneMapped: false });
  const halo = softGlow();
  function bloom(parent, x, y, z, size) {
    const sprite = new T.Sprite(halo);
    sprite.position.set(x, y, z);
    sprite.scale.setScalar(size);
    parent.add(sprite);
  }
  const floor = polishedFloor(renderer, finish('terrazzo'), mobile, depth + 0.5);
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = centre;
  scene.add(floor);
  const shell = new T.Group(),
    cube = new T.BoxGeometry(),
    unitPlane = new T.PlaneGeometry();
  const cylinder = new T.CylinderGeometry(1, 1, 1, 22);

  function solid(parent, geometry, material, x, y, z, w, h, d, rz = 0) {
    const m = new T.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    m.rotation.z = rz;
    parent.add(m);
    return m;
  }
  const box = (parent, mat, x, y, z, w, h, d) => solid(parent, cube, mat, x, y, z, w, h, d);
  function label(parent, line, sub, ink, x, y, z, w) {
    const m = new T.Mesh(unitPlane, lettering(line, sub, ink));
    m.position.set(x, y, z);
    m.scale.set(w, w / 4, 1);
    parent.add(m);
  }
  for (const side of [-1, 1]) {
    box(shell, patina, side * 3.36, 0.004, centre, 0.034, 0.006, depth);
    box(shell, lightStrip, side * 3.36, 0.009, centre, 0.009, 0.002, depth);
    box(shell, brass, side * 3.18, 0.005, centre, 0.012, 0.006, depth);
    box(shell, wood, side * 3.98, 5.14, centre, 1.04, 1.4, depth);
    box(shell, glow, side * 3.53, 4.43, centre, 0.055, 0.036, depth);
  }
  box(shell, dark, 0, 6.1, centre, 9.4, 0.2, depth);
  for (let z = 9; z >= endWall; z -= 0.34) box(shell, wood, 0, 5.92, z, 8.9, 0.12, 0.14);
  const orbit = new T.TorusGeometry(1, 0.013, 8, 80);
  const glass = new T.SphereGeometry(1, 20, 14);
  for (let z = 6.2; z >= endWall + 1; z -= 6.4) {
    box(shell, patina, 0, 5.17, z, 0.025, 1.48, 0.025);
    for (let k = 0; k < 2; k++) {
      const radius = 1.27 - k * 0.39;
      const lamp = solid(shell, orbit, glow, 0, 4.38 + k * 0.19, z, radius, radius, 1);
      lamp.rotation.x = Math.PI / 2 + 0.08 * (k ? 1 : -1);
      const rim = solid(shell, orbit, brass, 0, 4.42 + k * 0.19, z, radius, radius, 2);
      rim.rotation.copy(lamp.rotation);
      for (const dir of [-1, 1]) box(shell, patina, dir * radius, 5.18, z, 0.009, 1.58, 0.009);
    }
    solid(shell, glass, glow, 0, 4.24, z, 0.128, 0.128, 0.128);
    bloom(shell, 0, 4.24, z, 0.97);
  }
  // Extruded transverse arches form actual thresholds between the galleries.
  const arch = new T.Shape();
  arch.moveTo(-4.5, -2.28);
  arch.lineTo(-4.5, 3.72);
  arch.lineTo(4.5, 3.72);
  arch.lineTo(4.5, -2.28);
  arch.lineTo(3.72, -2.28);
  arch.lineTo(3.72, 0);
  arch.absellipse(0, 0, 3.72, 3.22, 0, Math.PI, false);
  arch.lineTo(-3.72, -2.28);
  arch.closePath();
  const archGeo = new T.ExtrudeGeometry(arch, { depth: 0.43, bevelEnabled: false, curveSegments: 40 });
  const uv = archGeo.getAttribute('uv');
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.4, uv.getY(i) * 0.4);
  const band = new T.Shape();
  band.absellipse(0, 0, 3.75, 3.25, 0, Math.PI, false);
  band.absellipse(0, 0, 3.6, 3.1, Math.PI, 0, true);
  band.closePath();
  const bandGeo = new T.ExtrudeGeometry(band, { depth: 0.06, bevelEnabled: false, curveSegments: 38 });
  for (let z = 3.25; z >= endWall; z -= gap * 2) {
    solid(shell, archGeo, cream, 0, 2.28, z, 1, 1, 1);
    const strip = new T.Mesh(bandGeo, lightStrip);
    strip.position.set(0, 2.28, z + 0.45);
    strip.scale.set(0.977, 0.978, 0.28);
    shell.add(strip);
    for (const face of [-0.05, 0.44]) solid(shell, bandGeo, patina, 0, 2.28, z + face, 1, 1, 1);
    for (const s of [-1, 1]) {
      box(shell, lightStrip, s * 3.66, 1.21, z + 0.502, 0.016, 2.1, 0.02);
      for (const h of [.27,2.14,2.38]) box(shell, brass, s * 3.91, h, z + .21, .69, .019, .745);
      box(shell, trim, s * 3.91, 0.13, z + 0.21, 0.67, 0.26, 0.73);
      box(shell, trim, s * 3.91, 2.26, z + 0.21, 0.67, 0.18, 0.73);
      for (let k = 0; k < 5; k++)
        box(shell, cove, s * (3.68 + k * 0.08), 1.19, z + 0.458, 0.03, 1.9, 0.045);
    }
  }
  const wash = galleryWash();
  const walls = [
    '#957c61',
    '#948575',
    '#627579',
    '#8c6954',
    '#96645c',
    '#50687a',
    '#aa8a6f',
    '#574b68',
    '#716e59'
  ].map((color) => {
    const m = stone(color);
    m.map = plaster;
    m.emissive.set(color);
    m.emissiveMap = wash;
    m.emissiveIntensity = 1.3;
    return m;
  });
  function windowBay(parent) {
    box(parent, dark, 0, 0.167, -0.12, gap, 0.33, 0.3);
    box(parent, patina, 0, 0.354, 0.03, gap, 0.06, 0.18);
    box(parent, lightStrip, 0, 0.18, 0.05, gap, 0.018, 0.02);
    box(parent, wood, 0, 5.26, -0.12, gap, 1.49, 0.32);
    for (const u of [-3.15, -1.59, 0, 1.59, 3.15]) {
      box(parent, dark, u, 2.46, -0.12, 0.068, 4.25, 0.16);
      box(parent, patina, u - 0.017, 2.46, -0.025, 0.015, 4.25, 0.035);
    }
    box(parent, dark, 0, 3.82, -0.12, gap, 0.056, 0.12);
    box(parent, patina, 0, 1.007, 0.12, gap, 0.035, 0.055);
    for (const u of [-2.97, 2.97]) box(parent, patina, u, 0.63, 0.12, 0.028, 0.75, 0.028);
    box(parent, wood, 0, 0.43, 0.65, 2.38, 0.095, 0.52);
    box(parent, dark, 0, 0.512, 0.65, 2.3, 0.075, 0.5);
    for (const u of [-0.89, 0.89]) box(parent, patina, u, 0.2, 0.65, 0.08, 0.4, 0.39);
  }
  const study = makeStudies({ solid, box, brass, dark, lightStrip, glass, orbit, cylinder });
  const works = [];
  const cabinets = [];
  const contact = document.createElement('canvas');
  contact.width = contact.height = 128;
  const ink = contact.getContext('2d');
  const falloff = ink.createRadialGradient(64,64,0,64,64,64);
  falloff.addColorStop(0,'#130f0df5');
  falloff.addColorStop(.6,'#130f0d96');
  falloff.addColorStop(1,'#130f0d00');
  ink.fillStyle = falloff;
  ink.fillRect(0,0,128,128);
  const shadow = new T.MeshBasicMaterial({map:new T.CanvasTexture(contact),transparent:true,depthWrite:false});
  const titles = ['Meridian','Optics','Cinema','Layers','Hanami','Harbour','Rhythm','BOB Stage','PicoPals'];
  const models = [];
  for (let i = 0; i < museumStops.length; i++) {
    const stop = museumStops[i],
      sign = sideOf(i),
      z = -i * gap;
    const bay = new T.Group();
    bay.position.set(sign * 4.5, 0, z);
    bay.rotation.y = (-sign * Math.PI) / 2;
    shell.add(bay);
    box(bay, dark, 0, 3, -0.13, gap + 0.02, 6, 0.26);
    for (const s of [-1, 1]) {
      for (let n = 0; n < 9; n++) box(bay, wood, s * (2.57 + n * 0.073), 2.25, 0.065, 0.046, 4.23, 0.136);
      box(bay, glow, s * 2.51, 2.26, 0.079, 0.021, 3.98, 0.029);
      box(bay, brass, s * 2.47, 2.245, 0.115, 0.018, 3.87, 0.05);
    }
    box(bay, glow, 0, 0.087, 0.191, gap, 0.018, 0.024);
    for (const u of [-1.54, 0, 1.54]) {
      solid(bay, cylinder, dark, u, 4.34, 0.64, 0.086, 0.28, 0.086);
      solid(bay, cylinder, glow, u, 4.196, 0.64, 0.061, 0.01, 0.061);
      bloom(bay, u, 4.174, 0.64, 0.51);
    }
    box(bay, walls[i], 0, 2.18, 0.035, 4.98, 3.95, 0.09);
    box(bay, dark, 0, .035, .115, gap, .068, .19);
    for (const h of [.115,.291]) box(bay, patina, 0, h, .189, gap, .014, .014);
    box(bay, wood, 0, 0.175, 0.095, gap, 0.33, 0.18);
    box(bay, brass, 0, 0.35, 0.18, gap, 0.027, 0.035);
    box(bay, brass, 0, 4.14, 0.1, 5, 0.027, 0.035);
    label(
      bay,
      stop.english,
      String(i + 1).padStart(2, '0') + '   /   ' + stop.title,
      '#fff1ce',
      0,
      i === 5 ? 3.25 : 3.38,
      0.105,
      3.14
    );
    const mount = box(bay, brass, 0, 1.91, 0.166, 2.08, 1.51, 0.13);
    const mat = box(bay, linen, 0, 1.91, 0.24, 2, 1.44, 0.03);
    const picture = new T.Mesh(unitPlane, new T.MeshBasicMaterial({ color: '#e8dfcf', toneMapped: false }));
    picture.position.set(0, 1.91, 0.262);
    bay.add(picture);
    const back = box(bay, dark, 0, 1.89, .093, 2.18, 1.59, .025);
    const edge = box(bay, patina, 0, 1.91, .231, 2.02, 1.48, .012);
    works.push({ picture, mat, mount, back, edge });
    box(bay, brass, 0, 2.88, 0.26, 1.06, 0.06, 0.35);
    box(bay, glow, 0, 2.846, 0.34, 0.99, 0.016, 0.14);
    const px = -1.9, width = stop.model ? 1.42 : .68, depth = stop.model ? .97 : .68;
    const plinthZ = stop.model ? .61 : .54;
    const stand = new T.Group();
    stand.position.set(px,0,plinthZ);
    bay.add(stand);
    const proxy = box(stand, dark, 0, .465, 0, width, .93, depth);
    cabinets.push({ stand, proxy, z, wide: Boolean(stop.model) });
    const floorShade = solid(bay, unitPlane, shadow, px,.012,plinthZ,width*1.78,depth*1.72,1);
    floorShade.rotation.x = -Math.PI/2;
    const objectShade = solid(bay, unitPlane, shadow, px,.931,plinthZ,width*.97,depth*.94,1);
    objectShade.rotation.x = -Math.PI/2;
    label(bay, titles[i], String(i+1).padStart(2,'0')+'   /   '+stop.short,
      '#ffe0a7', px, .629, plinthZ+depth/2+.009, .37);
    if (stop.model) {
      const mount = new T.Group();
      mount.position.set(px, 0.93, 0.61);
      bay.add(mount);
      models.push({mount,path:stop.model,z});
    } else {
      study(bay, i >= 8 ? i - 1 : i);
    }
    const windows = new T.Group();
    windows.position.set(-sign * 4.5, 0, z);
    windows.rotation.y = (sign * Math.PI) / 2;
    shell.add(windows);
    windowBay(windows);
  }
  // A glazed foyer and a separate end wall give the route a start and a destination.
  for (const sign of [-1, 1]) {
    const side = new T.Group();
    side.position.set(sign * 4.5, 0, gap);
    side.rotation.y = (-sign * Math.PI) / 2;
    shell.add(side);
    if (sign > 0) windowBay(side);
    else {
      box(side, wood, 0, 3, -0.13, gap, 6, 0.26);
      for (let n = 0; n < 68; n++) box(side, patina, -3.18 + n * 0.094, 2.5, 0.06, 0.024, 5, 0.12);
      box(side, dark, 0, 2, 0.12, 3.66, 2.68, 0.1);
      label(
        side,
        'Sion Ng',
        '創  作  博  物  館      /      H O N G   K O N G',
        '#ffda9e',
        0,
        2.05,
        0.18,
        3.05
      );
      box(side, glow, 0, 0.08, 0.16, gap, 0.019, 0.02);
    }
    box(shell, wood, sign * 4.5, 3, endWall + 0.9, 0.26, 6, 2.15);
  }
  for (const z of [startWall, endWall]) {
    box(shell, dark, 0, 3, z, 9, 6, 0.3);
    for (const s of [-1, 1]) box(shell, glow, s * 2.1, 2.35, z - Math.sign(z) * 0.17, 0.019, 4.65, 0.025);
  }
  label(
    shell,
    'Sion Ng',
    'H O N G   K O N G     /     C O L L E C T I O N',
    '#e9c584',
    0,
    2.16,
    endWall + 0.2,
    3.6
  );

  // Instance repeated architectural parts; unique art and lettering stay individually addressable.
  shell.updateMatrixWorld(true);
  const groups = new Map();
  shell.traverse((m) => {
    if (!m.isMesh || cabinets.some(c => c.proxy === m) || m.geometry === unitPlane || works.some((w) => w.mat === m || w.mount === m || w.back === m || w.edge === m)) return;
    const key = m.geometry.uuid + m.material.uuid;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(m);
  });
  for (const batch of groups.values()) {
    const first = batch[0],
      inst = new T.InstancedMesh(first.geometry, first.material, batch.length);
    batch.forEach((m, k) => {
      inst.setMatrixAt(k, m.matrixWorld);
      m.removeFromParent();
    });
    inst.computeBoundingSphere();
    scene.add(inst);
  }
  scene.add(shell);
  for (const wide of [false,true]) {
    const key = wide ? 'museum-wide' : 'museum';
    loadStudy(key).then(object => {
      object.getObjectByName('reveal').material.emissive.set('#ffc579');
      for (const item of cabinets.filter(c => c.wide === wide)) {
        item.proxy.visible = false;
        item.detail = object.clone();
        item.stand.add(item.detail);
      }
      renderer.domElement.dataset[wide ? 'wideCabinet' : 'cabinet'] = 'ready';
      refresh();
    }).catch(() => { renderer.domElement.dataset.cabinet = 'proxy'; });
  }
  works.forEach(({ picture, mat, mount, back, edge }, i) => {
    loader.load(assets + museumStops[i].image, (tex) => {
      tex.colorSpace = T.SRGBColorSpace;
      const r = tex.image.width / tex.image.height,
        w = Math.min(2.65, 1.59 * r),
        h = w / r;
      picture.scale.set(w, h, 1);
      picture.material.color.set('white');
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      picture.material.map = tex;
      picture.material.needsUpdate = true;
      mat.scale.set(w + 0.13, h + 0.13, 0.03);
      edge.scale.set(w+.17,h+.17,.012);
      back.scale.set(w+.28,h+.28,.025);
      mount.scale.set(w + 0.22, h + 0.22, 0.13);
      refresh();
    });
  });
  const dustPositions = new Float32Array(240 * 3);
  for (let k = 0; k < 240; k++) {
    dustPositions[k * 3] = Math.sin(k * 3.73) * 3.86;
    dustPositions[k * 3 + 1] = 2 + Math.cos(k * 1.329) * 1.66;
    dustPositions[k * 3 + 2] = 9 - ((k * 2.357) % (depth - 2));
  }
  const particles = new T.BufferGeometry();
  particles.setAttribute('position', new T.BufferAttribute(dustPositions, 3));
  const dust = new T.Points(
    particles,
    new T.PointsMaterial({
      color: '#ffe6b2',
      size: 0.023,
      transparent: true,
      map: halo.map,
      opacity: 0.55,
      depthWrite: false,
      blending: T.AdditiveBlending
    })
  );
  scene.add(dust);
  return (time, visitorZ) => {
    dust.position.y = Math.sin(time * 0.38) * 0.16;
    dust.position.x = Math.sin(time * 0.21) * 0.1;
    for (const {z, detail, proxy} of cabinets) {
      if (!detail) continue;
      detail.visible = Math.abs(visitorZ-z) < 7;
      proxy.visible = !detail.visible;
    }
    for (const model of models) {
      const distance = Math.abs(visitorZ - model.z);
      model.mount.visible = distance < 12;
      if (distance > 18 || model.loading) continue;
      model.loading = import('three/addons/loaders/GLTFLoader.js')
        .then(({ GLTFLoader }) => new GLTFLoader().loadAsync(assets + model.path))
        .then(({scene: object}) => {
          const stage = new T.Group();
          object.updateMatrixWorld(true);
          object.traverse(mesh => {
            if (!mesh.isMesh) return;
            const part = new T.Mesh(mesh.geometry,mesh.material);
            part.applyMatrix4(mesh.matrixWorld);
            stage.add(part);
          });
          const bounds = new T.Box3().setFromObject(stage);
          stage.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-0.27);
          stage.position.y = -bounds.min.y * 0.27;
          stage.scale.setScalar(0.27);
          model.mount.add(stage);
          renderer.domElement.dataset.mochiExhibit = 'ready';
          refresh();
        }).catch(() => {
          renderer.domElement.dataset.mochiExhibit = 'unavailable';
        });
    }
  };
}
