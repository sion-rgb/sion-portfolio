import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { projects, creativeWorks, experience, featuredWorks, portfolioEntries } from '../src/data.js';
import { domains, mochi, profile, unionMetrics } from '../src/portfolio-profile.js';
import { portfolioMarkup } from '../src/portfolio-content.js';
import { museumStops } from '../src/museum-stops.js';
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
assert.equal(new Set(portfolioEntries.map(p=>p.id)).size,portfolioEntries.length);
assert.equal(new Set(portfolioEntries.map(p=>p.domain)).size,Object.keys(domains).length);
assert.ok(featuredWorks.every(item=>portfolioEntries.some(entry=>entry.id===item.id)));
assert.equal(featuredWorks.length,4);
for(const p of projects){assert.ok(['games','tools','content'].includes(p.category));for(const image of [p.image,p.stillImage].filter(Boolean))assert.ok(existsSync(`public/assets/${image}`),`Missing ${image}`);for(const link of p.links??[])assert.equal(new URL(link.url).protocol,'https:');}
for(const work of creativeWorks){assert.ok(existsSync(`public/assets/${work.image}`));assert.ok(new URL(work.link).protocol==='https:');}
assert.equal(experience.length,6);
assert.ok(existsSync('public/documents/Sion_Ng_CV.pdf'));
assert.ok(existsSync('public/documents/Sion_Ng_Visual_Portfolio.pdf'));
assert.ok(existsSync('public/assets/sion-portrait.jpg'));
assert.ok(existsSync('public/assets/social-cover-2027.jpg'));
assert.ok(existsSync('public/assets/wabi-stone-moss.png'));
assert.ok(existsSync('public/assets/wabi-studio-1k.hdr'));
const html=readFileSync('index.html','utf8');
const staticContent=portfolioMarkup('/sion-portfolio/');
assert.ok(html.includes('zh-Hant-HK'));
assert.equal((staticContent.index.match(/class="project-row" id="project-/g)??[]).length,portfolioEntries.length);
assert.equal((staticContent.hero.match(/id="selected"/g)??[]).length,1);
assert.equal((staticContent.hero.match(/href="#mochi"/g)??[]).length,1);
assert.ok(staticContent.index.includes('class="project-case-link" href="#mochi"'));
assert.ok(staticContent.index.includes('class="project-case-link" href="#impact"'));
assert.ok(!staticContent.index.includes(mochi.summary));
assert.ok(html.includes('<details id="lab-details"'));
assert.ok(staticContent.meta.includes(profile.personUrl));
assert.ok(staticContent.meta.includes('"@type":"CreativeWork"')&&staticContent.meta.includes('"@type":"Person"'));
assert.ok(staticContent.caseStudy.includes(mochi.status)&&staticContent.caseStudy.includes(mochi.video));
assert.ok(!staticContent.caseStudy.includes('<iframe'));
assert.ok(!staticContent.index.includes('github.com/sion-rgb/mochi-stage'));
assert.deepEqual(unionMetrics.map(metric=>metric.number),[2.7,86.2,40.4]);
assert.ok(staticContent.metricSource.includes('歷史紀錄'));
for(const file of ['stage.glb','mochi-stage.webp','mochi-stage-side.webp','icons.svg','signal.svg','architecture.svg','demo.webp','demo-small.webp','demo-stage.webp',...mochi.gallery.map(shot=>shot.image)]) {
  assert.ok(existsSync('public/assets/mochi/'+file),'Missing Mochi asset '+file);
}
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
assert.equal(museumStops.length,9);assert.equal(cues.length,museumStops.length);assert.equal(mouths.length,museumStops.length);assert.equal(walks.length,museumStops.length);
assert.equal(museumStops.find(stop=>stop.model)?.target,'mochi');
assert.equal(cues[7].length,6);
for(let i=0;i<museumStops.length;i++){
  assert.ok(existsSync(`public/assets/${museumStops[i].image}`));
  for(const type of ['stop','walk'])assert.ok(existsSync(`public/assets/museum/${type}-${i}.mp3`));
  for(const prefix of ['','mobile-']) {
    for(const type of ['room','route']) assert.ok(existsSync(`public/assets/museum/${prefix}${type}-${i}.mp4`));
    assert.ok(existsSync(`public/assets/museum/${prefix}still-${i}.webp`));
  }
  assert.ok(/^[01]+$/.test(mouths[i])&&/^[01]+$/.test(walks[i].mouth));
  assert.deepEqual(cues[i][0],[0,0]);
  for(let j=1;j<cues[i].length;j++)assert.ok(cues[i][j][0]>cues[i][j-1][0]&&cues[i][j][0]<museumStops[i].words.length&&cues[i][j][1]>cues[i][j-1][1]);
}
assert.equal(sources.case_studies.mochi_stage.version,mochi.version);
assert.ok(existsSync('design/mochi/stage.pipe'));
console.log(`PASS: ${portfolioEntries.length} works, ${experience.length} experience entries, ${museumStops.length} museum stops, media, index and attribution.`);
