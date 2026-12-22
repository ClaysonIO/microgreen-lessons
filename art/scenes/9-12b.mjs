import * as D from '../draw.mjs';
const { C } = D;
const scenes = {};

/* ---------- helpers for this file ---------- */
const T = (x, y, s, o = {}) => D.text(x, y, s, o);
const B = (x, y, s, o = {}) => D.text(x, y, s, { weight: 700, ...o });
/** Lab bottle with a neck, straight-on. (x,y) = top-left of the body box w x h. */
const bottle = (x, y, w, h, liquid, level = 0.8, op = 1, cap = false) => {
  const nk = w * 0.36, ly = y + 34 + (h - 34) * (1 - level);
  return D.path(`M${x + 4} ${ly} L${x + w - 4} ${ly} L${x + w - 4} ${y + h - 10} Q${x + w - 4} ${y + h - 4} ${x + w - 12} ${y + h - 4} L${x + 12} ${y + h - 4} Q${x + 4} ${y + h - 4} ${x + 4} ${y + h - 10}Z`, '#fff')
    + D.path(`M${x + 4} ${ly} L${x + w - 4} ${ly} L${x + w - 4} ${y + h - 10} Q${x + w - 4} ${y + h - 4} ${x + w - 12} ${y + h - 4} L${x + 12} ${y + h - 4} Q${x + 4} ${y + h - 4} ${x + 4} ${y + h - 10}Z`, liquid, { op })
    + D.path(`M${x + w / 2 - nk / 2} ${y} L${x + w / 2 - nk / 2} ${y + 16} Q${x} ${y + 22} ${x} ${y + 46} L${x} ${y + h - 12} Q${x} ${y + h} ${x + 12} ${y + h} L${x + w - 12} ${y + h} Q${x + w} ${y + h} ${x + w} ${y + h - 12} L${x + w} ${y + 46} Q${x + w} ${y + 22} ${x + w / 2 + nk / 2} ${y + 16} L${x + w / 2 + nk / 2} ${y}`, 'none', { stroke: C.soft, sw: 4 })
    + (cap ? D.rect(x + w / 2 - nk / 2 - 5, y - 14, nk + 10, 16, C.ink, { r: 4 }) : D.line(x + w / 2 - nk / 2 - 5, y, x + w / 2 + nk / 2 + 5, y, C.soft, 6));
};
/** Syringe pointing down; tip at (x,y). frac = how full. */
const syringe = (x, y, frac, color, s = 1) => D.g(
  D.rect(-3, -22, 6, 22, C.metal) + D.rect(-13, -100, 26, 78, '#fff', { r: 4 })
  + (frac ? D.rect(-11, -24 - 72 * frac, 22, 72 * frac, color) : '')
  + D.rect(-13, -100, 26, 78, 'none', { r: 4, stroke: C.soft, sw: 3 }) + D.rect(-19, -103, 38, 6, C.soft, { r: 3 })
  + D.rect(-11, -28 - 72 * frac, 22, 6, C.ink) + D.rect(-3, -104 - 22 * frac, 6, 76 - 50 * frac, C.grey) + D.rect(-13, -108 - 22 * frac, 26, 7, C.ink, { r: 3 }), { x, y, s });

/* ---------- hs-10 dilution ---------- */
scenes['hs-10'] = (() => {
  const blue = '#1F6FB8';
  let o = D.rect(24, 24, 216, 552, C.paper, { r: 18 });
  o += B(132, 64, 'Stock', { size: 28 }) + bottle(72, 104, 120, 210, blue, 0.84, 1, true);
  o += B(132, 226, '2,000', { size: 30, fill: '#fff' }) + B(132, 254, 'ppm N', { size: 22, fill: '#fff' });
  o += T(132, 354, '5.00 g of', { size: 22 }) + T(132, 381, '20-20-20 in', { size: 22 }) + T(132, 408, '500 mL', { size: 22 });
  o += D.line(56, 428, 208, 428, C.line, 2) + B(132, 460, '20% is N', { size: 22, fill: blue }) + T(132, 490, '1.00 g N', { size: 22 }) + T(132, 517, '÷ 0.500 L', { size: 22 }) + T(132, 544, '= 2,000 mg/L', { size: 22 });
  const cols = [[334, 0, '0 mL', 0, '0'], [506, 5, '5.0 mL', 0.16, '3.57'], [678, 10, '10.0 mL', 0.34, '7.14'], [850, 20, '20.0 mL', 0.68, '14.3']];
  o += D.arrow(240, 50, 390, 50, { color: blue, w: 7, head: 20 }) + D.pill(592, 50, 'add stock, then water to 200 mL', { fill: blue, size: 21, pad: 18 });
  for (const [x, v, lab, op, mM] of cols) {
    const ppm = v * 10;
    if (v) o += syringe(x, 204, v / 20, blue, 0.95) + B(x - 24, 146, lab, { size: 23, fill: blue, anchor: 'end' });
    else o += B(x, 186, 'no stock', { size: 23, fill: C.soft });
    o += bottle(x - 54, 216, 108, 134, blue, 0.86, op || 0.05);
    o += D.rect(x - 44, 270, 88, 60, '#fff', { r: 8, op: 0.94 }) + B(x, 299, ppm, { size: 28 }) + B(x, 322, 'ppm N', { size: 18 });
    o += T(x, 380, `${mM} mmol/L`, { size: 20 }) + D.arrow(x, 392, x, 420, { color: C.soft, w: 5, head: 15 });
    o += D.cup(x - 54, 484, { w: 108, h: 88, fillH: 50, n: 5, plants: { species: 'broccoli', h: 56, jitter: 0.12 } });
  }
  return D.scene({ title: 'One stock solution diluted to four nitrogen levels', desc: 'Zero, 5, 10 and 20 mL of 2,000 ppm stock made up to 200 mL give 0, 50, 100 and 200 ppm nitrogen.', topic: 'water' }, o);
})();

