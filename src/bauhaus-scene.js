import * as T from 'three';
import { loadStudy, shade } from './collection.js';

// The four coloured groups share the BOB optical centre (0,1.77,0).
// First withdraw the cell, then the flange and lock, then lift the yoke.
export function createBauhausAssembly(host, refresh) {
  const root = new T.Group();
  const frame = new T.Group();
  frame.position.y = -1.48;
  root.add(frame);
  const groups = {};
  for (const name of ['base','blue','yellow','red','cell']) {
    const group = new T.Group();
    group.name = name;
    groups[name] = group;
    frame.add(group);
  }
  loadStudy('bauhaus').then(model => {
    for (const part of [...model.children]) {
      groups[part.name.split('_')[0]].add(part);
    }
    groups.base.add(shade(6.4,3.62));
    host.dataset.bauhaus = 'ready';
    refresh();
  }).catch(() => { host.dataset.bauhaus = 'poster'; });
  const lift = (x,start,end) => T.MathUtils.smoothstep(x,start,end);
  return { root, update({time,assembly},aspect) {
    const a = assembly;
    root.rotation.set(.31,-.52-.46*a+Math.sin(time*.49)*.115,0);
    root.scale.setScalar(Math.min(1.59,aspect*1.31) * (1-.16*a));
    groups.blue.position.set(0,.38*lift(a,.54,1),-.9*lift(a,.46,1));
    groups.yellow.position.set(0,.38*lift(a,.54,1),-.16*lift(a,.34,.75));
    groups.red.position.set(0,.38*lift(a,.54,1),.84*lift(a,.14,.73));
    groups.cell.position.set(0,.38*lift(a,.54,1),2.13*lift(a,0,.69));
    root.position.set(.38*a,.15-.24*a,0);
  }};
}
