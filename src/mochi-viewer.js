import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export async function createStageViewer(host, url, onLost) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { antialias:true, alpha:false });
  if (!context) throw new Error('WebGL 2 unavailable');
  const renderer = new THREE.WebGLRenderer({canvas,context});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#2c253c');
  const generator = new THREE.PMREMGenerator(renderer);
  const studio = new RoomEnvironment();
  const environment = generator.fromScene(studio, .07);
  studio.dispose();
  generator.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = .65;

  let loaded;
  try {
    loaded = await new GLTFLoader().loadAsync(url);
  } catch (error) {
    environment.dispose();
    renderer.dispose();
    throw error;
  }

  const meshes = new THREE.Group();
  loaded.scene.traverse(object => {
    if (!object.isMesh) return;
    object.updateWorldMatrix(true,false);
    const mesh = new THREE.Mesh(object.geometry,object.material);
    mesh.applyMatrix4(object.matrixWorld);
    meshes.add(mesh);
  });
  scene.add(meshes);
  const bounds = new THREE.Box3().setFromObject(meshes);
  const pivot = bounds.getCenter(new THREE.Vector3());
  const camera = new THREE.PerspectiveCamera(35,1,.1,70);
  camera.position.copy(pivot).add(new THREE.Vector3(5.3,4.1,7.3));
  const key = new THREE.DirectionalLight('#ffe5dc',2.25);
  key.position.set(3,6,4);
  const rim = new THREE.DirectionalLight('#b9b1ff',1.9);
  rim.position.set(-4,5,-2);
  scene.add(key,rim,new THREE.HemisphereLight('#d4d1f6','#6a4c66',1));
  canvas.tabIndex = 0;
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','BOB 微縮舞台。使用方向鍵或拖曳旋轉。');
  host.replaceChildren(canvas);

  const controls = new OrbitControls(camera,canvas);
  controls.target.copy(pivot);
  controls.enableDamping = false;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minPolarAngle = .28;
  controls.maxPolarAngle = 1.53;
  const render = () => {
    renderer.render(scene,camera);
    host.dataset.drawCalls = String(renderer.info.render.calls);
  };
  function fit() {
    if (!host.clientWidth || !host.clientHeight) return;
    renderer.setSize(host.clientWidth,host.clientHeight,false);
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    controls.update();
    render();
  }
  controls.addEventListener('change',render);
  const observer = new ResizeObserver(fit);
  observer.observe(host);
  function rotate(horizontal = Math.PI / 4, vertical = 0) {
    const offset = new THREE.Spherical().setFromVector3(camera.position.clone().sub(pivot));
    offset.theta += horizontal;
    offset.phi = THREE.MathUtils.clamp(offset.phi + vertical,.3,1.51);
    camera.position.setFromSpherical(offset).add(pivot);
    controls.update();
  }
  canvas.addEventListener('keydown',event => {
    const delta = { ArrowLeft:[-.24,0], ArrowRight:[.24,0], ArrowUp:[0,-.15], ArrowDown:[0,.15] }[event.key];
    if (!delta) return;
    event.preventDefault();
    rotate(...delta);
  });
  canvas.addEventListener('webglcontextlost',event => {
    event.preventDefault();
    onLost();
  },{once:true});
  fit();

  return {
    rotate,
    dispose() {
      observer.disconnect();
      controls.dispose();
      meshes.traverse(mesh => {
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        new Set([mesh.material.map,mesh.material.roughnessMap,mesh.material.metalnessMap]).forEach(texture => texture?.dispose());
        mesh.material.dispose();
      });
      environment.dispose();
      renderer.dispose();
      canvas.remove();
      delete host.dataset.drawCalls;
    }
  };
}
