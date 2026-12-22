// Small helpers shared by the mini games. No dependencies.
/** Element builder: h('button', { class: 'chip', onclick: fn }, 'text', child). `html` sets innerHTML. */
export const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat().filter((c) => c != null && c !== false));
  return e;
};
/** Inline SVG string. Pass drawing-kit output as `inner`. */
export const svg = (inner, w, hgt, attrs = '') => `<svg viewBox="0 0 ${w} ${hgt}" font-family="Figtree, Arial, sans-serif" ${attrs || 'aria-hidden="true" focusable="false"'}>${inner}</svg>`;
/** Seeded random numbers, so a round can be replayed in tests: const r = rng(7); r() -> 0..1 */
export const rng = (seed = (Math.random() * 2 ** 32) >>> 0) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const shuffle = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
