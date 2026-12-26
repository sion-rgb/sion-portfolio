import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { projects, creativeWorks, experience } from '../src/data.js';
import { museumStops } from '../src/museum-stops.js';
assert.equal(projects.length,17);
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
for(const p of projects){assert.ok(['games','tools','content'].includes(p.category));for(const image of [p.image,p.stillImage].filter(Boolean))assert.ok(existsSync(`public/assets/${image}`),`Missing ${image}`);for(const link of p.links??[])assert.equal(new URL(link.url).protocol,'https:');}
for(const work of creativeWorks){assert.ok(existsSync(`public/assets/${work.image}`));assert.ok(new URL(work.link).protocol==='https:');}
assert.equal(experience.length,6);
assert.ok(existsSync('public/documents/Sion_Ng_CV.pdf'));
assert.ok(existsSync('public/documents/Sion_Ng_Visual_Portfolio.pdf'));
assert.ok(existsSync('public/assets/sion-portrait.jpg'));
assert.ok(existsSync('public/assets/social-cover.jpg'));
assert.ok(existsSync('public/assets/wabi-stone-moss.png'));
assert.ok(existsSync('public/assets/wabi-studio-1k.hdr'));
const html=readFileSync('index.html','utf8');
assert.ok(html.includes('zh-Hant-HK'));assert.ok(html.includes('為維護期間後台數據'));
const auralis=projects.find(p=>p.id==='auralis-player');
assert.ok(auralis.links.some(link=>link.url.endsWith('/v1.1.0-preview.2')));
assert.ok(auralis.links.some(link=>link.url.includes('/auralis-windows/releases/tag/v1.0.0')));
for(const id of ['pixel-media-toolbox','canto-suite','auto-publisher','meilin-desktop-pet']){const p=projects.find(item=>item.id===id);assert.ok(p?.links?.some(link=>link.url.includes(`/sion-rgb/${id}/releases/`)));}
assert.ok(projects.find(p=>p.id==='meilin-desktop-pet').stillImage);
assert.ok(projects.find(p=>p.id==='sakura-sprint').description.includes('PARTIAL'));
for(const id of ['tidal-odyssey','roadster-rocket-lab']){const p=projects.find(item=>item.id===id);assert.ok(p);assert.ok(new URL(p.repositoryUrl).protocol==='https:');assert.ok(new URL(p.demo).protocol==='https:');}
assert.ok(html.includes('theme-toggle'));assert.ok(readFileSync('src/scene.js','utf8').includes('createWabiGarden'));
const sources=JSON.parse(readFileSync('public/sources.json','utf8').replace(/^\uFEFF/,''));for(const id of ['tidal-odyssey','roadster-rocket-lab','pixel-media-toolbox','canto-suite','auto-publisher','auralis-windows','meilin-desktop-pet'])assert.ok(sources.github_repositories.some(repo=>repo.name===id));for(const asset of ['wabi-stone-moss.png','wabi-studio-1k.hdr','meilin-hello.gif','meilin-still.webp'])assert.ok(sources.assets.some(item=>item.asset===asset));
const cues=JSON.parse(readFileSync('src/museum-cues.json','utf8'));
const mouths=JSON.parse(readFileSync('src/museum-mouth.json','utf8'));
const walks=JSON.parse(readFileSync('src/museum-walk-lines.json','utf8'));
assert.equal(museumStops.length,8);assert.equal(cues.length,8);assert.equal(mouths.length,8);assert.equal(walks.length,8);
for(let i=0;i<8;i++){
  assert.ok(existsSync(`public/assets/${museumStops[i].image}`));
  if (museumStops[i].narrated !== false) {
    for(const type of ['stop','walk'])assert.ok(existsSync(`public/assets/museum/${type}-${i}.mp3`));
  }
  assert.ok(/^[01]+$/.test(mouths[i])&&/^[01]+$/.test(walks[i].mouth));
  assert.deepEqual(cues[i][0],[0,0]);
  for(let j=1;j<cues[i].length;j++)assert.ok(cues[i][j][0]>cues[i][j-1][0]&&cues[i][j][0]<museumStops[i].words.length&&cues[i][j][1]>cues[i][j-1][1]);
}
console.log('PASS: 17 portfolio projects, 4 creative works, 6 experience entries, all local assets and source qualifications.');
