import { useEffect, useState } from 'react';
import { MIN } from './time.js';

export const COLORS = [
  ['Green', '#2E7D32'], ['Orange', '#EF6C00'], ['Yellow', '#F9A825'], ['Purple', '#6A1B9A'],
  ['Teal', '#00838F'], ['Red', '#C62828'], ['Blue', '#1565C0'],
];

export const THEMES = [
  ['Blue', '#1565C0'], ['Teal', '#00796B'], ['Green', '#2E7D32'],
  ['Orange', '#C75000'], ['Red', '#C62828'], ['Purple', '#6A1B9A'],
];

export const DEFAULT_SETTINGS = {
  color: THEMES[0][1],
  dark: false,
  awake: true,
  autoStop: true,
  ringSeconds: 3,
  askedToNotify: false,
};

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export const STARTER_PRESETS = [
  ['Tea', 4], ['Pasta', 11], ['Eggs', 6], ['Rice', 18], ['Bread proving', 90], ['Roast chicken', 80],
].map(([name, min], i) => ({ id: `starter-${i}`, name, durationMs: min * MIN, color: COLORS[i][1] }));

function read(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(fallback)) return Array.isArray(value) ? value : fallback;
    return { ...fallback, ...value };
  } catch {
    return fallback;
  }
}

// State that is kept on the device and survives a reload.
export function useSaved(key, fallback) {
  const [value, setValue] = useState(() => read(key, fallback));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage is full or blocked: the app still works until it is closed.
    }
  }, [key, value]);
  return [value, setValue];
}
