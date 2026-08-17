import './style.css';
import { tripInfo } from './data/initialPlan.js';
import { getState, setState, subscribe } from './state.js';
import { renderTimeline, renderAutoCalcControls } from './render/timeline.js';
import { renderCandidates } from './render/candidates.js';
import { initMap, renderMapForDay, invalidateMapSize } from './render/map.js';
import { renderCost } from './render/cost.js';
import { openHelpModal, showHelpOnFirstVisit } from './render/help.js';

const app = document.getElementById('app');

app.innerHTML = `
  <header class="relative flex-shrink-0 bg-gradient-to-br from-primary-dark to-primary px-[18px] pb-2.5 pt-[26px] text-white">
    <button id="help-btn" class="absolute right-[14px] top-[22px] z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-[14px] font-bold" aria-label="使い方ヘルプ">❓</button>
    <div class="pr-9 text-[10.5px] font-medium tracking-[.16em] opacity-80">${tripInfo.dateRange} ・ MEMBERS ${tripInfo.members}</div>
    <h1 class="my-0.5 mb-3.5 font-serif text-[19px] font-bold">${tripInfo.title}</h1>
    <div id="day-tabs" class="flex gap-1.5"></div>
  </header>

  <main id="timeline-view" class="view flex-1 overflow-y-auto px-4 pb-2 pt-4">
    <div class="section-label mb-2.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-muted">
      <span class="h-[5px] w-[5px] rounded-full bg-accent"></span>タイムライン
    </div>
    <div id="autocalc-controls"></div>
    <div id="timeline-list"></div>

    <div class="section-label mb-2.5 mt-[18px] flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-muted">
      <span class="h-[5px] w-[5px] rounded-full bg-accent"></span>候補地から追加
    </div>
    <div id="cand-list" class="-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1.5"></div>
  </main>

  <main id="map-view" class="hidden flex-1 flex-col">
    <div id="map" class="w-full flex-1"></div>
    <div id="map-legend" class="flex gap-3.5 border-t border-line bg-white px-4 py-2.5 text-[10.5px] text-muted"></div>
  </main>

  <main id="cost-view" class="view hidden flex-1 overflow-y-auto px-4 pb-2 pt-4"></main>

  <nav class="flex flex-shrink-0 border-t border-line bg-white">
    <button data-tab="timeline" class="bt flex-1 border-none bg-none py-2.5 pb-3 text-center text-[11px] font-bold text-primary-dark">
      <span class="ic mb-0.5 block text-[18px]">🗓️</span>タイムライン
    </button>
    <button data-tab="map" class="bt flex-1 border-none bg-none py-2.5 pb-3 text-center text-[11px] font-bold text-muted">
      <span class="ic mb-0.5 block text-[18px]">🗺️</span>地図
    </button>
    <button data-tab="cost" class="bt flex-1 border-none bg-none py-2.5 pb-3 text-center text-[11px] font-bold text-muted">
      <span class="ic mb-0.5 block text-[18px]">💴</span>交通費
    </button>
  </nav>
`;

const dayTabsEl = document.getElementById('day-tabs');
const autocalcControlsEl = document.getElementById('autocalc-controls');
const timelineListEl = document.getElementById('timeline-list');
const candListEl = document.getElementById('cand-list');
const timelineViewEl = document.getElementById('timeline-view');
const mapViewEl = document.getElementById('map-view');
const costViewEl = document.getElementById('cost-view');
const mapLegendEl = document.getElementById('map-legend');

function renderDayTabs() {
  const state = getState();
  dayTabsEl.innerHTML = Object.entries(state.days).map(([num, day]) => {
    const active = Number(num) === state.currentDay;
    return `
      <button data-day="${num}" class="day-tab flex-1 rounded-xl border px-1 py-2 pb-[7px] text-center text-[11.5px] font-bold leading-normal transition
        ${active ? 'border-transparent bg-white text-primary-dark' : 'border-transparent bg-white/10 text-white/75'}">
        ${day.label}<span class="block text-[9.5px] font-medium opacity-80 ${active ? 'text-primary' : ''}">${day.area}</span>
      </button>`;
  }).join('');

  dayTabsEl.querySelectorAll('[data-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setState((s) => { s.currentDay = Number(btn.dataset.day); });
    });
  });
}

function renderMapLegend() {
  const state = getState();
  mapLegendEl.innerHTML = Object.entries(state.days).map(([num, day]) => {
    const colors = { 1: '#2D6E7E', 2: '#8B6BA8', 3: '#E8A33D' };
    return `<span class="flex items-center gap-1"><i class="inline-block h-2 w-2 rounded-full" style="background:${colors[num]}"></i>${day.label} ${day.area}</span>`;
  }).join('');
}

function renderCurrentDayContent() {
  const state = getState();
  renderAutoCalcControls(autocalcControlsEl, state.currentDay);
  renderTimeline(timelineListEl, state.currentDay);
  renderCandidates(candListEl, state.currentDay);
  renderMapForDay(state.currentDay);
}

function render() {
  renderDayTabs();
  renderCurrentDayContent();
}

subscribe(() => render());
render();
renderMapLegend();

document.getElementById('help-btn').addEventListener('click', () => openHelpModal());
showHelpOnFirstVisit();

// ---- bottom tab switching ----
const bottomTabButtons = document.querySelectorAll('.bt');
bottomTabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    bottomTabButtons.forEach((b) => b.classList.remove('text-primary-dark'));
    bottomTabButtons.forEach((b) => b.classList.add('text-muted'));
    btn.classList.remove('text-muted');
    btn.classList.add('text-primary-dark');

    timelineViewEl.classList.add('hidden');
    mapViewEl.classList.add('hidden');
    mapViewEl.classList.remove('flex');
    costViewEl.classList.add('hidden');

    if (btn.dataset.tab === 'timeline') {
      timelineViewEl.classList.remove('hidden');
    } else if (btn.dataset.tab === 'map') {
      mapViewEl.classList.remove('hidden');
      mapViewEl.classList.add('flex');
      if (!window.__mapInitialized) {
        initMap(document.getElementById('map'));
        window.__mapInitialized = true;
      }
      renderMapForDay(getState().currentDay);
      invalidateMapSize();
    } else if (btn.dataset.tab === 'cost') {
      costViewEl.classList.remove('hidden');
      renderCost(costViewEl);
    }
  });
});
