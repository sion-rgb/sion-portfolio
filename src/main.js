import './style.css';
import './journey.css';
import './embellishments.css';
import './wabi.css';
import './bauhaus.css';
import './museum.css';
import './portfolio-2027.css';
import { initMuseum } from './museum.js';
import { creativeWorks } from './data.js';
import { esc, renderFeature } from './portfolio-content.js';
import { profile } from './portfolio-profile.js';
import { initMochi } from './mochi-interactions.js';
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

const filters = document.querySelectorAll('[data-filter]');
const rows = [...document.querySelectorAll('.project-row')];
const projectCount = document.querySelector('#project-count');
const labDetails = document.querySelector('#lab-details');
const openLab = () => { labDetails.open = true; };

function filterProjects(category) {
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  let count = 0;
  rows.forEach(row => {
    row.hidden = category !== 'all' && row.dataset.category !== category;
    if (!row.hidden) count++;
  });
  projectCount.textContent = count + ' 件作品';
}
filters.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
document.querySelectorAll('a[href="#lab"]').forEach(link => link.addEventListener('click',openLab));

function openPortfolioAnchor() {
  if (location.hash === '#lab') openLab();
  const row = rows.find(item => '#' + item.id === location.hash);
  if (!row) return;
  if (row.hidden) filterProjects('all');
  if (row.matches('details')) row.open = true;
  requestAnimationFrame(() => row.scrollIntoView({ behavior:'instant' }));
}
window.addEventListener('hashchange', openPortfolioAnchor);
openPortfolioAnchor();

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
window.matchMedia('(min-width:781px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

const dialog = document.querySelector('#work-dialog');
const dialogContent = document.querySelector('#dialog-content');
document.querySelector('#creative-grid').addEventListener('click', event => {
  const button = event.target.closest('[data-work]');
  if (!button) return;
  const work = creativeWorks.find(item => item.id === button.dataset.work);
  dialogContent.innerHTML = '<img class="dialog-image" src="' + base + 'assets/' + work.image + '" alt="' + esc(work.alt) +
    '"><div class="dialog-text"><p class="eyebrow">' + esc(work.category) + '</p><h2 id="dialog-title">' + esc(work.title) +
    '</h2><h3>' + esc(work.client) + '</h3><p>' + esc(work.description) +
    '</p><p class="dialog-role">' + esc(work.role) + '</p><a class="text-link" href="' + esc(work.link) +
    '" target="_blank" rel="noopener">' + esc(work.linkLabel) + ' ↗</a><p class="dialog-source">來源 · ' + esc(work.source) + '</p></div>';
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

initMochi(base);
initStory({selectFeature:showFeature});
const activateMuseum = initMuseum();
const themeToggle = document.querySelector('#theme-toggle');
const themes = { workbench:'創作工作台', wabi:'侘寂石庭', bauhaus:'包浩斯工業', museum:'RAI 創作博物館' };
const themeKey = 'sion-portfolio-theme';
const themeHome = document.querySelector('#home');

function setTheme(value) {
  const theme = Object.hasOwn(themes, value) ? value : 'workbench';
  const root = document.documentElement;
  root.dataset.portfolioTheme = theme;
  root.classList.toggle('wabi-theme', theme === 'wabi');
  root.classList.toggle('bauhaus-theme', theme === 'bauhaus');
  root.classList.toggle('museum-theme', theme === 'museum');
  activateMuseum(theme === 'museum');
  themeHome.setAttribute('aria-label', themes[theme]);
  document.title = theme === 'workbench' ? profile.title : profile.title + ' | ' + themes[theme];
  themeToggle.value = theme;
  document.body.classList.toggle('light-header', theme !== 'workbench');
  try { localStorage.setItem(themeKey,theme); } catch {}
  window.dispatchEvent(new Event('portfolio-theme-change'));
}

themeToggle.addEventListener('change', () => {
  const anchor = [...document.querySelectorAll('main > section[id]')].findLast(section => section.getBoundingClientRect().top <= innerHeight * .21);
  const theme = themeToggle.value;
  setTheme(theme);
  const url = new URL(location.href);
  url.searchParams.set('theme',theme);
  if (theme === 'museum') url.hash = 'home';
  history.replaceState(history.state,'',url);
  if (theme === 'museum') window.scrollTo({top:0,behavior:'instant'});
  else anchor?.scrollIntoView({behavior:'instant'});
});

const linkedTheme = new URLSearchParams(location.search).get('theme');
let savedTheme;
try { savedTheme = localStorage.getItem(themeKey); } catch {}
setTheme(Object.hasOwn(themes,linkedTheme) ? linkedTheme : savedTheme);
