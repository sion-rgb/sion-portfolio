import { dressGuide } from './museum-costume.js';
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VRMLoaderPlugin } from '@pixiv/three-vrm';
import walkLines from './museum-walk-lines.json';
import mouthCues from './museum-mouth.json';

export async function loadGuide(parent, onProgress) {
  const loader = new GLTFLoader();
  loader.register((parser) => new VRMLoaderPlugin(parser));
  const gltf = await loader.loadAsync(import.meta.env.BASE_URL + 'assets/museum/RAI.vrm', onProgress);
  const vrm = gltf.userData.vrm;
  const bones = {};
  for (const name of Object.keys(vrm.humanoid.normalizedHumanBones)) {
    bones[name] = vrm.humanoid.getNormalizedBoneNode(name);
  }
  const rotate = (name, x, y, z) => bones[name]?.rotation.set(x, y, z);
  dressGuide(vrm);
  const head = bones.head.getWorldPosition(new T.Vector3());
  vrm.scene.scale.setScalar(1.49 / head.y);
  vrm.scene.traverse((m) => {
    if (m.isMesh) {
      m.frustumCulled = false;
      m.castShadow = true;
    }
  });
  parent.add(vrm.scene);
  // Simulate hair in the moving guide's own space, including reverse walks and reduced-motion jumps.
  parent.updateWorldMatrix(true, true);
  for (const joint of vrm.springBoneManager?.joints ?? []) {
    joint.center = parent;
    if (joint.bone.name.includes('Hair')) {
      joint.settings.dragForce = .56;
      joint.settings.stiffness = Math.max(1.25,joint.settings.stiffness);
    } else {
      joint.settings.dragForce = 0.72;
      joint.settings.stiffness = Math.max(joint.settings.stiffness, 1.6);
    }
  }
  vrm.springBoneManager?.reset();
  const previous = parent.position.clone();
  let heading = parent.rotation.y;
  const hips = bones.hips.position.clone();
  const upper = bones.leftLowerLeg.position.length();
  const lower = bones.leftFoot.position.length();
  const stride = 1.18;
  let phase = 0,
    clock = 0,
    walk = 0,
    gesture = 0,
    opening = 0,
    wave = 0.8;
  return function animate({ dt, meters, walking, index, audio, welcome, turnToArt, reduced }) {
    clock += dt;
    phase = (phase + meters / stride) % 1;
    walk = T.MathUtils.damp(walk, walking ? 1 : 0, 12, dt);
    const speaking = !audio.paused && !audio.ended;
    const point = speaking ? 0.6 + 0.4 * Math.sin(Math.min(audio.currentTime, 20) * 0.88) : 0.34;
    gesture = T.MathUtils.damp(gesture, walking || welcome ? 0 : point, 4, dt);
    const greeting = welcome && !reduced && clock % 9 < 4.2;
    wave = T.MathUtils.damp(wave, greeting ? 1 : 0, 3.6, dt);
    const swing = Math.cos(phase * 2 * Math.PI) * walk;
    const drop = (0.014 + 0.027 * swing * swing) * walk;
    // Two-link sagittal leg solve. During stance the ankle travels back by
    // precisely the forward distance of the root. A bent knee clears the floor on return.
    function placeFoot(side, step) {
      const t = step < 0.5 ? step * 2 : (step - 0.5) * 2;
      const lift = step < 0.5 ? 0 : Math.sin(t * Math.PI);
      const forward =
        (((step < 0.5 ? 0.5 - t : t * t * (3 - 2 * t) - 0.5) * stride * 0.5) / vrm.scene.scale.x) * walk;
      const down = upper + lower - drop - lift * 0.063 * walk;
      const d = Math.min(upper + lower, Math.hypot(forward, down));
      const flex = Math.acos(
        T.MathUtils.clamp((d * d - upper * upper - lower * lower) / (2 * upper * lower), -1, 1)
      );
      const hip =
        -Math.atan2(forward, down) - Math.atan2(lower * Math.sin(flex), upper + lower * Math.cos(flex));
      rotate(side + 'UpperLeg', hip, 0, 0);
      rotate(side + 'LowerLeg', flex, 0, 0);
      rotate(side + 'Foot', -hip - flex + lift * 0.23 * walk, 0, 0);
    }
    for (const [side, dir] of [
      ['left', 1],
      ['right', -1]
    ]) {
      const step = swing * dir;
      placeFoot(side, (phase + (dir === 1 ? 0 : 0.5)) % 1);
      const present = dir === Math.sign(turnToArt) ? gesture : 0;
      const greet = side === 'right' ? wave : 0;
      rotate(
        side + 'UpperArm',
        0.35 * step - 0.24 * present - 0.24 * greet,
        dir * 0.06,
        -dir * (1.32 - 0.83 * present - 0.59 * greet)
      );
      rotate(
        side + 'LowerArm',
        -0.06 - 0.25 * present,
        dir * (-0.29 - 0.35 * present - 0.18 * greet),
        dir * (0.07 + 0.35 * present + (1.89 + 0.11 * Math.sin(5.4 * clock)) * greet)
      );
      rotate(
        side + 'Hand',
        -1.3 * greet + dir * 0.68 * present,
        dir * 0.12,
        dir * (present * 0.18 + greet * Math.sin(clock * 5) * 0.16)
      );
    }
    const breathe = reduced ? 0 : Math.sin(clock * 1.85);
    bones.hips.position.set(hips.x + 0.016 * swing, hips.y - drop, hips.z);
    rotate('hips', 0.02 * walk, 0.044 * swing, 0.024 * swing);
    rotate('chest', -0.04 * walk + 0.008 * breathe, -0.12 * swing, 0.014 * breathe);
    const glance = walking && !reduced ? Math.max(0, Math.sin(clock * 1.46)) ** 5 : 0;
    rotate('upperChest', 0.014 * breathe, -0.16 * glance, 0.013 * breathe);
    rotate('neck', 0.012 * breathe, -0.18 * glance, 0.026 * wave);
    rotate(
      'head',
      -0.05 + 0.024 * breathe,
      turnToArt * 0.1 * gesture - 0.42 * glance,
      0.035 * breathe - 0.05 * wave
    );
    for (const digit of ['Index', 'Middle', 'Ring', 'Little']) {
      const fan = { Index: -0.13, Middle: -0.025, Ring: 0.07, Little: 0.2 }[digit];
      rotate('right' + digit + 'Proximal', 0, fan * wave, -0.045 - 0.19 * (1 - wave));
      rotate('left' + digit + 'Proximal', 0, 0, 0.05 + 0.11 * (1 - gesture));
    }
    const cues = walking ? walkLines[index].mouth : mouthCues[index];
    const mouth = speaking && cues?.[Math.floor(audio.currentTime * 16)] === '1' ? 0.54 : 0;
    opening = T.MathUtils.damp(opening, mouth, 24, dt);
    const blink = clock % 4.56;
    vrm.expressionManager.setValue('aa', opening);
    vrm.expressionManager.setValue('blink', reduced ? 0 : Math.max(0, 1 - Math.abs(blink - 0.15) / 0.11));
    vrm.expressionManager.setValue('happy', welcome ? 0.16 : 0.085);
    parent.updateWorldMatrix(true, false);
    // A direct station jump must not inject a full corridor's velocity
    // into the hair or the dress. Rebase springs after the pose change.
    if (previous.distanceToSquared(parent.position) > .25 || Math.abs(heading-parent.rotation.y) > .78) {
      vrm.humanoid.update();
      vrm.scene.updateMatrixWorld(true);
      vrm.springBoneManager?.reset();
    }
    previous.copy(parent.position);
    heading = parent.rotation.y;
    vrm.update(Math.min(dt, 0.05));
  };
}