/* ---------- hs-11 logistic ---------- */
const DAY = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], HT = [3, 9, 19, 36, 49, 63, 68, 76, 77, 80, 79];
const K = 79.0, R = 0.82, T0 = 5.35;
const logi = (t) => K / (1 + Math.exp(-R * (t - T0)));
const curve = (ax, f, a, b, color, w = 5, dash = '') => { let d = ''; for (let i = 0; i <= 80; i++) { const t = a + ((b - a) * i) / 80; d += `${i ? 'L' : 'M'}${ax.X(t).toFixed(1)} ${ax.Y(f(t)).toFixed(1)} `; } return D.path(d, 'none', { stroke: color, sw: w, dash }); };
scenes['hs-11'] = (() => {
  const ax = D.axes(112, 40, 520, 330, { xr: [0, 13], yr: [0, 100], yTicks: [0, 20, 40, 60, 80, 100], xTicks: [], yLabel: 'Mean height (mm)', size: 18 });
  const rx = D.axes(112, 416, 520, 104, { xr: [0, 13], yr: [-5, 5], yTicks: [-5, 0, 5], xTicks: [0, 2, 4, 6, 8, 10, 12], xLabel: 'Days after sowing', size: 18 });
  let o = D.rect(24, 24, 632, 576 - 24, C.paper, { r: 18 }) + ax.svg + rx.svg;
  o += D.line(ax.X(0), ax.Y(K), ax.X(13), ax.Y(K), C.purple, 3, { dash: '10 8' });
  o += D.line(ax.X(T0), ax.Y(0), ax.X(T0), ax.Y(K / 2), C.orange, 3, { dash: '6 6' }) + D.line(ax.X(0), ax.Y(K / 2), ax.X(T0), ax.Y(K / 2), C.orange, 3, { dash: '6 6' });
  // tangent at the midpoint: slope rK/4
  const sl = (R * K) / 4; o += D.line(ax.X(T0 - 1.9), ax.Y(K / 2 - 1.9 * sl), ax.X(T0 + 1.9), ax.Y(K / 2 + 1.9 * sl), C.sunDeep, 3);
  o += curve(ax, logi, 0, 13, C.leafDark, 6) + D.points(ax, DAY.map((d, i) => [d, HT[i]]), { color: C.pink, r: 9 }) + D.circle(ax.X(T0), ax.Y(K / 2), 9, C.orange, { stroke: '#fff', sw: 3 });
  o += B(ax.X(0) + 14, ax.Y(K) - 10, 'K', { size: 28, fill: C.purple, anchor: 'start' }) + B(ax.X(T0) + 10, ax.Y(6), 't₀', { size: 28, fill: C.sunDeep, anchor: 'start' });
  o += rx.svg && D.line(rx.X(0), rx.Y(0), rx.X(13), rx.Y(0), C.leafDark, 3);
  DAY.forEach((d, i) => { const e = HT[i] - logi(d); o += D.line(rx.X(d), rx.Y(0), rx.X(d), rx.Y(e), C.pink, 4) + D.circle(rx.X(d), rx.Y(e), 6.5, C.pink, { stroke: '#fff', sw: 2 }); });
  o += B(126, 406, 'Residuals (mm) = measured − model', { size: 20, anchor: 'start' });
  const box = (y, h, col, head, l1, l2) => D.rect(676, y, 260, h, C.paper, { r: 16 }) + D.rect(676, y, 10, h, col, { r: 5 }) + B(702, y + 38, head, { size: 26, anchor: 'start', fill: col }) + T(702, y + 68, l1, { size: 21, anchor: 'start' }) + T(702, y + 95, l2, { size: 21, anchor: 'start' });
  o += box(24, 114, C.purple, 'K = 79 mm', 'the ceiling the', 'heights approach');
  o += box(150, 114, C.sunDeep, 't₀ = 5.35 days', 'half of K, and the', 'fastest growth');
  o += box(276, 114, C.leafDark, 'r = 0.82 per day', 'steepness: top speed', 'rK/4 = 16 mm a day');
  o += D.rect(676, 402, 260, 174, C.paper, { r: 16 }) + B(806, 436, 'Good residuals', { size: 22 }) + T(806, 466, 'small, with no pattern', { size: 21 }) + T(806, 500, 'RMSE = 1.4 mm', { size: 21 }) + D.exampleTag(806, 542);
  return D.scene({ title: 'Logistic model of seedling height', desc: 'Example heights with a logistic curve, its ceiling, midpoint and residuals.', topic: 'data' }, o);
})();
scenes['hs-11-b'] = (() => {
  const ax = D.axes(112, 44, 600, 436, { xr: [0, 20], yr: [0, 300], xTicks: [0, 4, 8, 12, 16, 20], yTicks: [0, 50, 100, 150, 200, 250, 300], xLabel: 'Days after sowing', yLabel: 'Height (mm)', size: 20 });
  let o = D.rect(24, 24, 912, 552, C.paper, { r: 18 }) + ax.svg + D.rect(ax.X(12), 44, ax.X(20) - ax.X(12), 436, C.sun, { op: 0.16 });
  o += B(ax.X(6), 80, 'measured days', { size: 22, fill: C.soft }) + B(ax.X(15), 80, 'forecast', { size: 22, fill: C.sunDeep });
  o += D.line(ax.X(12), 44, ax.X(12), 480, C.sunDeep, 2, { dash: '6 6' });
  const lin = (t) => 8.4727 * t - 8.8455, ex = (t) => 17.7 * Math.exp(0.14 * t);
  const c = (f, col, a) => curve(ax, f, a, 12, col, 5) + curve(ax, f, 12, 20, col, 5, '12 9');
  o += c(ex, C.red, 0) + c(lin, C.water, 1.05) + c(logi, C.leafDark, 0) + D.points(ax, DAY.map((d, i) => [d, HT[i]]), { color: C.pink, r: 8 });
  const L = (v, col, a, b) => D.circle(ax.X(20), ax.Y(v), 9, col, { stroke: '#fff', sw: 2 }) + B(734, ax.Y(v) - 2, a, { size: 24, anchor: 'start', fill: col }) + T(734, ax.Y(v) + 25, b, { size: 21, anchor: 'start' });
  o += L(291, C.red, 'Exponential', '291 mm on day 20') + L(161.6, '#1F6FA8', 'Linear', '162 mm on day 20') + L(79, C.leafDark, 'Logistic', '79 mm on day 20') + D.exampleTag(826, 540);
  return D.scene({ title: 'Three forecasts from the same data', desc: 'Exponential, linear and logistic models fitted to days 2 to 12 and extended to day 20.', topic: 'data' }, o);
})();

