import { createInitialState } from './data/initialPlan.js';

const STORAGE_KEY = 'hokkaido-trip-planner:v1';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.days) return createInitialState();
    return parsed;
  } catch (e) {
    console.warn('保存データの読み込みに失敗したため初期状態を使用します', e);
    return createInitialState();
  }
}

let saveTimer = null;
export function saveState(state) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('保存に失敗しました', e);
    }
  }, 150);
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  return createInitialState();
}
