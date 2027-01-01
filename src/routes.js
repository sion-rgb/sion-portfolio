export const pages = {
  home: '',
  works: 'works/',
  mochi: 'cases/mochi-stage/',
  union: 'cases/union-design-hk/',
  profile: 'profile/',
  workbench: 'workbench/'
};

const anchorPaths = {
  mochi: '#mochi', impact: '#impact', projects: '#projects', about: '#about',
  experience: '#experience', sources: '#sources', home: '#home', landing: '#landing',
  intro: '#intro', work: '#work', process: '#process', lab: '#lab',
  contact: '#contact', selected: '#selected'
};
export const pageAnchors = {
  home: '#landing', works: '#projects', mochi: '#mochi',
  union: '#impact', profile: '#about', workbench: '#home'
};
export function projectPath(project) {
  return project.casePage ? pageAnchors[project.casePage] : '#project-' + project.id;
}
export function anchorPath(id) {
  if (Object.hasOwn(anchorPaths,id)) return anchorPaths[id];
  return /^project-[a-z0-9-]+$/.test(id) ? '#' + id : null;
}