/* ---------- hs-12 photo to mask ---------- */
scenes['hs-12'] = (() => {
  const S = 272; const sh = [];
  // each seedling: two seed leaves, each made of two ellipses (lobes)
  const P = [[40, 42, 20], [118, 34, 110], [206, 48, 65], [250, 118, 10], [170, 104, 150], [84, 112, 80], [26, 150, 40], [130, 168, 15], [212, 178, 125], [58, 214, 100], [150, 236, 60], [238, 240, 20], [252, 26, 140], [98, 262, 170]];
  P.forEach(([x, y, a], i) => { const r = (a * Math.PI) / 180; for (const s of [1, -1]) { const ux = Math.cos(r) * s, uy = Math.sin(r) * s; for (const q of [1, -1]) sh.push({ x: x + ux * 21 - uy * q * 7, y: y + uy * 21 + ux * q * 7, a: r + (s < 0 ? Math.PI : 0) + q * 0.28, rx: 19, ry: 11, c: [C.leaf, C.leafLight, C.leafDark][i % 3], i }); } });
  const inE = (e, x, y) => { const dx = x - e.x, dy = y - e.y, c = Math.cos(e.a), s = Math.sin(e.a); return ((dx * c + dy * s) / e.rx) ** 2 + ((dy * c - dx * s) / e.ry) ** 2 <= 1; };
  let hit = 0, N = 0; for (let y = 0.5; y < S; y++) for (let x = 0.5; x < S; x++) { N++; if (sh.some((e) => inE(e, x, y))) hit++; }
  const pct = Math.round((100 * hit) / N);
  scenes.pct = pct;
  const ell = (e, c) => D.ellipse(e.x, e.y, e.rx, e.ry, c, { rot: (e.a * 180) / Math.PI });
  const clip = (id, inner, x, y) => `<clipPath id="${id}"><rect x="0" y="0" width="${S}" height="${S}" rx="8"/></clipPath><g transform="translate(${x} ${y})"><g clip-path="url(#${id})">${inner}</g></g>`;
  let coir = D.rect(0, 0, S, S, C.coir); for (let i = 0; i < 90; i++) coir += D.line((i * 71) % S, (i * 113) % S, ((i * 71) % S) + 14 - (i % 5) * 6, ((i * 113) % S) + 9, i % 2 ? C.coirDark : C.coirLight, 2.5, { op: 0.6 });
  const stems = P.map(([x, y]) => D.line(x, y, x + 9, y + 26, C.pink, 6)).join('');
  const py = 92;
  let o = D.panel(24, 24, 304, 416, '1  Photo') + clip('hs12a', coir + stems + sh.map((e) => ell(e, e.c)).join(''), 40, py - 18) + T(176, 380, 'Taken from above,', { size: 21 }) + T(176, 407, 'cropped to the medium', { size: 21 });
  o += D.panel(632, 24, 304, 416, '3  Mask') + clip('hs12b', D.rect(0, 0, S, S, '#16201E') + sh.map((e) => ell(e, '#fff')).join(''), 648, py - 18) + T(784, 380, 'White = counted as leaf', { size: 21 }) + T(784, 407, 'Pink stems are missed', { size: 21 });
  o += D.panel(360, 24, 240, 416, '2  Score');
  const px = (y, col, rgb, sc, ok) => D.rect(380, y, 56, 56, col, { r: 6 }) + ['R', 'G', 'B'].map((k, i) => D.text(450, y + 14 + i * 22, `${k} ${rgb[i]}`, { size: 20, anchor: 'start', weight: k === 'G' ? 700 : 400 })).join('') + B(480, y + 98, `ExG = ${sc}`, { size: 25, fill: ok ? C.leafDark : C.red }) + (ok ? D.check(556, y + 30, 1.2) : D.cross(556, y + 28, 1.2));
  o += px(84, 'rgb(60,150,60)', [60, 150, 60], '0.67', true) + D.line(384, 208, 576, 208, C.line, 2) + px(230, 'rgb(138,90,51)', [138, 90, 51], '−0.03', false);
  o += D.line(384, 350, 576, 350, C.line, 2) + T(480, 382, 'Leaf if ExG', { size: 21 }) + T(480, 409, 'is above 0.10', { size: 21 });
  o += D.arrow(320, 236, 366, 236, { w: 7, head: 20 }) + D.arrow(594, 236, 640, 236, { w: 7, head: 20 });
  o += D.rect(24, 460, 912, 116, C.paper, { r: 18 });
  o += B(50, 506, 'ExG = 2g − r − b', { size: 28, anchor: 'start' }) + T(50, 542, 'r, g, b are shares of the pixel’s total', { size: 21, anchor: 'start' });
  // cover bar
  o += B(480, 506, `Cover = white pixels ÷ all pixels = ${pct}%`, { size: 24, anchor: 'start' }) + D.rect(480, 526, 430, 26, '#16201E', { r: 6 }) + D.rect(480, 526, 4.3 * pct, 26, '#fff', { r: 6, stroke: C.ink, sw: 2 });
  return D.scene({ title: 'From tray photo to percent cover', desc: 'A photo is scored pixel by pixel with excess green, thresholded to a mask, and reported as percent cover.', topic: 'engineering' }, o);
})();
delete scenes.pct;

