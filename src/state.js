import { loadState, saveState } from './storage.js';

let state = loadState();
const listeners = new Set();

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setState(mutator) {
  mutator(state);
  saveState(state);
  listeners.forEach((fn) => fn(state));
}

export function uid(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
