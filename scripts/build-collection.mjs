import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const out = 'public/assets/collection';
const proof = process.argv[2];
if(proof) mkdirSync(proof,{recursive:true});
const report = {};
const bob = (...args) => execFileSync('bob',args,{encoding:'utf8',maxBuffer:4e6});
for (const name of ['museum','museum-wide','workbench','wabi','bauhaus']) {
  const source = 'design/collection/'+name.split('-')[0]+'.pipe';
  const flags = name.endsWith('-wide') ? ['--set','wide=1'] : [];
  const file = out+'/'+name+'.glb';
  const result = JSON.parse(bob('eval','--json','--scene',...flags,'--out',file,source));
  assert.ok(result.ok && !result.warnings?.length,JSON.stringify(result.warnings));
  const inspected = JSON.parse(bob('inspect','--json',file));
  const parts = Object.values(inspected.parts);
  assert.ok(inspected.ok && parts.length === Object.keys(result.parts).length);
  assert.ok(parts.every(p=>p.watertight && !p.boundary_edges && !p.non_manifold_edges && p.volume>0));
  console.log(name,parts.length,parts.reduce((n,p)=>n+p.tris,0),'triangles');
  report[name] = inspected;
  if (proof) {
    writeFileSync(proof+'/inspection.json',JSON.stringify(report,null,2));
    for (const angle of [0,1]) {
      bob('eval','--preview','--set','preview_angle='+angle,...flags,'--render',proof+'/'+name+'-'+angle+'.png',source);
    }
  }
}