/* ---------- hs-13 DNA ---------- */
/** Double helix from (0,0) running right, length L, amplitude a. */
const helix = (x, y, L, { a = 14, per = 70, rot = 0, c1 = '#1F6FB8', c2 = C.pink, w = 5, rungs = true, minus = false } = {}) => {
  const f = (t, ph) => a * Math.sin((t / per) * 2 * Math.PI + ph); let r = '', d1 = '', d2 = '';
  if (rungs) for (let t = per / 14; t < L; t += per / 7) { const p = f(t, 0), q = f(t, Math.PI * 0.8); if (Math.abs(p - q) > a * 0.5) r += D.line(t, p, t, q, C.line, 2.6); }
  for (let t = 0; t <= L; t += 3) { d1 += `${t ? 'L' : 'M'}${t} ${f(t, 0).toFixed(1)} `; d2 += `${t ? 'L' : 'M'}${t} ${f(t, Math.PI * 0.8).toFixed(1)} `; }
  return D.g(r + D.path(d1, 'none', { stroke: c1, sw: w }) + D.path(d2, 'none', { stroke: c2, sw: w }), { x, y, rot });
};
const squig = (x, y, L, color, { rot = 0, a = 7, per = 22, w = 4.5 } = {}) => { let d = ''; for (let t = 0; t <= L; t += 2) d += `${t ? 'L' : 'M'}${t} ${(a * Math.sin((t / per) * 6.283)).toFixed(1)} `; return D.g(D.path(d, 'none', { stroke: color, sw: w }), { x, y, rot }); };
const blob = (x, y, s = 1) => D.g(D.circle(-9, -4, 13, C.sunDeep) + D.circle(8, -8, 12, C.orange) + D.circle(5, 8, 14, C.sunDeep) + D.circle(-10, 10, 9, C.orange), { x, y, s });
const pect = (x, y, n = 5, rot = 0) => D.g(D.line(0, 0, (n - 1) * 17, 0, C.leafDark, 3) + Array.from({ length: n }, (_, i) => D.path(`M${i * 17 - 8} 0 l4 -7 h8 l4 7 l-4 7 h-8Z`, C.leafLight, { stroke: C.leafDark, sw: 1.5 })).join(''), { x, y, rot });
scenes['hs-13'] = (() => {
  const x = 292, w = 150, top = 96, bot = 566, mid = 336;
  let o = '';
  // liquids
  o += D.rect(x, 170, w, mid - 170 + 6, '#EAF5FA');
  o += D.path(`M${x} ${mid} L${x + w} ${mid} L${x + w} ${bot - 75} A75 75 0 0 1 ${x} ${bot - 75}Z`, '#8FBF5E');
  o += D.rect(x, mid - 5, w, 10, '#C9E0A8');
  // white strands rising from the interface to the stick
  const cx = x + w / 2;
  const strand = (dx, sw, c) => D.path(`M${cx + dx} ${mid + 2} C${cx + dx * 1.2} ${mid - 40} ${cx + dx * 0.2} ${mid - 50} ${cx + dx * 0.12} ${mid - 74}`, 'none', { stroke: c, sw });
  for (const dx of [-62, -44, -27, -10, 10, 27, 44, 62]) o += strand(dx, 9, '#B9C9C2');
  for (const dx of [-62, -44, -27, -10, 10, 27, 44, 62]) o += strand(dx, 6, '#fff');
  o += D.rect(cx - 5, 40, 10, 226, C.card, { r: 4 });
  for (let i = 0; i < 7; i++) { const yy = 212 + i * 10, r = 13 + 8 * Math.sin((i / 6) * 3.14); o += D.ellipse(cx, yy, r + 2, 7.5, '#B9C9C2') + D.ellipse(cx, yy, r, 5.5, '#fff'); }
  for (const [a, b] of [[-50, 300], [48, 290], [-36, 268], [58, 316], [-60, 322]]) o += D.circle(cx + a, b, 4, '#fff', { stroke: '#A9C4CF', sw: 1.5 });
  // glass
  o += D.path(`M${x} ${top} L${x} ${bot - 75} A75 75 0 0 0 ${x + w} ${bot - 75} L${x + w} ${top}`, 'none', { stroke: C.soft, sw: 6 }) + D.rect(x - 12, top - 8, w + 24, 14, C.glass, { r: 7, stroke: C.soft, sw: 4 });
  const lab = (y, a, b, ty) => B(150, y, a, { size: 25 }) + T(150, y + 30, b, { size: 21, max: 230 }) + D.arrow(268, ty, x - 6, ty, { w: 4, head: 14 });
  o += lab(184, 'Cold alcohol', 'floats on top', 192);
  o += lab(312, 'White strands', 'form where the layers meet', 336);
  o += lab(446, 'Green extract', 'salty, soapy water with cell contents', 466);
  // magnifier
  const inside = helix(-150, -72, 320, { rot: 12, a: 17, per: 88, w: 6 }) + helix(-140, 62, 320, { rot: -20, a: 17, per: 88, w: 6 }) + squig(-20, -96, 96, C.purple, { rot: 14 }) + squig(-112, 14, 84, C.purple, { rot: -8 }) + squig(18, 88, 84, C.purple, { rot: -10 }) + blob(-52, -14, 1.05) + blob(84, 26, 1.05) + blob(-44, 100, 0.95) + blob(40, -64, 0.9) + pect(-84, -112, 5, -8) + pect(14, 50, 5, 24) + pect(58, -108, 4, 40);
  o += D.path(`M${cx + 24} 236 L586 128 L586 324Z`, '#fff', { op: 0.75 }) + D.lens(700, 224, 150, inside, { handle: 40 });
  o += D.rect(520, 412, 416, 164, C.paper, { r: 18 }) + B(728, 448, 'The clump is a mixture', { size: 24 });
  o += helix(542, 484, 62, { a: 9, per: 42, w: 4 }) + T(616, 491, 'DNA', { size: 22, anchor: 'start' }) + squig(730, 484, 56, C.purple) + T(800, 491, 'RNA', { size: 22, anchor: 'start' });
  o += blob(572, 542, 0.8) + T(616, 549, 'protein', { size: 22, anchor: 'start' }) + pect(738, 542, 3) + T(800, 549, 'pectin', { size: 22, anchor: 'start' });
  return D.scene({ title: 'Spooling crude nucleic acid', desc: 'White strands form between extract and cold alcohol. They are a mixture of DNA, RNA, protein and pectin.', topic: 'structure' }, o);
})();
scenes['hs-13-b'] = (() => {
  const ion = (x, y, s, c, r = 13) => D.circle(x, y, r, c) + B(x, y + r * 0.42, s, { size: 16, fill: '#fff' });
  let o = '';
  const P = [[24, '1  Soap opens membranes', C.leafDark], [334, '2  Salt covers charges', '#1F6FB8'], [644, '3  Alcohol: strands clump', C.pink]];
  for (const [x, t, c] of P) o += D.rect(x, 24, 292, 552, C.paper, { r: 18 }) + B(x + 146, 64, t, { size: 21, fill: c });
  // panel 1: nucleus ringed with lipid pairs, with a gap at the right, detergent in the gap
  const cx = 150, cy = 262, lip = (a, R, sg) => { const u = [Math.cos(a), Math.sin(a)]; return D.line(cx + u[0] * R, cy + u[1] * R, cx + u[0] * (R - sg * 15), cy + u[1] * (R - sg * 15), '#D9A441', 3) + D.circle(cx + u[0] * R, cy + u[1] * R, 6, C.sunDeep); };
  o += D.circle(cx, cy, 84, '#EFE6F8');
  for (let i = 0; i < 44; i++) { const a = (i / 44) * 6.283; if (a < 0.62 || a > 5.66) continue; o += lip(a, 112, 1) + lip(a, 80, -1); }
  o += helix(96, 226, 172, { a: 13, per: 60, rot: 14, w: 5 }) + helix(100, 290, 130, { a: 13, per: 60, rot: 4, w: 5 });
  for (const [x, y, r] of [[254, 180, 30], [280, 232, 80], [274, 330, 120], [230, 352, 150]]) o += D.g(D.line(0, 0, 0, 24, '#6BA7CF', 4) + D.circle(0, 0, 8, C.water), { x, y, rot: r });
  o += T(170, 452, 'Detergent breaks up the', { size: 21 }) + T(170, 479, 'membranes. DNA spills out.', { size: 21 });
  o += D.g(D.line(0, 0, 0, 24, '#6BA7CF', 4) + D.circle(0, 0, 8, C.water), { x: 84, y: 520 }) + T(104, 540, 'detergent', { size: 20, anchor: 'start' });
  // panel 2
  const back = (x, y, n, ions) => D.rect(x, y, n * 38, 12, '#1F6FB8', { r: 6 }) + D.rect(x, y + 40, n * 38, 12, C.pink, { r: 6 }) + Array.from({ length: n }, (_, i) => D.line(x + 19 + i * 38, y + 12, x + 19 + i * 38, y + 40, C.line, 5) + B(x + 19 + i * 38, y - 5, '−', { size: 24, fill: C.red }) + B(x + 19 + i * 38, y + 70, '−', { size: 24, fill: C.red }) + (ions ? ion(x + 19 + i * 38, y - 31, 'Na⁺', C.leafDark, 18) + ion(x + 19 + i * 38, y + 88, 'Na⁺', C.leafDark, 18) : '')).join('');
  o += B(480, 108, 'before', { size: 20, fill: C.soft }) + back(366, 140, 6, false) + B(480, 262, 'with salt', { size: 20, fill: C.soft }) + back(366, 328, 6, true);
  o += T(480, 470, 'DNA is negative, so strands', { size: 21 }) + T(480, 497, 'repel. Sodium ions gather', { size: 21 }) + T(480, 524, 'and shield the charge.', { size: 21 });
  // panel 3
  o += D.rect(664, 88, 252, 322, '#EAF5FA', { r: 14 });
  for (const [y, r, x] of [[176, 26, 690], [220, 8, 684], [246, -12, 688], [300, -30, 694], [190, 42, 716], [330, -46, 720]]) o += helix(x, y, 200, { a: 11, per: 54, rot: r, w: 5 });
  for (const [x, y] of [[722, 170], [790, 196], [858, 176], [726, 250], [792, 262], [862, 262], [752, 318], [834, 318]]) o += ion(x, y, 'Na⁺', C.leafDark, 17);
  o += T(790, 452, 'In alcohol the ions hold on', { size: 21 }) + T(790, 479, 'tightly. Strands pack', { size: 21 }) + T(790, 506, 'together and leave the', { size: 21 }) + T(790, 533, 'solution.', { size: 21 });
  return D.scene({ title: 'What soap, salt and alcohol do', desc: 'Detergent breaks membranes, sodium ions shield the negative backbone, and alcohol lets strands clump.', topic: 'structure' }, o);
})();

