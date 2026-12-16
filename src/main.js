import './style.css';
import './journey.css';
import './embellishments.css';
import './wabi.css';
import './bauhaus.css';
import './museum.css';
import { initMuseum } from './museum.js';
import { creativeWorks, projects, experience } from './data.js';
import { initStory } from './story.js';

export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//,'')}`;
// Vite handles build-time paths in HTML; generated asset URLs use the same base.
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
document.querySelectorAll('a[href^="/documents/"]').forEach(link => { link.href = asset(link.getAttribute('href')); });
document.querySelectorAll('img[src^="/assets/"]').forEach(img => { img.src = asset(img.getAttribute('src')); });

const creativeGrid = document.querySelector('#creative-grid');
creativeGrid.innerHTML = creativeWorks.map((work, i) => `
  <article class="creative-case">
    <div class="case-copy"><span class="case-number">0${i+1}</span><p class="eyebrow">${escape(work.category)}</p><h3>${escape(work.title).replace('，','，<br>')}</h3><p class="case-client">${escape(work.client)}</p><p class="case-role">${escape(work.role)}</p><button class="case-button" data-work="${work.id}">作品詳情 ↗</button></div>
    <button class="creative-image-button" data-work="${work.id}" aria-label="查看${escape(work.client)}作品詳情">
      <img src="${asset(`assets/${work.image}`)}" alt="${escape(work.alt)}" loading="lazy" width="800" height="516">
      <span class="image-view-label" aria-hidden="true">↗</span>
      <span class="image-caption">SELECTED WORK / 0${i+1}</span>
    </button>
  </article>`).join('');

const categories = {games:'遊戲與互動',tools:'影音與工具',content:'內容與生活'};
const additionalProjectLinks = (project) => (project.links ?? []).map(link => `<a href="${escape(link.url)}" target="_blank" rel="noopener">${escape(link.label)} <span aria-hidden="true">↗</span></a>`).join('');
const projectGrid = document.querySelector('#project-grid');
projectGrid.innerHTML = projects.map((project,i) => {
  const repository = project.repositoryUrl ?? (project.storeStatus ? null : `https://github.com/sion-rgb/${project.id}`);
  const projectLink = repository ? `<a href="${repository}" target="_blank" rel="noopener">${escape(project.repositoryLabel ?? 'GitHub')} <span aria-hidden="true">↗</span></a>` : '';
  const image=project.image?`${project.stillImage?`<picture><source media="(prefers-reduced-motion: reduce)" srcset="${asset(`assets/${project.stillImage}`)}">`:''}<img src="${asset(`assets/${project.image}`)}" alt="${escape(project.alt ?? `${project.title} — ${project.imageSource}`)}" loading="lazy">${project.stillImage?'</picture>':''}`:'';
  return `<details class="project-row" data-id="${project.id}" data-category="${project.category}">
    <summary><span class="project-number">${String(i+1).padStart(2,'0')}</span><h3>${escape(project.title)}</h3><span class="project-category">${categories[project.category]}</span><span class="project-plus" aria-hidden="true">＋</span></summary>
    <div class="project-detail">${image}<div><p class="project-subtitle">${escape(project.subtitle)}</p><p class="project-description">${escape(project.description)}</p>${project.image?`<p class="project-image-source">${escape(project.imageSource)}</p>`:''}
    <div class="project-tags">${project.tags.map(tag=>`<span>${escape(tag)}</span>`).join('')}</div>
    ${project.storeStatus?`<p class="project-store-status">${escape(project.storeStatus)}</p>`:''}<div class="project-card-links">${projectLink}${project.demo?`<a href="${project.demo}" target="_blank" rel="noopener">開啟體驗 <span aria-hidden="true">↗</span></a>`:''}${additionalProjectLinks(project)}</div>
    </div></div></details>`;
}).join('');

const featureHost=document.querySelector('#featured-project');
const featureButtons=document.querySelectorAll('[data-feature]');
function showFeature(id){
  const project=projects.find(item=>item.id===id);
  featureButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.feature===id)));
  const repository=project.repositoryUrl ?? `https://github.com/sion-rgb/${project.id}`;
  featureHost.innerHTML=`<article class="feature-layout"><div class="feature-image${project.id==='auralis-player'?' feature-image-player':''}"><img src="${asset(`assets/${project.image}`)}" alt="${escape(project.alt ?? `${project.title} — ${project.imageSource}`)}" width="800" height="485" loading="lazy"><span>${escape(project.imageSource)}</span></div><div class="feature-copy"><p class="eyebrow">${categories[project.category]} / FEATURED EXPERIMENT</p><h3>${escape(project.title)}</h3><p>${escape(project.subtitle)}<br>${escape(project.description)}</p><div class="project-tags">${project.tags.map(tag=>`<span>${escape(tag)}</span>`).join('')}</div><div class="feature-links"><a href="${repository}" target="_blank" rel="noopener">${escape(project.repositoryLabel ?? 'GitHub')} ↗</a>${project.demo?`<a href="${project.demo}" target="_blank" rel="noopener">開啟體驗 ↗</a>`:''}${additionalProjectLinks(project)}</div></div></article>`;
}
featureButtons.forEach(button=>button.addEventListener('click',()=>showFeature(button.dataset.feature)));
showFeature('sakura-walk');

