import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './style.css';
import './journey.css';
import './embellishments.css';
import './wabi.css';
import './bauhaus.css';
import './museum.css';
import './portfolio-2027.css';
import './reading.css';
import './collection.css';
import { initMuseum } from './museum.js';
import { projectById } from './data.js';
import { esc, renderFeature } from './portfolio-content.js';
import { profile } from './portfolio-profile.js';
import { projectPath } from './routes.js';
import { initStory } from './story.js';

const base = import.meta.env.BASE_URL;
const featureHost = document.querySelector('#featured-project');
const featureButtons = [...document.querySelectorAll('[data-feature]')];

function showFeature(id) {
  const selected = featureHost.firstElementChild?.dataset.project;
  if (selected === id) return;
  featureButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.feature === id)));
  featureHost.innerHTML = renderFeature(id,base);
}
featureButtons.forEach(button => button.addEventListener('click', () => showFeature(button.dataset.feature)));

const labDetails = document.querySelector('#lab-details');
const openLab = () => { labDetails.open = true; };
document.querySelectorAll('a[href="#lab"]').forEach(link => link.addEventListener('click',openLab));
if (location.hash === '#lab') openLab();

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
  mobileNav.hidden = !open;
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || mobileNav.hidden) return;
  setMenu(false);
  menuButton.focus();
});
window.matchMedia('(min-width:961px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

const dialog = document.querySelector('#work-dialog');
const dialogContent = document.querySelector('#dialog-content');
document.querySelector('#creative-grid').addEventListener('click', event => {
  const button = event.target.closest('[data-work]');
  if (!button) return;
  const work = projectById(button.dataset.work);
  dialogContent.innerHTML = '<img class="dialog-image" src="' + base + 'assets/' + work.image + '" alt="' + esc(work.alt) +
    '"><div class="dialog-text"><h2 id="dialog-title">' + esc(work.title) +
    '</h2><a class="text-link" href="' + projectPath(work) + '">查看作品 ↗</a>' +
    '<p class="dialog-source">來源 · ' + esc(work.imageSource) + '</p></div>';
  dialog.showModal();
  document.body.classList.add('dialog-open');
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
dialogContent.addEventListener('click',event=>{if(event.target.closest('a')) dialog.close();});

initStory({selectFeature:showFeature});
const activateMuseum = initMuseum();
const themeToggle = document.querySelector('#theme-toggle');
const themes = { workbench:'創作工作台', wabi:'侘寂石庭', bauhaus:'包浩斯工業', museum:'RAI 創作博物館' };
const themeHome = document.querySelector('#home');

let inGallery=false;
new IntersectionObserver(([entry])=>{
  inGallery=entry.isIntersecting;
  if(document.documentElement.dataset.portfolioTheme==='museum' && inGallery)activateMuseum(true);
},{rootMargin:'180px 0px'}).observe(themeHome);

function setTheme(value) {
  const theme = Object.hasOwn(themes, value) ? value : 'workbench';
  const root = document.documentElement;
  root.dataset.portfolioTheme = theme;
  root.classList.toggle('wabi-theme', theme === 'wabi');
  root.classList.toggle('bauhaus-theme', theme === 'bauhaus');
  root.classList.toggle('museum-theme', theme === 'museum');
  activateMuseum(theme === 'museum' && inGallery);
  themeHome.setAttribute('aria-label', themes[theme]);
  document.title = theme==='workbench' ? profile.title : themes[theme] + '｜' + profile.title;
  document.querySelector('.header-note').firstChild.textContent =
    ({workbench:'CREATIVE WORKBENCH',wabi:'WABI-SABI',bauhaus:'BAUHAUS',museum:'RAI MUSEUM'})[theme];
  themeToggle.value = theme;
  document.body.classList.toggle('light-header', theme !== 'workbench');
  window.dispatchEvent(new Event('portfolio-theme-change'));
}

themeToggle.addEventListener('change', () => {
  const theme = themeToggle.value;
  setTheme(theme);
  const url = new URL(location.href);
  url.searchParams.set('theme',theme);
  url.hash = 'home';
  history.replaceState(history.state,'',url);
  themeHome.scrollIntoView({behavior:'instant'});
  // A new typeface can reflow the résumé above the exhibit.
  requestAnimationFrame(()=>document.fonts.ready.then(()=>{
    if (location.hash==='#home' && Math.abs(themeHome.getBoundingClientRect().top)<180)
      themeHome.scrollIntoView({behavior:'instant'});
  }));
});

const linkedTheme = new URLSearchParams(location.search).get('theme');
setTheme(Object.hasOwn(themes,linkedTheme) ? linkedTheme : 'workbench');


// One shared portfolio index in every theme. Deep links automatically expand their target.
const filters = [...document.querySelectorAll('[data-filter]')];
const rows = [...document.querySelectorAll('.project-row')];
const count = document.querySelector('#project-count');
const search = document.querySelector('#project-search');
const empty = document.querySelector('#empty-result');
const normalise = text=>text.normalize('NFKC').toLowerCase().replace(/[.·／/-]/g,' ');
const keywords = rows.map(row=>{
  const item=projectById(row.dataset.id);
  return normalise([item.title,item.subtitle,item.id,item.description,item.summary,item.version,
    ...(item.tags??[]),row.querySelector('.project-category').textContent].filter(Boolean).join(' '));
});
let activeFilter='all';
function filterProjects(category) {
  activeFilter=category;
  const query=normalise(search.value).trim().split(/\s+/);
  filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===category)));
  let visible=0;
  rows.forEach((row,i)=>{
    row.hidden=(category!=='all' && row.dataset.category!==category) || !query.every(word=>keywords[i].includes(word));
    if(!row.hidden)visible++;
  });
  count.textContent=visible+' 件作品';
  empty.hidden=visible!==0;
}
function clearSearch(){
  search.value='';
  filterProjects('all');
}
search.addEventListener('input',()=>filterProjects(activeFilter));
empty.querySelector('button').addEventListener('click',()=>{clearSearch();search.focus();});
filters.forEach(button=>button.addEventListener('click',()=>filterProjects(button.dataset.filter)));
document.querySelector('.project-toolbar').hidden=false;
function openAnchor() {
  const id=location.hash.slice(1);
  if(id==='sources') document.querySelector('#sources details').open=true;
  if(id==='lab') labDetails.open=true;
  const row=rows.find(item=>item.id===id);
  if(row){if(row.hidden)clearSearch();if(row.matches('details'))row.open=true;}
  const target=document.getElementById(id);
  if(target && (row || id==='sources' || id==='lab')) requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}));
}
window.addEventListener('hashchange',openAnchor);
openAnchor();
import('./mochi-interactions.js').then(({initMochi})=>initMochi(base));