/* ---------- hs-14 titration ---------- */
/** Conical flask, centre x, base y. */
const flask = (x, y, liquid, { s = 1, op = 1 } = {}) => D.g(D.path('M-41 -58 L41 -58 L64 -12 Q68 0 54 0 L-54 0 Q-68 0 -64 -12Z', liquid, { op }) + D.path('M-15 -140 L-15 -104 L-64 -12 Q-68 0 -54 0 L54 0 Q68 0 64 -12 L15 -104 L15 -140', 'none', { stroke: C.soft, sw: 5 }) + D.rect(-21, -146, 42, 9, C.soft, { r: 4 }), { x, y, s });
scenes['hs-14'] = (() => {
  const io = '#A8571C';
  let o = D.rect(24, 24, 446, 552, C.paper, { r: 18 });
  // stand and burette
  o += D.rect(44, 508, 214, 14, C.ink, { r: 6 }) + D.rect(56, 56, 10, 454, C.metal) + D.rect(56, 128, 88, 10, C.metal) + D.rect(134, 120, 34, 26, C.ink, { r: 5 });
  o += D.rect(138, 104, 26, 190, io, { op: 0.85 }) + D.rect(138, 52, 26, 246, 'none', { stroke: C.soft, sw: 4 });
  for (let i = 0; i < 12; i++) o += D.line(152, 70 + i * 19, 164, 70 + i * 19, C.ink, 2);
  o += D.path('M138 298 L164 298 L155 318 L147 318Z', C.glass, { stroke: C.soft, sw: 3 }) + D.rect(136, 318, 30, 10, C.pink, { r: 4 }) + D.rect(148, 328, 6, 18, C.soft) + D.drop(151, 368, 0.42, io);
  o += D.rect(84, 500, 134, 8, '#fff', { stroke: C.line, sw: 2 }) + flask(151, 500, '#E6EFC6', { s: 0.86 });
  o += B(196, 84, 'Iodine, I₂', { size: 24, anchor: 'start', fill: io }) + T(196, 113, 'read the volume', { size: 20, anchor: 'start' }) + T(196, 138, 'to 0.1 mL', { size: 20, anchor: 'start' });
  o += D.rect(196, 168, 254, 116, '#F1E6F7', { r: 14 }) + D.circle(232, 206, 16, C.leaf) + B(262, 214, '+', { size: 26 }) + D.circle(292, 206, 16, io) + B(382, 203, 'react 1 : 1', { size: 22 }) + T(382, 226, 'by moles', { size: 20 }) + T(323, 264, 'vitamin C  +  iodine', { size: 20 });
  o += D.arrow(228, 452, 308, 452, { w: 6, head: 18 }) + flask(376, 500, '#1E2450', { s: 0.86, op: 0.95 }) + D.rect(309, 500, 134, 8, '#fff', { stroke: C.line, sw: 2 });
  o += T(268, 428, 'next drop', { size: 20 });
  o += T(151, 552, 'before: pale', { size: 21 }) + B(376, 552, 'endpoint', { size: 21 }) + T(376, 340, 'stays blue-black', { size: 20 }) + T(376, 364, 'for 20 seconds', { size: 20 });
  // chart
  o += D.rect(490, 24, 446, 552, C.paper, { r: 18 }) + B(713, 62, 'Apparent vitamin C in storage', { size: 23 });
  const ax = D.axes(582, 128, 330, 336, { xr: [0, 3], yr: [0, 70], yTicks: [0, 10, 20, 30, 40, 50, 60, 70], xTicks: [[0.5, 'Day 0'], [1.5, 'Day 1'], [2.5, 'Day 3']], yLabel: 'mg per 100 g', size: 20 });
  o += ax.svg + D.bars(ax, [{ x: 0.5, v: 61, color: C.leaf }], { w: 64 }) + D.bars(ax, [{ x: 1.28, v: 57, color: C.water }, { x: 2.28, v: 49, color: C.water }], { w: 44 }) + D.bars(ax, [{ x: 1.72, v: 49, color: C.orange }, { x: 2.72, v: 27, color: C.orange }], { w: 44 });
  o += D.rect(590, 86, 20, 20, C.water, { r: 4 }) + T(618, 103, 'refrigerator', { size: 20, anchor: 'start' }) + D.rect(752, 86, 20, 20, C.orange, { r: 4 }) + T(780, 103, 'room', { size: 20, anchor: 'start' });
  o += D.exampleTag(747, 536);
  return D.scene({ title: 'Iodine titration of vitamin C', desc: 'Iodine is added until starch turns blue-black. Example data show apparent vitamin C falling in storage.', topic: 'chemistry' }, o);
})();

