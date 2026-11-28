// Router and controls for Japan by Numbers.
//
// Routes are hash paths: #/ (overview), #/population, #/economy,
// #/regions, #/sources. Each view's controls re-render the same view with
// the new state, so a select, a search box or a sort always does what it
// says. State lives only for this page visit; nothing is stored.

import { viewOverview, viewPopulation, viewEconomy, viewRegions, viewSources } from './views.js';

const routes = {
  '/': viewOverview,
  '/population': viewPopulation,
  '/economy': viewEconomy,
  '/regions': viewRegions,
  '/sources': viewSources,
};

const state = {
  overviewChart: 'population',
  ageYear: 2024,
  popSort: 'pop',
  econMode: 'gdp',
  regionQuery: '',
  regionSort: 'pop',
};

const app = document.getElementById('app');

function currentPath() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0];
  return routes[path] ? path : '/';
}

function render() {
  const path = currentPath();
  app.innerHTML = routes[path](state);
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + path);
    if (a.getAttribute('href') === '#' + path) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  wireControls(path);
  window.scrollTo(0, 0);
}

function wireControls(path) {
  const on = (id, event, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(event, fn);
  };
  if (path === '/') {
    on('overview-chart', 'change', (e) => { state.overviewChart = e.target.value; render(); });
  }
  if (path === '/population') {
    on('age-year', 'change', (e) => { state.ageYear = Number(e.target.value); render(); });
    on('pop-sort', 'change', (e) => { state.popSort = e.target.value; render(); });
  }
  if (path === '/economy') {
    on('econ-mode', 'change', (e) => { state.econMode = e.target.value; render(); });
  }
  if (path === '/regions') {
    on('region-sort', 'change', (e) => { state.regionSort = e.target.value; render(); });
    const search = document.getElementById('region-search');
    if (search) {
      search.addEventListener('input', (e) => { state.regionQuery = e.target.value; render(); });
      // Keep the caret where the visitor left it after a re-render.
      search.focus();
      search.setSelectionRange(search.value.length, search.value.length);
    }
  }
}

window.addEventListener('hashchange', render);
render();
