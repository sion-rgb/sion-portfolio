import { Group, Mesh, CanvasTexture, MeshBasicMaterial, PlaneGeometry } from 'three';

// Only the material-bearing parts belong on stage. BOB's two studio lights
// and inspection camera stay in the editable GLB, outside the live scene.
export async function loadStudy(name) {
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const { scene } = await new GLTFLoader().loadAsync(import.meta.env.BASE_URL + 'assets/collection/' + name + '.glb');
  const root = new Group();
  root.name = name;
  scene.updateMatrixWorld(true);
  scene.traverse(node => {
    if (!node.isMesh) return;
    const part = new Mesh(node.geometry, node.material);
    part.name = node.name;
    part.applyMatrix4(node.matrixWorld);
    root.add(part);
  });
  if (!root.children.length) throw Error('Empty exhibit ' + name);
  return root;
}

export function shade(w,d,opacity=.68) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const gradient = ctx.createRadialGradient(64,64,0,64,64,64);
  gradient.addColorStop(0,'#130f0eff');
  gradient.addColorStop(.53,'#130f0e90');
  gradient.addColorStop(1,'#130f0e00');
  ctx.fillStyle = gradient;
  ctx.fillRect(0,0,128,128);
  const mesh = new Mesh(new PlaneGeometry(w,d),new MeshBasicMaterial({
    map:new CanvasTexture(c),transparent:true,depthWrite:false,opacity
  }));
  mesh.rotation.x = -Math.PI/2;
  mesh.position.y = .002;
  return mesh;
}