/* ---------- hs-15 Beer-Lambert ---------- */
scenes['hs-15'] = (() => {
  const A = [0, 0.21, 0.41, 0.6, 0.81], pc = ['0%', '25%', '50%', '75%', '100%'];
  let o = D.rect(24, 24, 912, 246, C.paper, { r: 18 });
  const x0 = 206, dx = 146;
  o += T(112, 62, 'light in', { size: 21 }) + T(112, 200, 'light out', { size: 21 }) + B(112, 244, 'extract', { size: 21, fill: C.leafDark });
  A.forEach((a, i) => {
    const x = x0 + i * dx + 22, f = 10 ** -a;
    o += D.rect(x + 2, 40, 32, 38, C.red, { op: 0.85 }) + D.path(`M${x + 2} 76 h32 l-16 14Z`, C.red, { op: 0.85 });
    o += D.rect(x + 2, 168, 32, 34, C.red, { op: 0.85 * f }) + D.path(`M${x + 2} 201 h32 l-16 14Z`, C.red, { op: 0.85 * f });
    o += D.rect(x - 20, 94, 76, 70, '#F4F8F1') + D.rect(x - 20, 94, 76, 70, '#2F8F2E', { op: [0.02, 0.24, 0.45, 0.66, 0.9][i] }) + D.rect(x - 20, 94, 76, 70, 'none', { r: 3, stroke: C.soft, sw: 4 });
    o += B(x + 18, 244, pc[i], { size: 22 }) + T(x + 42, 197, `${Math.round(f * 100)}%`, { size: 20, anchor: 'start' });
  });
  o += D.arrow(112, 78, 112, 176, { color: C.red, w: 6, head: 18 });
  o += D.rect(24, 286, 912, 290, C.paper, { r: 18 });
  const ax = D.axes(120, 306, 500, 190, { xr: [0, 1.05], yr: [0, 0.9], xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [0, 0.2, 0.4, 0.6, 0.8], xLabel: 'Relative concentration', yLabel: 'Absorbance', size: 19 });
  o += ax.svg + D.line(ax.X(0), ax.Y(0.004), ax.X(1.05), ax.Y(0.848), C.leafDark, 5) + D.points(ax, A.map((a, i) => [i * 0.25, a]), { color: C.pink, r: 9 });
  o += B(782, 344, 'A = log₁₀(I₀ ÷ I)', { size: 27 }) + D.line(662, 366, 902, 366, C.line, 2) + B(782, 404, 'A = εℓc', { size: 30, fill: C.leafDark }) + T(782, 438, 'Double the concentration,', { size: 21 }) + T(782, 465, 'double the absorbance.', { size: 21 }) + D.exampleTag(782, 524);
  return D.scene({ title: 'Absorbance and concentration', desc: 'Red light through five dilutions of chlorophyll extract. Absorbance rises in a straight line.', topic: 'chemistry' }, o);
})();
scenes['hs-15-b'] = (() => {
  const ax = D.axes(96, 96, 812, 340, { xr: [400, 700], yr: [0, 1.1], xTicks: [400, 450, 500, 550, 600, 650, 700], yTicks: [], xLabel: 'Wavelength (nm)', yLabel: 'Absorbance', size: 21 });
  const G = (t, m, s, h) => h * Math.exp(-(((t - m) / s) ** 2) / 2);
  const chl = (t) => G(t, 430, 11, 0.98) + G(t, 411, 10, 0.5) + G(t, 664, 9, 0.8) + G(t, 617, 13, 0.13) + G(t, 580, 16, 0.06) + 0.02;
  const car = (t) => G(t, 450, 13, 0.5) + G(t, 477, 10, 0.42) + G(t, 425, 12, 0.26);
  let o = D.rect(24, 24, 912, 552, C.paper, { r: 18 }) + `<defs><linearGradient id="sp">${[[0, '#5B2CA0'], [0.12, '#2F4BD0'], [0.27, '#1C9CD8'], [0.4, '#25A84A'], [0.55, '#A6C82A'], [0.62, '#F2D020'], [0.72, '#F08C1E'], [0.83, '#DD3A24'], [1, '#8E1B16']].map(([a, c]) => `<stop offset="${a}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`;
  o += ax.svg + D.rect(ax.X(400), 418, 812, 18, 'url(#sp)');
  const fill = (f, col, op) => { let d = `M${ax.X(400)} 418`; for (let t = 400; t <= 700; t += 2) d += ` L${ax.X(t).toFixed(1)} ${Math.min(418, ax.Y(f(t)) - 18).toFixed(1)}`; return D.path(d + ` L${ax.X(700)} 418Z`, col, { op }); };
  const ln = (f, col, w, dash = '') => { let d = ''; for (let t = 400; t <= 700; t += 2) d += `${t > 400 ? 'L' : 'M'}${ax.X(t).toFixed(1)} ${Math.min(418, ax.Y(f(t)) - 18).toFixed(1)} `; return D.path(d, 'none', { stroke: col, sw: w, dash }); };
  o += fill(car, C.sun, 0.45) + ln(car, C.sunDeep, 4, '9 7') + fill(chl, C.leaf, 0.22) + ln(chl, C.leafDark, 6);
  o += B(ax.X(436) + 12, 84, 'blue peak, near 430 nm', { size: 22, anchor: 'start' }) + B(ax.X(692), 136, 'red peak, 663 to 665 nm', { size: 22, anchor: 'end' });
  o += B(ax.X(487) + 8, 236, 'carotenoids overlap the blue', { size: 21, anchor: 'start', fill: '#A85C00' }) + T(ax.X(545), 330, 'almost no green absorbed', { size: 21 }) + D.arrow(ax.X(545), 342, ax.X(545), 392, { color: C.leafDark, w: 4, head: 14 });
  o += D.line(ax.X(664), 146, ax.X(664), 164, C.ink, 2);
  o += D.pill(176, 530, 'Sketch, not measured data', { fill: C.soft, size: 18, pad: 12 });
  return D.scene({ title: 'What chlorophyll a absorbs', desc: 'Sketch of absorption with peaks near 430 and 664 nanometers and a gap in the green.', topic: 'chemistry' }, o);
})();

