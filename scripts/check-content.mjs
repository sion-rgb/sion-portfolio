import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { projects, creativeWorks, experience, featuredWorks, portfolioEntries, projectById } from '../src/data.js';
import { domains, mochi, profile, unionMetrics } from '../src/portfolio-profile.js';
import { portfolioMarkup } from '../src/portfolio-content.js';
import { museumStops } from '../src/museum-stops.js';
import { anchorPath, pages, pageAnchors, projectPath } from '../src/routes.js';
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
assert.equal(new Set(portfolioEntries.map(p=>p.id)).size,portfolioEntries.length);
assert.equal(new Set(portfolioEntries.map(p=>p.domain)).size,Object.keys(domains).length);
assert.ok(featuredWorks.every(item=>portfolioEntries.some(entry=>entry.id===item.id)));
assert.equal(featuredWorks.length,4);
for(const p of projects){assert.ok(['games','tools','content'].includes(p.category));for(const image of [p.image,p.stillImage].filter(Boolean))assert.ok(existsSync(`public/assets/${image}`),`Missing ${image}`);for(const link of p.links??[])assert.equal(new URL(link.url).protocol,'https:');}
for(const work of creativeWorks){
  assert.ok(existsSync(`public/assets/${work.image}`));
  if(work.link)assert.equal(new URL(work.link).protocol,'https:');
}
assert.equal(experience.length,6);
assert.ok(existsSync('public/documents/Sion_Ng_CV.pdf'));
assert.ok(existsSync('public/documents/Sion_Ng_Visual_Portfolio.pdf'));
assert.ok(existsSync('public/assets/sion-portrait.jpg'));
assert.ok(existsSync('public/assets/social-cover-2027.jpg'));
assert.ok(existsSync('public/assets/wabi-stone-moss.png'));
assert.ok(existsSync('public/assets/wabi-studio-1k.hdr'));
const html=readFileSync('index.html','utf8');
const base='/sion-portfolio/';
const staticContent=portfolioMarkup(base);
assert.ok(html.includes('zh-Hant-HK'));
assert.equal((staticContent.index.match(/class="project-row" id="project-/g)??[]).length,portfolioEntries.length);
for(const section of ['landing','selected','mochi','impact','projects','about','experience','home','work','sources','contact']) assert.ok(html.includes('id="'+section+'"'));
assert.ok(html.includes('portfolio:caseStudy')&&html.includes('portfolio:index'));
assert.ok(staticContent.hero.includes('href="#selected"')&&staticContent.hero.includes('href="#contact"'));
assert.ok(staticContent.hero.includes('href="'+pageAnchors.profile+'"'));
assert.ok(staticContent.hero.includes(profile.positioning));
assert.ok(readFileSync('profile/index.html','utf8').includes('href="<!-- portfolio:cv -->" download'));
assert.equal((staticContent.highlights.match(/class="folio-card"/g)??[]).length,featuredWorks.length);
for(const {id} of featuredWorks) {
  const project=portfolioEntries.find(item=>item.id===id);
  assert.ok(staticContent.highlights.includes('href="'+projectPath(project)+'"'));
}
assert.equal(anchorPath('mochi'),pageAnchors.mochi);
assert.equal(anchorPath('impact'),pageAnchors.union);
assert.equal(anchorPath('project-pixel-media-toolbox'),'#project-pixel-media-toolbox');
assert.ok(staticContent.index.includes('class="project-case-link" href="'+pageAnchors.mochi+'"'));
assert.ok(staticContent.index.includes('class="project-case-link" href="'+pageAnchors.union+'"'));
assert.ok(!staticContent.index.includes(mochi.summary));
assert.ok(!staticContent.highlights.includes('2.7M')&&!staticContent.highlights.includes('86.2K'));
const workbench=readFileSync('workbench/index.html','utf8');
assert.ok(workbench.includes('<details id="lab-details"'));
assert.ok(!workbench.includes('id="contact"'));
const sitemap=readFileSync('public/sitemap.xml','utf8');
for(const [page,dir] of Object.entries(pages)) {
  assert.ok(readFileSync(dir+'index.html','utf8').includes('data-page="'+page+'"'));
  assert.ok(portfolioMarkup(base,page).meta.includes('<link rel="canonical" href="'+profile.personUrl+'">'));
  assert.ok(sitemap.includes('<loc>'+profile.personUrl+'</loc>'));
}
assert.ok(staticContent.meta.includes('"@type":"CreativeWork"')&&staticContent.meta.includes('"@type":"Person"'));
assert.ok(staticContent.caseStudy.includes(mochi.status)&&staticContent.caseStudy.includes(mochi.video));
assert.ok(!staticContent.caseStudy.includes('<iframe'));
assert.ok(staticContent.caseStudy.includes('assets/mochi/signal.svg'));
assert.equal((staticContent.caseStudy.match(/>實測成果</g)??[]).length,1);
for(const id of ['mochi-gallery','mochi-history'])assert.ok(staticContent.caseStudy.includes('<details class="'+id+'">'));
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
assert.ok(workbench.includes('theme-toggle'));assert.ok(readFileSync('src/scene.js','utf8').includes('createWabiGarden'));
const sources=JSON.parse(readFileSync('public/sources.json','utf8').replace(/^\uFEFF/,''));for(const id of ['tidal-odyssey','roadster-rocket-lab','pixel-media-toolbox','canto-suite','auto-publisher','auralis-windows','meilin-desktop-pet'])assert.ok(sources.github_repositories.some(repo=>repo.name===id));for(const asset of ['wabi-stone-moss.png','wabi-studio-1k.hdr','meilin-hello.gif','meilin-still.webp'])assert.ok(sources.assets.some(item=>item.asset===asset));
const cues=JSON.parse(readFileSync('src/museum-cues.json','utf8'));
const mouths=JSON.parse(readFileSync('src/museum-mouth.json','utf8'));
const walks=JSON.parse(readFileSync('src/museum-walk-lines.json','utf8'));
assert.equal(museumStops.length,9);assert.equal(cues.length,museumStops.length);assert.equal(mouths.length,museumStops.length);assert.equal(walks.length,museumStops.length);
assert.equal(museumStops.find(stop=>stop.model)?.project,mochi.id);
assert.equal(cues[7].length,3);
for(let i=0;i<museumStops.length;i++){
  assert.ok(museumStops[i].project ? projectById(museumStops[i].project) : anchorPath(museumStops[i].target));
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
for(const name of ['wabi-garden-wide.webp','wabi-garden-compact.webp']) {assert.ok(existsSync('public/assets/'+name));assert.ok(sources.assets.some(item=>item.asset===name));}
assert.ok(html.includes('class="garden-fallback"'));
const optics=readFileSync('src/embellishments.js','utf8');
for(const type of ['frame','design','move','play']) assert.ok(optics.includes('class="optic-'+type+'"'));
assert.equal(portfolioEntries.length,24);
assert.ok(staticContent.hero.includes('href="'+base+profile.cv+'" download'));
assert.ok(html.includes('id="project-search"'));
assert.deepEqual(cues[7],[[0,0],[30,3140],[49,7280]]);
for (const entry of sources.assets.filter(item=>item.asset.startsWith('collection/'))) {
  const file = 'public/assets/'+entry.asset;
  assert.ok(existsSync(file), 'Missing '+file);
  if (!file.endsWith('.glb')) continue;
  const data = readFileSync(file);
  assert.equal(data.toString('ascii',0,4),'glTF');
  const gltf = JSON.parse(data.toString('utf8',20,20+data.readUInt32LE(12)));
  assert.ok(gltf.materials.length>1 && gltf.meshes.length>=10);
  for(const m of gltf.meshes)for(const part of m.primitives) assert.ok(Number.isInteger(part.attributes.NORMAL));
  const theme=entry.asset.split('/')[1].split(/[.-]/)[0];
  assert.ok(existsSync('design/collection/'+theme+'.pipe'));
  if(theme==='bauhaus')for(const group of ['blue','red','yellow','cell','base'])
    assert.ok(gltf.nodes.some(node=>node.name.startsWith(group+'_')));
}
console.log(`PASS: ${portfolioEntries.length} works, ${experience.length} experience entries, ${museumStops.length} museum stops, media, index and attribution.`);
