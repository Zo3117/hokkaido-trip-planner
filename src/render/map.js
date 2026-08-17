import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { areaMeta } from '../data/spots.js';
import { dayAreaKey } from '../data/dayArea.js';
import { getState } from '../state.js';

let map = null;
let layerGroup = null;

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function initMap(container) {
  if (map) return map;
  map = L.map(container, { zoomControl: true }).setView([43.15, 141.05], 9);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18,
  }).addTo(map);
  layerGroup = L.layerGroup().addTo(map);
  return map;
}

export function renderMapForDay(dayNum) {
  if (!map) return;
  layerGroup.clearLayers();

  const state = getState();
  const areaKey = dayAreaKey[dayNum];
  const color = areaMeta[areaKey]?.color ?? '#2D6E7E';
  const items = state.days[dayNum].timeline.filter((i) => i.lat != null && i.lng != null);

  const icon = L.divIcon({
    className: '',
    html: `<div style="background:${color};width:16px;height:16px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3)"></div>`,
    iconSize: [16, 16],
  });

  items.forEach((item, idx) => {
    L.marker([item.lat, item.lng], { icon })
      .addTo(layerGroup)
      .bindPopup(`<b>${idx + 1}. ${escapeHtml(item.name)}</b><br>${escapeHtml(item.time)}`);
  });

  if (items.length >= 2) {
    const route = L.polyline(items.map((i) => [i.lat, i.lng]), {
      color: '#E8A33D', weight: 2.5, dashArray: '6 6', opacity: 0.85,
    }).addTo(layerGroup);
    setTimeout(() => map && map.fitBounds(route.getBounds(), { padding: [26, 26] }), 60);
  } else if (items.length === 1) {
    map.setView([items[0].lat, items[0].lng], 13);
  }

  setTimeout(() => map && map.invalidateSize(), 50);
}

export function invalidateMapSize() {
  if (map) setTimeout(() => map.invalidateSize(), 50);
}