/* ---------- hs-16 energy ---------- */
/** Flow band from (x1,y1) to (x2,y2) with an arrow head; w1,w2 = widths. */
const band = (x1, y1, w1, x2, y2, w2, c, op = 1) => { const m = (x1 + x2) / 2, h = w2 * 0.55 + 10; return D.path(`M${x1} ${y1 - w1 / 2} C${m} ${y1 - w1 / 2} ${m} ${y2 - w2 / 2} ${x2} ${y2 - w2 / 2} L${x2} ${y2 - w2 / 2 - 9} L${x2 + h} ${y2} L${x2} ${y2 + w2 / 2 + 9} L${x2} ${y2 + w2 / 2} C${m} ${y2 + w2 / 2} ${m} ${y1 + w1 / 2} ${x1} ${y1 + w1 / 2}Z`, c, { op }); };
scenes['hs-16'] = (() => {
  let o = D.rect(24, 24, 912, 424, C.paper, { r: 18 });
  // meter
  o += D.rect(44, 142, 146, 174, C.ink, { r: 16 }) + D.rect(58, 160, 118, 62, '#CDE7C6', { r: 6 }) + B(117, 200, '3.02', { size: 34 }) + T(117, 250, 'kWh in', { size: 22, fill: '#fff' }) + D.circle(117, 286, 17, '#46605A') + D.line(110, 280, 110, 292, C.ink, 4) + D.line(124, 280, 124, 292, C.ink, 4);
  o += T(117, 122, 'plug-in meter', { size: 21 });
  o += D.rect(190, 164, 130, 130, C.sun);
  o += B(256, 222, '24 W ×', { size: 21 }) + B(256, 249, '126 h', { size: 21 });
  // splits
  o += band(320, 179, 30, 582, 78, 30, C.red) + band(320, 209, 30, 582, 168, 30, '#FFD968') + band(320, 256, 64, 572, 272, 60, C.orange) + band(320, 291, 6, 590, 386, 6, C.leaf);
  // lamp in front of the split
  o += D.rect(302, 134, 36, 190, C.ink, { r: 10 }) + D.rect(334, 146, 9, 166, '#FFE27A', { r: 4 }) + B(320, 354, 'LED lamp', { size: 22 });
  const L = (y, a, b) => B(642, y, a, { size: 23, anchor: 'start' }) + T(642, y + 27, b, { size: 20, anchor: 'start' });
  o += L(72, 'Heat from the lamp', 'warms the room') + L(162, 'Light that misses leaves', 'hits walls and floor') + L(264, 'Light absorbed, then lost', 'as heat and water vapor');
  o += D.g(D.tray(0, 0, 118, { n: 9, plantH: 44, h: 32 }), { x: 612, y: 392 });
  o += B(748, 374, 'Stored in shoots', { size: 21, anchor: 'start', fill: C.leafDark }) + T(748, 400, 'about 0.07 kWh', { size: 20, anchor: 'start' }) + T(748, 426, 'in 250 g', { size: 20, anchor: 'start' });
  o += T(178, 420, 'Band widths are not to scale', { size: 19, fill: C.soft });
  o += D.rect(24, 464, 912, 112, C.ink, { r: 18 }) + D.text(420, 514, '3.02 kWh ÷ 0.250 kg', { size: 30, fill: '#fff' }) + D.text(420, 548, 'electricity ÷ fresh shoots', { size: 21, fill: '#D8E4DE' }) + D.text(146, 528, 'Energy intensity', { size: 22, fill: '#D8E4DE' }) + D.arrow(584, 522, 626, 522, { color: '#fff', w: 6, head: 18 }) + D.text(784, 534, '12.1 kWh per kg', { size: 34, weight: 700, fill: C.sun });
  o += D.exampleTag(117, 52);
  return D.scene({ title: 'Where the electricity goes', desc: 'Energy flows from a meter to a lamp and out as heat, missed light, absorbed light and a small amount stored in shoots.', topic: 'engineering' }, o);
})();
scenes['hs-16-b'] = (() => {
  const x0 = 330, k = 20, rows = [['Lettuce, open field', 'Arizona model', 0.31, null, C.leafDark, '0.31'], ['Vertical farms', 'range in a review', 7.7, 12.5, C.water, '7.7 to 12.5'], ['Classroom tray', 'example, lamp only', 12.1, null, C.pink, '12.1'], ['Vertical farm lettuce', 'literature average', 20, null, C.water, 'about 20'], ['Hydroponic greenhouse', 'Arizona model', 25, null, C.purple, '25']];
  let o = D.rect(24, 24, 912, 552, C.paper, { r: 18 });
  for (const v of [0, 5, 10, 15, 20, 25]) o += D.line(x0 + v * k, 56, x0 + v * k, 490, '#E1E8E4', 2) + T(x0 + v * k, 518, v, { size: 20 });
  o += B(x0 + 250, 552, 'kWh per kg of fresh shoots or lettuce', { size: 22 });
  rows.forEach(([a, b, v, v2, c, t], i) => {
    const y = 66 + i * 85;
    o += B(312, y + 24, a, { size: 22, anchor: 'end' }) + T(312, y + 50, b, { size: 20, anchor: 'end', fill: C.soft });
    if (v2) o += D.rect(x0, y + 4, v * k, 50, c, { op: 0.3 }) + D.rect(x0 + v * k, y + 4, (v2 - v) * k, 50, c, { r: 4 }); else o += D.rect(x0, y + 4, v * k, 50, c, { r: 3 });
    o += B(x0 + (v2 || v) * k + 12, y + 37, t, { size: 23, anchor: 'start' });
  });
  o += D.line(x0, 56, x0, 490, C.ink, 3);
  return D.scene({ title: 'Published energy intensities', desc: 'Kilowatt-hours per kilogram for field lettuce, vertical farms, an example classroom tray and a greenhouse.', topic: 'engineering' }, o);
})();

/* ---------- hs-17 claim check ---------- */
scenes['hs-17'] = (() => {
  // newspaper
  let o = D.g(D.rect(0, 0, 400, 530, '#E3D9C6', { r: 4 }), { x: 40, y: 46, rot: 0 }) + D.rect(30, 34, 400, 530, '#FFFDF6', { r: 4, stroke: C.line, sw: 2 });
  o += B(230, 74, 'THE DAILY SPROUT', { size: 24, fill: C.soft }) + D.line(50, 92, 410, 92, C.ink, 3);
  o += D.path('M206 194 L258 194 L390 366 L214 384Z', C.waterLight, { op: 0.5 });
  o += B(232, 156, 'Microgreens have', { size: 32 }) + T(232, 188, 'up to', { size: 20, fill: C.soft }) + B(232, 246, '40 TIMES', { size: 62, fill: C.red }) + B(232, 288, 'more nutrients!', { size: 32 });
  for (let i = 0; i < 4; i++) o += D.rect(52, 322 + i * 24, i === 3 ? 90 : 130, 9, '#D5D2C6', { r: 4 });
  for (let i = 0; i < 4; i++) o += D.rect(52, 440 + i * 24, i === 3 ? 70 : 120, 9, '#D5D2C6', { r: 4 });
  // lens
  o += D.rect(202, 168, 60, 28, 'none', { r: 6, stroke: C.water, sw: 3 });
  o += D.lens(300, 424, 102, B(0, 4, '“up to”', { size: 44, fill: C.water }) + T(0, 40, 'one extreme case', { size: 19 }), { handle: 38 });
  // evidence
  o += D.rect(456, 24, 480, 552, C.paper, { r: 18 }) + B(696, 62, 'What was measured', { size: 26 }) + T(696, 92, '25 microgreens, mg per 100 g fresh', { size: 21 });
  const lx = (v) => 490 + ((Math.log10(v) - Math.log10(0.5)) / (Math.log10(200) - Math.log10(0.5))) * 412;
  for (const v of [1, 10, 100]) o += D.line(lx(v), 118, lx(v), 404, '#D9E2DD', 2) + T(lx(v), 430, v, { size: 20 });
  o += D.line(490, 404, 902, 404, C.ink, 3) + T(696, 458, 'Each gridline is 10 times the last', { size: 19, fill: C.soft });
  [['Vitamin C', 20.4, 147.0, '20.4', '147.0', C.leaf, '7 times'], ['Beta-carotene', 0.6, 12.1, '0.6', '12.1', C.orange, '20 times'], ['Lutein + zeaxanthin', 1.3, 10.1, '1.3', '10.1', C.purple, '8 times']].forEach(([n, a, b, ta, tb, c, f], i) => {
    const y = 160 + i * 90, xa = lx(a), xb = lx(b);
    o += D.rect(xa, y, xb - xa, 30, c, { r: 15 }) + B((xa + xb) / 2, y - 12, n, { size: 21, fill: c === C.orange ? '#A85C00' : c });
    o += (i === 1 ? T(xa + 10, y + 22, ta, { size: 19, anchor: 'start', fill: '#fff', weight: 700 }) : T(xa - 8, y + 22, ta, { size: 20, anchor: 'end' })) + (i === 0 ? T(xb - 10, y + 22, tb, { size: 19, anchor: 'end', fill: '#fff', weight: 700 }) : T(xb + 8, y + 22, tb, { size: 20, anchor: 'start' }));
  });
  o += D.rect(476, 476, 440, 82, '#FBE6E1', { r: 14 }) + B(696, 508, 'Highest ÷ lowest: 7, 20 and 8 times', { size: 22 }) + T(696, 538, 'The kind of microgreen matters a lot', { size: 21 });
  return D.scene({ title: 'A headline and the evidence behind it', desc: 'The words up to in a headline are magnified. Range bars show how much 25 microgreens differed from one another.', topic: 'food' }, o);
})();

