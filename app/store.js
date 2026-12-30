'use client';
import { useSyncExternalStore } from 'react';

const KEY = 'l2e-learning';
const EMPTY = { enrolled: [], done: {} };
let cache = null;
const subs = new Set();

function read() {
  if (cache) return cache;
  try { cache = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { cache = EMPTY; }
  return cache;
}
function write(next) { cache = next; localStorage.setItem(KEY, JSON.stringify(next)); subs.forEach(f => f()); }

export function useLearning() {
  return useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f); }, read, () => EMPTY);
}
export const enroll = slug => { const s = read(); if (!s.enrolled.includes(slug)) write({ ...s, enrolled: [...s.enrolled, slug] }); };
export const leave = slug => { const s = read(); const done = { ...s.done }; delete done[slug]; write({ enrolled: s.enrolled.filter(x => x !== slug), done }); };
export const toggleLesson = (slug, id) => {
  const s = read(); const list = s.done[slug] || [];
  write({ ...s, done: { ...s.done, [slug]: list.includes(id) ? list.filter(x => x !== id) : [...list, id] } });
};