const filters = document.querySelectorAll('[data-filter]');
const projectCount = document.querySelector('#project-count');
function filterProjects(category) {
  filters.forEach(button => {
    const selected = button.dataset.filter === category;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  let count = 0;
  projectGrid.querySelectorAll('.project-row').forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) count++;
  });
  projectCount.textContent = `${String(count).padStart(2,'0')} 個專案`;
}
filters.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
filterProjects('all');

document.querySelector('#timeline').innerHTML = experience.map(item=>`<article class="timeline-entry"><p class="timeline-date">${escape(item.date)}</p><div><h3>${escape(item.company)}</h3><p class="timeline-title">${escape(item.title)}<br>${escape(item.cn)}</p><p class="timeline-description">${escape(item.description)}</p></div></article>`).join('');

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
  mobileNav.hidden = !open;
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
mobileNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown', event=>{ if(event.key==='Escape') setMenu(false); });
window.matchMedia('(min-width:781px)').addEventListener('change',event=>{if(event.matches)setMenu(false);});

const dialog = document.querySelector('#work-dialog');
const dialogContent = document.querySelector('#dialog-content');
creativeGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-work]');
  if (!button) return;
  const work = creativeWorks.find(item=>item.id === button.dataset.work);
  dialogContent.innerHTML = `<img class="dialog-image" src="${asset(`assets/${work.image}`)}" alt="${escape(work.alt)}"><div class="dialog-text"><p class="eyebrow">${escape(work.category)}</p><h2 id="dialog-title">${escape(work.title)}</h2><h3>${escape(work.client)}</h3><p>${escape(work.description)}</p><p class="dialog-role">${escape(work.role)}</p><a class="text-link" href="${work.link}" target="_blank" rel="noopener">${escape(work.linkLabel)} <span aria-hidden="true">↗</span></a><p class="dialog-source">圖片與工作資料來源：${escape(work.source)}</p></div>`;
  dialog.showModal();
  document.body.classList.add('dialog-open');
});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{ if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();} });
dialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));

initStory({selectFeature:showFeature});
const activateMuseum=initMuseum();

const themeToggle=document.querySelector('#theme-toggle');
const themes=['workbench','wabi','bauhaus','museum'];
const themeKey='sion-portfolio-theme';
function setTheme(value){
  const theme=themes.includes(value)?value:'workbench';
  document.documentElement.classList.toggle('wabi-theme',theme==='wabi');
  document.documentElement.classList.toggle('bauhaus-theme',theme==='bauhaus');
  document.documentElement.classList.toggle('museum-theme',theme==='museum');
  activateMuseum(theme==='museum');
  document.querySelector('#home').setAttribute('aria-label',theme==='museum'?'RAI 第一身博物館導賞':theme==='bauhaus'?'包浩斯工業作品集':theme==='wabi'?'侘寂石庭作品集':'創作工作台互動序章');
  document.title='Sion Ng — '+(theme==='museum'?'RAI 創作博物館':theme==='bauhaus'?'Bauhaus Industrial':theme==='wabi'?'Wabi-Sabi Garden':'The Creative Workbench');
  themeToggle.value=theme;
  document.body.classList.toggle('light-header',theme!=='workbench');
  try{localStorage.setItem(themeKey,theme);}catch{}
  window.dispatchEvent(new Event('portfolio-theme-change'));
}
themeToggle.addEventListener('change',()=>{
  const sections=[...document.querySelectorAll('main > section[id]')];
  const anchor=sections.findLast(section=>section.getBoundingClientRect().top<=innerHeight*.28);
  setTheme(themeToggle.value);
  const url=new URL(location.href);
  url.searchParams.set('theme',themeToggle.value);
  if(themeToggle.value==='museum')url.hash='home';
  history.replaceState(history.state,'',url);
  if(themeToggle.value==='museum'||anchor?.id==='home')scrollTo({top:0,behavior:'instant'});
  else anchor?.scrollIntoView({behavior:'instant'});
});
const linkedTheme=new URLSearchParams(location.search).get('theme');
let savedTheme;
try{savedTheme=localStorage.getItem(themeKey);}catch{}
setTheme(themes.includes(linkedTheme)?linkedTheme:savedTheme);