/* ---------- hs-18 footprint ---------- */
scenes['hs-18'] = (() => {
  let o = D.rect(236, 74, 472, 372, C.paper, { r: 20 }) + D.rect(236, 74, 472, 372, 'none', { r: 20, stroke: C.leafDark, sw: 5, dash: '14 11' });
  o += D.pill(472, 74, 'System boundary: one tray, 10 days', { fill: C.leafDark, size: 21 });
  // stages
  o += D.tray(262, 290, 112, { h: 34, seeds: 8 }) + D.lamp(472, 172, { w: 128, beam: 138, spread: 8, cord: false }) + D.tray(404, 290, 136, { h: 34, n: 9, plantH: 62 }) + D.g(D.bunch(0, 0, { h: 110, n: 7 }), { x: 622, y: 322, s: 0.6 });
  for (const [x, t] of [[318, 'Sow'], [472, 'Grow'], [630, 'Harvest']]) o += B(x, 372, t, { size: 25 });
  o += T(318, 402, 'day 0', { size: 20 }) + T(472, 402, 'days 1 to 9', { size: 20 }) + T(630, 402, 'day 10', { size: 20 });
  o += D.arrow(358, 364, 418, 364, { w: 5, head: 16 }) + D.arrow(520, 364, 572, 364, { w: 5, head: 16 });
  // inputs
  o += B(116, 58, 'In', { size: 28 });
  const inn = (y, icon, a, b) => D.rect(24, y, 182, 66, C.paper, { r: 14 }) + icon + B(84, y + 29, a, { size: 21, anchor: 'start' }) + T(84, y + 54, b, { size: 20, anchor: 'start' }) + D.arrow(206, y + 33, 234, y + 33, { color: C.leafDark, w: 6, head: 17 });
  o += inn(76, D.seed(44, 104, 'radish', 0.8) + D.seed(62, 114, 'radish', 0.8) + D.seed(44, 122, 'radish', 0.8), 'Seed', '42 g');
  o += inn(152, D.rect(38, 170, 34, 30, C.coir, { r: 4 }) + D.line(42, 180, 66, 178, C.coirLight, 3) + D.line(44, 190, 68, 192, C.coirDark, 3), 'Coir, dry', '250 g');
  o += inn(228, D.drop(55, 263, 0.95), 'Water', '2.0 L');
  o += inn(304, D.path('M60 312 L40 342 L54 342 L48 362 L72 330 L57 330 L66 312Z', C.sunDeep), 'Electricity', '3.02 kWh');
  o += inn(380, D.path('M34 402 L76 402 L71 424 L39 424Z', C.tray) + D.rect(31, 398, 48, 6, C.trayLight, { r: 3 }), 'Tray share', '30 g');
  // outputs
  o += B(842, 58, 'Out', { size: 28 });
  const out = (y, h, a, b, fill = C.paper, col = C.ink) => D.arrow(710, y + h / 2, 740, y + h / 2, { color: C.leafDark, w: 6, head: 17 }) + D.rect(744, y, 192, h, fill, { r: 14 }) + B(840, y + 34, a, { size: 22, fill: col }) + T(840, y + 62, b, { size: 21, fill: col });
  o += out(84, 90, 'Shoots', '250 g', C.leafDark, '#fff') + out(200, 90, 'Spent medium', '900 g, wet') + out(316, 90, 'To the air', 'heat, water vapor');
  // bottom
  o += D.rect(24, 466, 452, 110, C.paper, { r: 18, stroke: C.grey, sw: 3, dash: '4 9' }) + B(250, 500, 'Left out, and said so', { size: 22 }) + T(250, 530, 'making the lamp, transport,', { size: 21 }) + T(250, 557, 'washing up', { size: 21 });
  o += D.rect(494, 466, 442, 110, C.ink, { r: 18 }) + D.text(715, 503, 'Functional unit', { size: 21, fill: '#D8E4DE' }) + D.text(715, 540, 'per 100 g of shoots', { size: 32, weight: 700, fill: C.sun }) + D.text(715, 565, 'example data: divide each amount by 2.5', { size: 18, fill: '#D8E4DE' });
  return D.scene({ title: 'Life cycle inventory of one tray', desc: 'Inputs cross a dashed system boundary into sow, grow and harvest stages, and outputs leave.', topic: 'earth' }, o);
})();
scenes['hs-18-b'] = (() => {
  const x0 = 270, k = 0.5, X = (v) => x0 + (v - 100) * 0.58, base = 587;
  const rows = [['Grid factor', '0.05 to 0.80 kg/kWh', 163, 1070], ['Tray reuse', '50 crops to 1 crop', 558, 911], ['Lit hours a day', '12 to 24', 425, 748], ['Yield', '300 g to 200 g', 489, 733], ['Coir factor', '0.25 to 1.0 kg/kg', 562, 637]];
  let o = D.rect(24, 24, 912, 552, C.paper, { r: 18 });
  for (const v of [200, 400, 600, 800, 1000]) o += D.line(X(v), 84, X(v), 486, '#E1E8E4', 2) + T(X(v), 514, v === 1000 ? '1,000' : v, { size: 20 });
  rows.forEach(([a, b, lo, hi], i) => {
    const y = 96 + i * 78;
    o += B(48, y + 24, a, { size: 22, anchor: 'start' }) + T(48, y + 50, b, { size: 20, anchor: 'start', fill: C.soft });
    o += D.rect(X(lo), y + 6, X(base) - X(lo), 44, C.leaf) + D.rect(X(base), y + 6, X(hi) - X(base), 44, C.orange);
    o += B(X(lo) - 8, y + 36, lo, { size: 20, anchor: 'end' }) + B(X(hi) + 8, y + 36, hi === 1070 ? '1,070' : hi, { size: 20, anchor: 'start' });
  });
  o += D.line(X(base), 74, X(base), 486, C.ink, 4) + B(X(base), 62, 'base case: 587', { size: 23 }) + B(X(600), 552, 'g CO₂e per 100 g of shoots', { size: 22 }) + D.exampleTag(850, 546);
  return D.scene({ title: 'Which assumption matters most', desc: 'Tornado chart around a base of 587. The grid factor moves the total most, then tray reuse, lit hours, yield and the coir factor.', topic: 'earth' }, o);
})();

export default scenes;
