import * as D from '../draw.mjs';
const { C } = D;
const scenes = {};
const range = (n) => Array.from({ length: n }, (_, i) => i);
const T = (x, y, s, o = {}) => D.text(x, y, s, o);
const B = (x, y, s, o = {}) => D.text(x, y, s, { weight: 700, ...o });

/* ---------- 68-12 ---------- */
scenes['68-12'] = (() => {
  // pH strip, colours like a universal indicator, one cell per half step from 3 to 9
  const cols = ['#E5532D', '#EA6E2C', '#F08C2E', '#F3A934', '#F4C63B', '#E8D342', '#C3CF49', '#8FBF4D', '#5FAE57', '#3E9C7B', '#33899A', '#3A74A8', '#4A5FA6'];
  const x0 = 44, cw = 872 / 13, X = (p) => x0 + cw * ((p - 3) * 2 + 0.5);
  let o = cols.map((c, i) => D.rect(x0 + i * cw, 74, cw + 0.6, 50, c)).join('') + D.rect(x0, 74, 872, 50, 'none', { stroke: C.ink, sw: 3, r: 4 });
  for (const p of [3, 4, 5, 6, 7, 8, 9]) o += B(X(p), 109, p, { size: 28, fill: '#fff' });
  o += B(44, 54, 'more acidic', { anchor: 'start' }) + B(X(7), 54, 'neutral') + B(916, 54, 'more basic', { anchor: 'end' }) ;
  o += D.arrow(420, 46, 200, 46, { w: 4 }) ;
  // cups
  const cups = [
    [3, 104, { stage: 3, h: 34, brown: true, wilt: true }, 2, 'pH 3', 2], [4, 250, { h: 52, leaf: 24 }, 4, 'pH 4', 4], [5.5, 414, { h: 92, leaf: 26 }, 5, 'pH 5.5', 6],
    [7, 574, { h: 95, leaf: 26 }, 5, 'pH 7', 6], [8, 720, { h: 91, leaf: 26 }, 5, 'pH 8', 6],
  ];
  const y = 330;
  for (const [p, cx, pl, n, l] of cups) {
    o += D.line(X(p), 126, X(p), 146, C.ink, 3) + D.line(X(p), 146, cx, 172, C.ink, 3) + D.line(cx, 172, cx, 188, C.ink, 3) + D.circle(cx, 190, 5, C.ink);
    o += D.cup(cx - 58, y - 44, { w: 116, h: 122, fillH: 62, n, plants: pl }) + B(cx, y + 116, l, { size: 28 });
  }
  o += D.seed(80, 344, 'radish', 0.6) + D.seed(126, 346, 'radish', 0.6);
  o += D.panel(794, 176, 142, 324, '', { fill: '#FFFBEA' }) + B(865, 210, 'Control C', { size: 24 }) + D.cup(807, y - 44, { w: 116, h: 122, fillH: 62, n: 5, plants: { h: 78, leaf: 24 } }) + T(865, y + 108, 'pH 4 water', { size: 21 }) + T(865, y + 134, 'brought back', { size: 21 }) + T(865, y + 160, 'to pH 7', { size: 21 });
  o += D.rect(44, 482, 730, 92, C.paper, { r: 16 }) + D.drop(80, 528, 1.3) + T(112, 520, 'Same seeds, same coir, same light.', { anchor: 'start', size: 24 }) + B(112, 552, 'Only the water changes.', { anchor: 'start', size: 24 }) + D.exampleTag(692, 548);
  return D.scene({ title: 'Radish cups watered at five pH levels', desc: 'A pH scale with cups of radish at pH 3, 4, 5.5, 7 and 8, and an extra control cup.', topic: 'water' }, o);
})();

scenes['68-12-b'] = (() => {
  const beaker = (x, title, whole) => {
    const w = 390, y = 128, h = 356;
    let o = D.jar(x, y - 10, { w, h: h + 10, liquid: '#D3ECF8', level: 0.9 });
    const spot = (i) => [48 + (i % 7) * 49 + (Math.floor(i / 7) % 2 ? 6 : -6), 92 + Math.floor(i / 7) * 58 + ((i * 5) % 7) * 2 - 6];
    const H = [2, 12, 22, 31], A = whole ? [5, 15, 25, 28] : [9, 25];
    for (const i of range(33)) {
      const [a, b] = spot(i), cx = x + a, cy = y + b;
      if (H.includes(i)) o += D.circle(cx, cy, 21, C.pink) + B(cx, cy + 8, 'H⁺', { size: 21, fill: '#fff' });
      else if (A.includes(i)) o += whole ? D.circle(cx, cy, 17, C.sun, { stroke: C.sunDeep, sw: 2 }) : D.circle(cx, cy, 21, C.purpleLight, { stroke: C.purple, sw: 2 });
      else if (whole && i !== 32 && i !== 0) o += D.circle(cx, cy, 17, C.sun, { stroke: C.sunDeep, sw: 2 }) + D.circle(cx + 13, cy - 11, 10, C.pink, { stroke: '#fff', sw: 1.5 });
    }
    return o + B(x + w / 2, 62, title, { size: 29 }) + T(x + w / 2, 96, 'pH 4', { size: 26 });
  };
  let o = beaker(50, 'Sulfuric acid (acid rain)', false) + beaker(520, 'Vinegar (our model)', true);
  o += D.circle(66, 526, 14, C.pink) + T(90, 534, 'free hydrogen ion: sets the pH', { anchor: 'start', size: 23 });
  o += D.circle(66, 566, 13, C.purpleLight, { stroke: C.purple, sw: 2 }) + T(90, 574, 'sulfate', { anchor: 'start', size: 23 });
  o += D.circle(534, 528, 14, C.sun, { stroke: C.sunDeep, sw: 2 }) + D.circle(545, 519, 8, C.pink) + T(566, 534, 'whole acetic acid: hidden reserve', { anchor: 'start', size: 23 });
  o += D.circle(534, 566, 14, C.sun, { stroke: C.sunDeep, sw: 2 }) + T(566, 574, 'acetate', { anchor: 'start', size: 23 });
  return D.scene({ title: 'Same pH, different amounts of acid', desc: 'Both beakers have four free hydrogen ions. The vinegar beaker also has 23 whole acetic acid molecules.', topic: 'water' }, o);
})();

/* ---------- 68-13 ---------- */
scenes['68-13'] = (() => {
  const gauge = (x, y, f, c) => D.rect(x - 34, y, 68, 118, C.paper, { r: 10, stroke: C.ink, sw: 4 }) + D.rect(x - 14, y - 11, 28, 10, C.ink, { r: 3 }) + D.rect(x - 27, y + 7 + 104 * (1 - f), 54, 104 * f, c, { r: 5 });
  const xs = [150, 365, 590, 815], g0 = 288;
  let o = D.rect(290, 24, 646, 396, '#FBDDE6', { r: 18 }) + B(613, 58, 'Feeding test: day 4 to day 11', { size: 26, fill: '#A81F50' });
  o += D.rect(24, g0, 912, 34, C.coir) + D.rect(24, g0 + 34, 912, 84, '#A3754B');
  o += D.sprout(150, g0 + 26, { stage: 1, roots: 56, h: 100 }) ;
  o += D.sprout(365, g0 + 4, { h: 92, roots: 76 }) + D.sprout(590, g0 + 4, { h: 126, roots: 88 }) + D.sprout(815, g0 + 4, { h: 146, roots: 96, stage: 4, leaf: 50 });
  // drops of feed at days 4 and 8
  for (const x of [365, 590]) o += D.drop(x + 78, g0 - 30, 1.1, C.pink) + B(x + 100, g0 - 24, 'feed', { size: 22, anchor: 'start', fill: '#A81F50' });
  o += D.scissors(898, g0 - 22, { s: 0.6, rot: 0 }) ;
  ['Day 1', 'Day 4', 'Day 8', 'Day 11'].forEach((d, i) => { o += D.pill(xs[i], 420, d, { size: 24 }); });
  [1, 0.55, 0.22, 0.08].forEach((f, i) => { o += gauge(xs[i], 466, f, [C.leafDark, C.leaf, C.sunDeep, C.red][i]); });
  ['full', 'about\nhalf?', 'low?', 'nearly\nempty?'].forEach((s, i) => { o += B(xs[i] + 46, i % 2 ? 518 : 532, s, { size: 23, anchor: 'start' }); });
  o += B(28, 506, 'Food\nleft in\nseed', { size: 23, anchor: 'start' });
  return D.scene({ title: 'A radish uses up its seed reserves', desc: 'Four growth stages with a gauge of stored food falling from full to nearly empty. Feeding starts on day 4.', topic: 'water' }, o);
})();

scenes['68-13-b'] = (() => {
  const ax = D.axes(120, 64, 560, 420, { xr: [0, 3], yr: [0, 36], xTicks: [[0.5, '0'], [1.5, '50'], [2.5, '100']], yTicks: [0, 6, 12, 18, 24, 30, 36], xLabel: 'Nitrogen in the feed (mg/L)', yLabel: 'Fresh mass per tray (g)', size: 21 });
  const d = [[22, 23, 25, 26], [24, 26, 28, 30], [25, 27, 29, 31]], cs = [C.grey, C.leaf, C.leafDark];
  let o = ax.svg;
  d.forEach((a, i) => { const m = a.reduce((p, q) => p + q) / 4; o += D.bars(ax, [{ x: i + 0.5, v: m, color: cs[i] }], { w: 116, show: false }).replace('/>', ' opacity="0.35"/>') + D.line(ax.X(i + 0.5) - 62, ax.Y(m), ax.X(i + 0.5) + 62, ax.Y(m), C.ink, 5) + a.map((v, k) => D.circle(ax.X(i + 0.5) - 39 + k * 26, ax.Y(v), 9, cs[i], { stroke: '#fff', sw: 2 })).join('') + B(ax.X(i + 0.5), ax.Y(4), `mean ${m} g`, { size: 22 }); });
  o += D.exampleTag(212, 90);
  o += D.panel(706, 64, 230, 420);
  o += D.line(728, 104, 780, 104, C.ink, 5) + T(792, 112, 'mean', { size: 22, anchor: 'start' }) + D.circle(754, 146, 9, C.leaf) + T(792, 154, 'one tray', { size: 22, anchor: 'start' });
  o += D.line(726, 186, 916, 186, C.line, 3) + B(821, 226, '0 to 50', { size: 24 }) + T(821, 256, '+12.5%', { size: 26 }) + B(821, 316, '50 to 100', { size: 24 }) + T(821, 346, '+3.7%', { size: 26 }) + T(821, 396, 'The two fed\ngroups overlap.', { size: 23 });
  return D.scene({ title: 'Example harvest mass for three feed strengths', desc: 'Means are 24, 27 and 28 grams, with four trays per group.', topic: 'water' }, o);
})();

/* ---------- 68-14 ---------- */
scenes['68-14'] = (() => {
  let o = D.rect(24, 24, 446, 552, '#FFF9E3', { r: 18 }) + D.rect(490, 24, 446, 552, '#E3E6E2', { r: 18 });
  // left: bright
  o += D.lamp(247, 104, { w: 260, beam: 180, spread: 40, cord: false, op: 0.55 });
  const lamp2 = D.lamp(713, 104, { w: 260, beam: 54, spread: 14, cord: false, op: 0.55 });
  o += lamp2 + D.rect(546, 158, 334, 18, '#C9D0CC', { stroke: C.soft, sw: 3, r: 3 }) + range(20).map((i) => D.line(556 + i * 16.6, 160, 564 + i * 16.6, 174, C.soft, 2)).join('') + D.line(548, 176, 548, 338, C.soft, 6) + D.line(878, 176, 878, 338, C.soft, 6) + B(713, 200, 'shade cloth', { size: 21 });
  o += D.tray(107, 292, 280, { n: 9, species: 'cabbage', tone: 'purple', plantH: 36 }) + D.tray(573, 292, 280, { n: 9, species: 'cabbage', plantH: 54, leaf: 0, tone: '' }).replaceAll('#5C5A8E', '#5E9457').replaceAll(C.purple, '#A78DBB');
  o += B(247, 58, 'Bright light', { size: 28 }) + B(713, 58, 'Dim light', { size: 28 });
  const cl = (cx, vals, idx, col) => {
    let s = D.rect(cx - 200, 356, 400, 204, C.paper, { r: 14 });
    s += D.rect(cx - 186, 372, 62, 172, col, { r: 8 });
    [['R', '#D9402B'], ['G', '#3F9B3A'], ['B', '#2F6FCE']].forEach(([l, c], i) => { const yy = 384 + i * 38; s += B(cx - 102, yy + 21, l, { size: 24 }) + D.rect(cx - 82, yy, vals[i] * 1.32, 28, c, { r: 4 }) + B(cx - 74 + vals[i] * 1.32, yy + 22, vals[i], { size: 22, anchor: 'start' }); });
    return s + B(cx + 38, 532, `purple index ${idx}`, { size: 26 });
  };
  o += cl(247, [118, 72, 110], '1.6', 'rgb(118,72,110)') + cl(713, [96, 138, 70], '0.6', 'rgb(96,138,70)');
  o += D.exampleTag(480, 46);
  return D.scene({ title: 'Red cabbage in bright and dim light', desc: 'Bright-light seedlings are short and purple with an example purple index of 1.6. Shaded seedlings are taller and greener with an index of 0.6.', topic: 'chemistry' }, o);
})();

scenes['68-14-b'] = (() => {
  const R = '#D9402B', G = '#2F9A3A', Bl = '#2F6FCE';
  const leaf = (x, y, c, v) => D.path(`M${x - 170} ${y} C${x - 120} ${y - 58} ${x + 90} ${y - 62} ${x + 170} ${y} C${x + 90} ${y + 50} ${x - 120} ${y + 50} ${x - 170} ${y}Z`, c) + D.line(x - 160, y, x + 140, y, v, 5) + D.line(x - 215, y + 10, x - 165, y, v, 10);
  const side = (x, title, c, v, back, absorbed, note) => {
    let o = D.panel(x, 24, 446, 552, title, { size: 28 });
    const cx = x + 232, y = 392;
    o += leaf(cx, y, c, v);
    [R, G, Bl].forEach((k, i) => { o += D.arrow(x + 40 + i * 24, 138, cx - 100 + i * 24, y - 40, { color: k, w: 9, head: 24 }); });
    o += B(x + 34, 112, 'white light in', { size: 23, anchor: 'start' });
    back.forEach(([k, w], i) => { o += D.arrow(cx + 10 + i * 34, y - 46, cx + 118 + i * 34, 152, { color: k, w, head: 14 + w }); });
    return o + B(x + 420, 124, note, { size: 23, anchor: 'end' }) + B(cx, 490, 'absorbed:', { size: 24 }) + absorbed.map(([k, l], i) => D.pill(cx + (i - (absorbed.length - 1) / 2) * 120, 532, l, { fill: k, size: 23 })).join('');
  };
  const o = side(24, 'Green leaf', C.leaf, '#CFE8B4', [[G, 10]], [[R, 'red'], [Bl, 'blue']], 'green out') + side(490, 'Purple leaf', '#7A4B9A', C.purpleLight, [[R, 9], [Bl, 9]], [[G, 'green']], 'red + blue out');
  return D.scene({ title: 'Why a leaf looks green or purple', desc: 'A green leaf absorbs red and blue and reflects green. A purple leaf absorbs green and reflects some red and blue.', topic: 'chemistry' }, o);
})();

/* ---------- 68-15 ---------- */
const PEAS = [[0.17, 5.2], [0.18, 6.4], [0.19, 5.6], [0.2, 7.1], [0.21, 6], [0.21, 7.5], [0.22, 6.6], [0.23, 8], [0.24, 6.9], [0.24, 7.8], [0.25, 8.6], [0.26, 7.2], [0.27, 8.3], [0.28, 9.4], [0.29, 8.1], [0.3, 9]];
scenes['68-15'] = (() => {
  const ax = D.axes(112, 44, 520, 446, { xr: [0.14, 0.348], yr: [0, 11], xTicks: [[0.15, '0.15'], [0.2, '0.20'], [0.25, '0.25'], [0.3, '0.30']], yTicks: [0, 2, 4, 6, 8, 10], xLabel: 'Seed mass (g)', yLabel: 'Height on day 8 (cm)', size: 22 });
  const f = (m) => 26 * m + 1.3, L = (a, b, c, d, col, w, o) => D.line(ax.X(a), ax.Y(b), ax.X(c), ax.Y(d), col, w, o);
  let o = ax.svg + L(0.155, f(0.155), 0.315, f(0.315), C.leafDark, 5);
  o += L(0.2, f(0.2), 0.3, f(0.2), C.ink, 3, { dash: '7 7' }) + L(0.3, f(0.2), 0.3, f(0.3), C.ink, 3, { dash: '7 7' }) + D.points(ax, PEAS, { r: 10 });
  o += T(ax.X(0.25), ax.Y(f(0.2)) + 30, '0.1 g heavier', { size: 23 }) + T(ax.X(0.3) + 14, ax.Y(7.9), '2.6 cm\ntaller', { size: 23, anchor: 'start' }) + B(ax.X(0.172), ax.Y(8.6), 'line of fit', { size: 24, fill: C.leafDark }) + D.arrow(ax.X(0.178), ax.Y(8.3), ax.X(0.192), ax.Y(6.55), { color: C.leafDark, w: 4 });
  o += D.exampleTag(ax.X(0.182), ax.Y(0.8));
  // right: the two extremes as pictures
  o += D.panel(656, 44, 280, 532, 'Track each seed', { size: 26 });
  const base = 440;
  o += D.line(676, base + 2, 916, base + 2, C.coir, 14);
  o += D.sprout(735, base - 4, { species: 'pea', h: 128, leaf: 0.85 }) + D.sprout(860, base - 4, { species: 'pea', h: 214, leaf: 0.7 });
  o += D.seed(735, 494, 'pea', 0.86) + D.seed(860, 490, 'pea', 1.15) + D.arrow(735, 472, 735, 454, { w: 4, head: 12 }) + D.arrow(860, 464, 860, 454, { w: 4, head: 10 });
  o += T(735, 550, '0.17 g', { size: 24, weight: 700 }) + T(860, 550, '0.30 g', { size: 24, weight: 700 });
  o += B(735, 270, '5.2 cm', { size: 24 }) + B(856, 176, '9.0 cm', { size: 24 }) ;
  return D.scene({ title: 'Pea seed mass and seedling height', desc: 'Scatter plot of 16 example peas with a rising line of fit. A pea 0.1 gram heavier tends to be about 2.6 centimeters taller.', topic: 'data' }, o);
})();

/* ---------- 68-16 ---------- */
const frill = (x, y, L, rot, c = '#2F7A3C') => D.g(D.path(`M0 0 L${L * 0.35} 0`, 'none', { stroke: '#CFE3B0', sw: 7 }) + range(9).map((i) => { const t = 0.3 + i * 0.085, w = L * 0.3 * Math.sin((i + 1.6) / 10 * Math.PI); return D.circle(L * t, -w, L * 0.105, c) + D.circle(L * t, w, L * 0.105, c); }).join('') + D.ellipse(L * 0.66, 0, L * 0.36, L * 0.27, c) + D.path(`M${L * 0.3} 0 L${L * 0.95} 0 M${L * 0.5} 0 L${L * 0.66} ${-L * 0.18} M${L * 0.5} 0 L${L * 0.66} ${L * 0.18} M${L * 0.7} 0 L${L * 0.82} ${-L * 0.13} M${L * 0.7} 0 L${L * 0.82} ${L * 0.13}`, 'none', { stroke: '#CFE3B0', sw: 3.5 }), { x, y, rot });
const kale = (x, y) => frill(x, y + 70, 112, -148) + frill(x, y + 70, 112, -32) + frill(x, y + 70, 132, -118, '#37884A') + frill(x, y + 70, 132, -62, '#37884A') + frill(x, y + 72, 142, -90, '#439A55');
const cabbage = (x, y) => D.path(`M${x - 78} ${y + 20} C${x - 96} ${y - 50} ${x - 40} ${y - 78} ${x} ${y - 66} C${x + 40} ${y - 78} ${x + 96} ${y - 50} ${x + 78} ${y + 20} C${x + 66} ${y + 74} ${x - 66} ${y + 74} ${x - 78} ${y + 20}Z`, '#5FA55A') + D.circle(x, y - 2, 58, '#A9D48B') + D.path(`M${x - 40} ${y + 40} C${x - 44} ${y - 14} ${x - 14} ${y - 50} ${x + 24} ${y - 54} M${x - 6} ${y + 55} C${x - 20} ${y + 10} ${x + 4} ${y - 20} ${x + 52} ${y - 24} M${x + 34} ${y + 44} C${x + 22} ${y + 24} ${x + 30} ${y + 4} ${x + 56} ${y + 2} M${x - 20} ${y - 26} L${x - 44} ${y - 26} M${x + 8} ${y - 8} L${x + 2} ${y - 34}`, 'none', { stroke: '#F1F9E4', sw: 4.5 }) + D.path(`M${x - 78} ${y + 20} C${x - 40} ${y + 12} ${x - 34} ${y + 44} ${x - 26} ${y + 62} M${x + 78} ${y + 20} C${x + 48} ${y + 18} ${x + 44} ${y + 40} ${x + 30} ${y + 60}`, 'none', { stroke: '#3E7F43', sw: 4 });
const sprouts = (x, y) => D.path(`M${x - 9} ${y + 74} L${x - 6} ${y - 46} L${x + 6} ${y - 46} L${x + 9} ${y + 74}Z`, '#BFD79A') + [[-150, 40], [-120, 46], [-90, 48], [-60, 46], [-30, 40]].map(([r, l]) => D.g(D.path(`M0 0 C${l * 0.3} -22 ${l} -22 ${l + 8} 0 C${l} 22 ${l * 0.3} 22 0 0Z`, '#3E8E46') + D.line(6, 0, l - 4, 0, '#CFE3B0', 3), { x, y: y - 42, rot: r })).join('') + range(5).map((i) => [-1, 0, 1].map((k) => (k === 0 && i % 2 ? '' : D.circle(x + k * 23, y - 18 + i * 21 + (k === 0 ? 8 : 0), 13.5, k ? '#7DBB5E' : '#92CB72', { stroke: '#4C8A45', sw: 2.5 }) + D.path(`M${x + k * 23 - 6} ${y - 15 + i * 21 + (k === 0 ? 8 : 0)} q6 -9 13 -6`, 'none', { stroke: '#E5F3D3', sw: 2.5 }))).join('')).join('');
const kohlrabi = (x, y) => [[-26, -128, 58], [0, -90, 74], [26, -52, 58]].map(([dx, r, l]) => D.g(D.line(0, 0, l * 0.6, 0, '#B9D88F', 7) + D.path(`M${l * 0.5} 0 C${l * 0.7} -24 ${l * 1.35} -22 ${l * 1.5} 0 C${l * 1.35} 22 ${l * 0.7} 24 ${l * 0.5} 0Z`, '#3E8E46') + D.line(l * 0.5, 0, l * 1.35, 0, '#CFE3B0', 3), { x: x + dx, y: y - 2, rot: r })).join('') + D.ellipse(x, y + 34, 54, 42, '#BFDF95', { stroke: '#7FAE5A', sw: 4 }) + D.path(`M${x - 34} ${y + 18} q12 -10 24 -2 M${x + 10} ${y + 14} q12 -8 24 4`, 'none', { stroke: '#7FAE5A', sw: 4 }) + D.line(x, y + 76, x, y + 90, '#C9B98C', 7);
const florets = (x, y, c1, c2, c3, stalk, leaves) => (leaves ? [[-150, 74], [-30, 74], [-118, 92], [-62, 92]].map(([r, l]) => D.g(D.path(`M0 0 C${l * 0.2} -30 ${l * 0.9} -34 ${l} 0 C${l * 0.9} 34 ${l * 0.2} 30 0 0Z`, '#4F9A4C') + D.line(4, 0, l * 0.85, 0, '#CFE3B0', 4), { x, y: y + 48, rot: r })).join('') : '') + D.path(`M${x - 16} ${y + 82} L${x - 22} ${y + 24} L${x - 52} ${y - 4} L${x + 52} ${y - 4} L${x + 22} ${y + 24} L${x + 16} ${y + 82}Z`, stalk) + [[-48, -8, 25], [48, -8, 25], [-26, 8, 24], [26, 8, 24], [-34, -36, 27], [34, -36, 27], [0, -48, 29], [0, -10, 30]].map(([a, b, r]) => D.circle(x + a, y + b, r, c1, { stroke: c3, sw: 2 }) + range(6).map((i) => D.circle(x + a + Math.cos(i * 2.4) * r * 0.55, y + b + Math.sin(i * 2.4) * r * 0.5, r * 0.2, c2)).join('')).join('');
const wild = (x, y) => D.line(x, y + 96, x, y - 104, '#7FAE5A', 9) + D.line(x, y - 40, x - 34, y - 92, '#7FAE5A', 5) + D.line(x, y - 48, x + 34, y - 98, '#7FAE5A', 5) + [[0, -116], [-38, -100], [38, -106], [-20, -84], [18, -88]].map(([a, b]) => [0, 90, 180, 270].map((r) => D.g(D.ellipse(9, 0, 9, 6, C.sun), { x: x + a, y: y + b, rot: r + 45 })).join('') + D.circle(x + a, y + b, 4, C.sunDeep)).join('') + [[-160, 84, 88], [-20, 84, 88], [-150, 40, 74], [-30, 44, 74], [-140, 4, 54], [-40, 2, 54]].map(([r, dy, l]) => D.g(D.path(`M0 0 L${l * 0.25} 0 C${l * 0.3} -26 ${l * 0.9} -30 ${l} 0 C${l * 0.9} 28 ${l * 0.3} 26 ${l * 0.25} 0`, '#5E9E63') + D.line(0, 0, l * 0.85, 0, '#D5E8BF', 4), { x, y: y + dy, rot: r })).join('');
scenes['68-16'] = (() => {
  let o = D.panel(372, 96, 216, 408) + wild(480, 286) + B(480, 424, 'Wild ancestor', { size: 25 }) + T(480, 454, 'Brassica oleracea', { size: 22, italic: true }) + D.line(400, 384, 560, 384, C.coir, 6);
  o += B(480, 54, 'One species. People chose different parts.', { size: 30 });
  const items = [['Kale', 'leaves', (x, y) => D.g(kale(0, 0), { y: 4, s: 0.86 })], ['Cabbage', 'end bud', cabbage], ['Brussels\nsprouts', 'side buds', () => D.g(sprouts(0, 0), { y: 0, s: 0.94 })], ['Kohlrabi', 'swollen\nstem', () => D.g(kohlrabi(0, 0), { y: 8, s: 0.84 })], ['Broccoli', 'flower buds\nand stalks', (x, y) => florets(x, y, '#3E8E46', '#6DB45E', '#2C6E38', '#A9CB84')], ['Cauliflower', 'flower\nhead', (x, y) => florets(x, y, '#FBF3DC', '#E9DBB3', '#D8C795', '#E6EBC8', true)]];
  items.forEach(([n, part, f], i) => {
    const L = i < 3, r = i % 3, y0 = 88 + r * 166, vx = L ? 252 : 708, tx = L ? 34 : 926, an = L ? 'start' : 'end', two = n.includes('\n');
    o += D.rect(L ? 24 : 612, y0, 324, 156, C.paper, { r: 16 }) + D.g(f(0, 0), { x: vx, y: y0 + 78, s: 0.84 });
    const ty = y0 + (two ? 48 : 60);
    o += B(tx, ty, n, { size: 25, anchor: an }) + T(tx, ty + (two ? 62 : 34), part, { size: 22, anchor: an, fill: C.leafDark, weight: 700 });
  });
  for (const r of [0, 1, 2]) { const y = 170 + r * 126, ye = 166 + r * 166; o += D.arrow(378, y, 351, ye, { w: 6, color: C.pink, head: 18 }) + D.arrow(582, y, 609, ye, { w: 6, color: C.pink, head: 18 }); }
  return D.scene({ title: 'One species bred into six vegetables', desc: 'A wild ancestor in the center with arrows to kale, cabbage, Brussels sprouts, kohlrabi, broccoli and cauliflower, each labeled with the selected plant part.', topic: 'structure' }, o);
})();

/* ---------- 68-17 ---------- */
const microbit = (x, y) => {
  let o = D.rect(x, y, 210, 168, '#1D2B33', { r: 16 }) + D.rect(x + 4, y + 132, 202, 36, '#D9B45A', { r: 4 });
  const down = ['..#..', '..#..', '#.#.#', '.###.', '..#..'];
  down.forEach((r, j) => [...r].forEach((c, i) => { o += D.rect(x + 67 + i * 17, y + 26 + j * 17, 8, 12, c === '#' ? '#FF5A4D' : '#4A5A63', { r: 2 }); }));
  o += D.circle(x + 32, y + 66, 14, '#111') + D.circle(x + 32, y + 66, 8, C.metal) + D.circle(x + 178, y + 66, 14, '#111') + D.circle(x + 178, y + 66, 8, C.metal);
  ['0', '1', '2', '3V', 'GND'].forEach((p, i) => { o += D.circle(x + 26 + i * 40, y + 132, 9, '#1D2B33') + B(x + 26 + i * 40, y + 161, p, { size: 17 }); });
  return o;
};
const battery = (x, y, n = 3) => D.rect(x, y, 34 + n * 30, 66, '#3A4745', { r: 8 }) + range(n).map((i) => D.rect(x + 20 + i * 30, y + 14, 22, 42, i % 2 ? '#F08C3A' : '#FFC22E', { r: 4 }) + D.rect(x + 26 + i * 30, y + 9, 10, 6, C.metal)).join('');
scenes['68-17'] = (() => {
  let o = '';
  // stand + tray + sensor
  o += D.rect(62, 412, 300, 164, '#C9A877', { r: 6 }) + D.rect(62, 412, 300, 14, C.cardDark, { r: 4 });
  o += D.rect(118, 284, 22, 84, '#2E6E8E', { r: 5 }) + D.path('M118 364 L129 384 L140 364Z', '#2E6E8E');
  o += D.row(150, 370, 214, 8, { h: 52 }) + D.tray(40, 362, 344);
  o += D.rect(112, 262, 34, 40, C.ink, { r: 6 });
  // microbit
  const wire = (d, c, w = 6) => D.path(d, 'none', { stroke: c, sw: w });
  o += D.g(microbit(0, 0), { x: 194, y: 50 });
  o += wire('M220 219 L220 236 Q220 244 212 244 L137 244 Q129 244 129 252 L129 262', C.pink);
  // driver board
  o += wire('M260 219 L260 262 Q260 272 270 272 L464 272 Q474 272 474 262 L474 142 Q474 132 484 132 L548 132', C.leaf);
  o += D.path('M530 121 L556 132 L530 143Z', C.leaf) ;
  o += D.rect(556, 68, 164, 128, '#2A6A5A', { r: 10 }) + D.rect(576, 88, 60, 52, '#2F8FCE', { r: 5 }) + D.rect(656, 84, 44, 26, '#C9D3D0', { r: 4 }) + D.circle(668, 97, 6, C.ink) + D.circle(688, 97, 6, C.ink) + B(638, 178, 'driver board', { size: 22, fill: '#fff' });
  o += battery(808, 88) + wire('M808 112 L720 112', C.red, 5) + wire('M808 132 L720 132', C.ink, 5) + B(870, 182, 'pump batteries', { size: 20 }).replace('x="870"', 'x="862"');
  // tank + pump
  const tx = 560, ty = 420;
  o += D.jar(tx, ty, { w: 330, h: 156, liquid: C.waterLight, level: 0.72 });
  o += D.rect(692, 506, 88, 52, C.ink, { r: 12 }) + B(736, 540, 'pump', { size: 22, fill: '#fff' });
  o += wire('M672 196 L672 300 Q672 312 684 312 L748 312 Q760 312 760 324 L760 506', C.red, 5) + wire('M692 196 L692 282 Q692 294 704 294 L766 294 Q778 294 778 306 L778 506', C.ink, 5);
  o += D.path('M716 508 L716 366 Q716 336 686 336 L410 336 Q392 336 392 344 L392 350', 'none', { stroke: C.water, sw: 13 }) + D.path('M716 508 L716 366 Q716 336 686 336 L410 336 Q392 336 372 340', 'none', { stroke: '#E8F5FC', sw: 5 });
  o = o.replace('Q392 336 392 344 L392 350', 'Q392 336 372 340');
  o += D.drop(358, 356, 0.6);
  o += D.arrow(600, 362, 480, 362, { color: C.water, w: 5 }) + B(540, 396, 'water', { size: 22, fill: '#1D6A9E' });
  // step badges + labels
  o += D.badge(62, 290, 1, { fill: C.pink }) + B(30, 252, 'Sense', { size: 26, anchor: 'start' });
  o += D.badge(438, 74, 2, { fill: C.ink }) + B(300, 38, 'Decide', { size: 26 });
  o += D.badge(526, 58, 3, { fill: C.leafDark }) + B(638, 52, 'Switch', { size: 26 }).replace('x="638"', 'x="604"');
  o += D.badge(850, 336, 4, { fill: '#1D6A9E' }) + B(882, 344, 'Act', { size: 26, anchor: 'start' });
  o += B(380, 262, 'on / off', { size: 22, fill: C.leafDark }) ;
  o += B(212, 478, 'Tray sits higher', { size: 24 }) + B(212, 508, 'than the tank', { size: 24 }) + T(212, 546, 'Wait, then sense again.', { size: 22 }) + T(462, 478, 'Not shown:\npower and\nground wires\nfor the sensor\nand board', { size: 21 });
  return D.scene({ title: 'A feedback loop that waters a tray', desc: 'Moisture sensor to micro:bit pin 0, pin 1 to a driver board, driver board to a pump with its own batteries, and water back to the tray.', topic: 'engineering' }, o);
})();

scenes['68-17-b'] = (() => {
  const ax = D.axes(112, 44, 800, 440, { xr: [0, 12], yr: [0, 100], xTicks: [0, 2, 4, 6, 8, 10, 12], yTicks: [0, 20, 40, 60, 80, 100], xLabel: 'Hours', yLabel: 'Moisture (%)', size: 22 });
  // falls 6 points an hour; two pulses add 12 points each when it dips under 40
  const pts = []; let m = 66, t = 0; const hits = [];
  while (t < 12) { pts.push([t, m]); if (m < 40) { hits.push(t); m += 24; t += 0.12; pts.push([t, m]); } t += 0.1; m -= 0.6; }
  let o = ax.svg + D.rect(ax.X(0) + 2, ax.Y(40), 798, ax.Y(0) - ax.Y(40) - 2, '#FBE6D8') + D.line(ax.X(0), ax.Y(40), ax.X(12), ax.Y(40), C.red, 4, { dash: '12 9' });
  o += D.series(ax, pts, { color: C.water, dots: 0, w: 6 }) + B(ax.X(11.8), ax.Y(30) , 'threshold: 40%', { size: 24, fill: C.red, anchor: 'end' }) + T(ax.X(0.3), ax.Y(8), 'Too dry: the code turns the pump on', { size: 24, anchor: 'start' });
  hits.forEach((h) => { o += D.drop(ax.X(h) - 0, ax.Y(74), 1) ; });
  o += B(ax.X(hits[0]) + 26, ax.Y(76) + 4, '2 pulses', { size: 23, anchor: 'start' }) + D.exampleTag(ax.X(10.7), ax.Y(94)) + B(ax.X(1.5), ax.Y(72), 'slowly dries', { size: 23 });
  return D.scene({ title: 'Moisture readings with a threshold', desc: 'Example moisture falls to 40 percent, jumps when the pump pulses, then falls again.', topic: 'engineering' }, o);
})();

/* ---------- 68-18 ---------- */
scenes['68-18'] = (() => {
  const bx = (x, vented) => {
    const w = 330, y = 150, h = 280, air = vented ? '#F2FAFD' : '#CFE3EA';
    let o = D.rect(x, y, w, h, air, { r: 12 });
    if (!vented) {
      o += range(34).map((i) => D.circle(x + 22 + ((i * 83) % (w - 44)), y + 40 + ((i * 47) % 130), 3.5, '#8FB9CC', { op: 0.75 })).join('');
      o += range(9).map((i) => D.drop(x + 30 + i * 34, y + 22 + (i % 3) * 5, 0.5 + (i % 2) * 0.12)).join('') + D.drop(x + 95, y + 92, 0.55) + D.drop(x + 236, y + 78, 0.55);
    }
    const ty = y + 214;
    if (vented) o += D.row(x + 48, ty + 6, w - 96, 8, { h: 74, leaf: 27 });
    else {
      o += [[56, 70], [92, 78], [128, 72]].map(([a, hh]) => D.sprout(x + a, ty + 6, { h: hh, leaf: 27 })).join('');
      // fallen seedlings: pinched brown base, stem lying over
      o += [[172, 74], [202, 66], [232, 60]].map(([a, k]) => D.g(D.path('M0 0 L5 -9', 'none', { stroke: '#7A5A34', sw: 5 }) + D.g(D.sprout(0, 0, { h: k, leaf: 24 }), { x: 5, y: -9, rot: 70 }), { x: x + a - 14, y: ty + 4 })).join('');
    }
    o += D.tray(x + 28, ty, w - 56);
    o += D.rect(x, y, w, h, 'none', { r: 12, stroke: C.soft, sw: 6 }) + D.rect(x - 8, y - 12, w + 16, 18, C.soft, { r: 5 });
    return o;
  };
  let o = bx(60, false) + bx(570, true);
  // vents in the right box: low left, high right
  o += D.rect(562, 300, 16, 42, '#F2FAFD') + D.rect(892, 176, 16, 42, '#F2FAFD');
  o += D.fan(498, 318, { s: 0.62, wind: false });
  o += D.arrow(540, 321, 604, 321, { color: C.water, w: 7, head: 20 }) + D.arrow(606, 290, 782, 208, { color: C.water, w: 7, head: 20, curve: 30 }) + D.arrow(806, 204, 934, 197, { color: C.water, w: 7, head: 20 });
  o += B(225, 66, 'Sealed: still, wet air', { size: 28 }) + B(225, 100, 'water collects on the lid', { size: 22, weight: 400 });
  o += B(690, 66, 'Vented: moving air', { size: 28 }) + B(690, 100, 'in low, out high', { size: 22, weight: 400 });
  const meter = (x, v, l) => D.rect(x, 462, 330, 96, C.paper, { r: 16 }) + D.rect(x + 20, 480, 112, 60, '#CDE7C6', { r: 8, stroke: C.ink, sw: 4 }) + B(x + 76, 521, v, { size: 32 }) + B(x + 150, 503, 'humidity', { size: 23, anchor: 'start' }) + T(x + 150, 533, l, { size: 22, anchor: 'start' });
  o += meter(60, '96%', '9 of 100 fallen') + meter(570, '63%', '0 of 100 fallen') + D.exampleTag(480, 510);
  return D.scene({ title: 'A sealed box and a vented box', desc: 'The sealed box is humid with fallen seedlings. The vented box has air entering low and leaving high, with upright seedlings.', topic: 'engineering' }, o);
})();

scenes['68-18-b'] = (() => {
  const R = 128, soil = D.rect(-R, 28, R * 2, R, C.coir) + D.rect(-R, 28, R * 2, 8, C.coirDark);
  const grit = range(16).map((i) => D.circle(-110 + ((i * 53) % 220), 46 + ((i * 29) % 74), 4, i % 2 ? C.coirDark : C.coirLight)).join('');
  const healthy = soil + grit + D.path('M0 40 L0 -140', 'none', { stroke: '#B02A5B', sw: 34 }) + D.path('M0 40 L0 -140', 'none', { stroke: C.pink, sw: 28 }) + D.path('M-6 30 L-6 -140', 'none', { stroke: C.pinkLight, sw: 5 }) + D.path('M0 40 Q6 90 -4 130', 'none', { stroke: C.root, sw: 18 });
  const rot = soil + grit + D.path('M-8 40 Q-6 90 -14 130', 'none', { stroke: '#D9C9A2', sw: 14 }) + D.path('M26 -6 Q74 -44 140 -46', 'none', { stroke: '#B02A5B', sw: 34 }) + D.path('M26 -6 Q74 -44 140 -46', 'none', { stroke: C.pink, sw: 28 }) + D.path('M-13 44 L-13 28 C-11 10 0 6 14 -10 L38 14 C18 18 5 24 1 32 L1 44Z', '#6A4A2A') + D.path('M-7 40 L-6 26 C0 16 12 10 26 2', 'none', { stroke: '#6A4A2A', sw: 11 });
  const hy = (i) => -62 + i * 6.2;
  const hairs = D.rect(-R, -R, R * 2, R * 2, '#5B4030') + range(17).map((i) => { const l = 62 * Math.sin((i + 2) / 20 * Math.PI) + 8; return D.path(`M0 ${hy(i)} q${-l / 2} ${-7} ${-l} ${3 + (i % 3) * 2} M0 ${hy(i)} q${l / 2} ${-7} ${l} ${2 + (i % 2) * 3}`, 'none', { stroke: '#FFFFFF', sw: 2.4, op: 0.92 }); }).join('') + D.path('M0 -140 L0 76', 'none', { stroke: '#FBF5E2', sw: 24 }) + D.path('M-12 70 Q0 122 12 70Z', '#F1E3B8', { stroke: '#F1E3B8', sw: 2 });
  let o = D.lens(170, 220, R, healthy, { handle: 90 }) + D.lens(480, 220, R, rot, { handle: 90 }) + D.lens(790, 220, R, hairs, { handle: 90, fill: '#5B4030' });
  o = o.replace(/<line [^>]*stroke-width="20"[^>]*\/>/g, '');
  o += B(170, 62, 'Healthy stem', { size: 27 }) + B(480, 62, 'Damping-off', { size: 27, fill: C.red }) + B(790, 62, 'Root hairs', { size: 27 });
  const notes = [['Firm and even\nfrom the soil up', C.leaf, 'check'], ['Thin, brown and\npinched at the soil.\nThe plant falls over.', C.red, 'cross'], ['Neat white fuzz just\nbehind the root tip.\nThis is not mold.', C.leaf, 'check']];
  notes.forEach(([t, c, k], i) => { const x = 170 + i * 310; o += D.panel(x - 142, 384, 284, 178) + (k === 'check' ? D.check(x, 418, 0.9) : D.cross(x, 418, 0.9)) + T(x, 474, t, { size: 24 }); });
  return D.scene({ title: 'Healthy stem, damping-off and root hairs', desc: 'Three close-ups. A firm stem, a stem pinched and brown at the soil line, and white root hairs behind a root tip.', topic: 'engineering' }, o);
})();

/* ---------- 68-19 ---------- */
scenes['68-19'] = (() => {
  const y0 = 408, px = 3.1; // base of the scale and pixels per mL
  const cyl = (cx, liquid, foamTop, col) => {
    const w = 84, top = y0 - 100 * px;
    let o = D.rect(cx - w / 2, top - 22, w, 100 * px + 22, C.glass, { r: 6, op: 0.6 }) + D.rect(cx - w / 2 + 3, y0 - 10 * px, w - 6, 10 * px, liquid);
    if (foamTop > 10) {
      const h = (foamTop - 10) * px, yt = y0 - foamTop * px;
      o += D.rect(cx - w / 2 + 3, yt, w - 6, h, '#FFFFFF', { r: 2 });
      const n = Math.round(h / 14); for (let j = 0; j < n; j++) for (let i = 0; i < 5; i++) o += D.circle(cx - 30 + i * 15 + (j % 2 ? 3 : -3), yt + 7 + j * 14, 6.4, '#FDFEFE', { stroke: '#AFC6CF', sw: 1.6 });
    }
    o += range(11).map((i) => D.line(cx + w / 2, y0 - i * 10 * px, cx + w / 2 - (i % 5 ? 12 : 22), y0 - i * 10 * px, C.ink, 2)).join('');
    return o + D.path(`M${cx - w / 2} ${top - 22} L${cx - w / 2} ${y0} L${cx + w / 2} ${y0} L${cx + w / 2} ${top - 22}`, 'none', { stroke: C.soft, sw: 4 }) + D.rect(cx - 60, y0, 120, 14, C.soft, { r: 5 });
  };
  const T4 = [['A', 'raw plant', '+ peroxide', 62, '#9CC27C', C.leaf], ['B', 'boiled plant', '+ peroxide', 14, '#A9A876', '#8A8648'], ['C', 'no plant', '+ peroxide', 11, '#D7ECF6', C.water], ['D', 'raw plant', '+ water', 13, '#9CC27C', C.leaf]];
  let o = D.rect(24, 24, 912, 552, C.paper, { r: 18 });
  o += [0, 20, 40, 60, 80, 100].map((v) => T(84, y0 - v * px + 7, v, { size: 21, anchor: 'end' }) + D.line(94, y0 - v * px, 900, y0 - v * px, '#E1E8E4', 1.5)).join('') + B(74, 62, 'mL', { size: 22 });
  T4.forEach(([l, a, b, v, liq, c], i) => { const cx = 200 + i * 206; o += cyl(cx, liq, v) + D.arrow(cx + 88, y0 - v * px, cx + 50, y0 - v * px, { w: 4, head: 12, color: C.pink }) + B(cx + 72, y0 - v * px - 12, v, { size: 26, fill: '#A81F50', anchor: 'middle' }) + D.badge(cx, 458, l, { fill: i ? C.soft : C.pink, r: 21 }) + B(cx, 510, a, { size: 24 }) + T(cx, 540, b, { size: 23 }); });
  o += D.exampleTag(834, 48);
  return D.scene({ title: 'Which tube foams?', desc: 'Raw seedlings with peroxide foam to 62 milliliters. Boiled seedlings, no plant, and water instead of peroxide stay between 11 and 14.', topic: 'chemistry' }, o);
})();

scenes['68-19-b'] = (() => {
  const O = (x, y, r = 19) => D.circle(x, y, r, '#E2513C', { stroke: '#A93220', sw: 2.5 }), H = (x, y, r = 12) => D.circle(x, y, r, '#FFFFFF', { stroke: C.soft, sw: 2.5 });
  const perox = (x, y) => H(-31 + x, y - 14) + O(x - 14, y) + O(x + 14, y) + H(x + 31, y + 14), water = (x, y) => H(x - 18, y + 13) + H(x + 18, y + 13) + O(x, y), oxy = (x, y) => O(x - 15, y) + O(x + 15, y);
  const enz = (x, y) => D.path(`M${x - 118} ${y + 26} C${x - 128} ${y - 58} ${x - 92} ${y - 74} ${x - 54} ${y - 62} C${x - 48} ${y - 12} ${x + 48} ${y - 12} ${x + 54} ${y - 62} C${x + 96} ${y - 76} ${x + 128} ${y - 50} ${x + 116} ${y + 30} C${x + 104} ${y + 92} ${x - 104} ${y + 92} ${x - 118} ${y + 26}Z`, C.purpleLight, { stroke: C.purple, sw: 5 });
  let o = D.panel(24, 24, 540, 552, 'Raw: the enzyme keeps its shape', { size: 27 }) + D.panel(584, 24, 352, 552, 'Boiled: it unfolds', { size: 27, head: C.red });
  // left side
  o += D.g(perox(0, 0), { x: 120, y: 142 }) + D.g(perox(0, 0), { x: 120, y: 200 }) + B(120, 254, 'peroxide', { size: 23 });
  o += enz(294, 372) + D.g(perox(0, 0), { x: 294, y: 306 }) + D.arrow(176, 172, 276, 276, { w: 5, curve: 26 });
  o += B(294, 412, 'catalase', { size: 25, fill: C.purple }) ;
  o += D.label(76, 494, 'active site', [250, 344], { anchor: 'start', size: 23 });
  o += D.arrow(318, 276, 418, 176, { w: 5, curve: 26 });
  o += D.g(water(0, 0), { x: 446, y: 128 }) + D.g(water(0, 0), { x: 510, y: 128 }) + D.g(oxy(0, 0), { x: 478, y: 196 }) + B(478, 250, 'water and', { size: 23 }) + B(478, 278, 'oxygen', { size: 23 });
  o += D.rect(44, 520, 500, 40, '#F1E6F7', { r: 10 }) + B(294, 548, '2 H₂O₂ → 2 H₂O + O₂', { size: 24 });
  // right side
  o += D.g(perox(0, 0), { x: 760, y: 146 }) + B(760, 206, 'nothing to fit into', { size: 23 }) + D.cross(836, 146, 0.8);
  o += D.path('M640 420 C610 330 690 300 690 370 C690 440 740 440 734 360 C728 280 800 270 790 350 C782 430 850 450 850 370 C850 310 906 330 888 400 C872 460 800 480 760 460', 'none', { stroke: C.purple, sw: 20 }) + D.path('M640 420 C610 330 690 300 690 370 C690 440 740 440 734 360 C728 280 800 270 790 350 C782 430 850 450 850 370 C850 310 906 330 888 400 C872 460 800 480 760 460', 'none', { stroke: C.purpleLight, sw: 11 });
  o += B(760, 524, 'denatured catalase', { size: 24, fill: C.purple }) + T(760, 556, 'same atoms, lost shape', { size: 22 });
  return D.scene({ title: 'Shape makes an enzyme work', desc: 'Peroxide fits the active site of working catalase and leaves as water and oxygen. Boiled catalase is unfolded and has no site to fit.', topic: 'chemistry' }, o);
})();

/* ---------- 68-20 ---------- */
scenes['68-20'] = (() => {
  const GL = '#B6F13C';
  const glow = (pts) => pts.map(([a, b, r = 7]) => D.circle(a, b, r + 5, GL, { op: 0.45 }) + D.circle(a, b, r, GL, { stroke: '#5E8F00', sw: 2 })).join('');
  const hand = (c = '#D9A07A') => D.rect(-30, -4, 58, 52, c, { r: 16 }) + [-22, -7, 8, 22].map((x, i) => D.rect(x - 6.5, [-40, -52, -50, -36][i], 13, 60, c, { r: 6.5 })).join('') + D.g(D.rect(-7, -38, 14, 44, c, { r: 7 }), { x: -28, y: 26, rot: -48 });
  const icons = [
    () => D.path('M-34 -40 L34 -40 L40 48 L-40 48Z', C.card, { stroke: C.cardDark, sw: 4 }) + D.path('M-34 -40 L-24 -50 L-12 -40 L0 -50 L12 -40 L24 -50 L34 -40', C.card, { stroke: C.cardDark, sw: 4 }) + [[-14, 4], [10, -8], [2, 22], [22, 18], [-20, 30]].map(([a, b]) => D.seed(a, b, 'radish', 0.6)).join(''),
    () => D.spray(-32, -46, { s: 0.6, mist: false }),
    () => hand(),
    () => D.scissors(18, 0, { s: 0.86, rot: 0 }),
    () => D.row(-40, 34, 80, 6, { h: 40, leaf: 16 }) + D.rect(-50, -22, 100, 68, C.glass, { r: 8, op: 0.45 }) + D.rect(-50, -22, 100, 68, 'none', { r: 8, stroke: C.soft, sw: 4 }) + D.rect(-56, -34, 112, 14, C.water, { r: 5 }),
  ];
  const dots = [[], [[-8, -28, 6], [8, -42, 7], [12, 6, 6]], [[-8, -26], [10, 14], [22, -14, 6], [-16, 22, 5]], [[42, -20], [-30, -4, 6], [36, 26, 5]], [[-26, 4], [6, -6], [28, 22, 6], [-6, 28, 5]]];
  const names = ['Seeds', 'Water bottle', 'Hands', 'Scissors', 'Box'], xs = [110, 295, 480, 665, 850];
  const link = (x, y, c) => D.rect(x - 25, y - 14, 50, 28, 'none', { r: 14, stroke: c, sw: 9 });
  const chain = (y, brk) => {
    let o = '';
    xs.slice(0, 4).forEach((x, i) => { const m = x + 92.5; if (brk && i === 1) o += D.g(link(0, 0, C.metal), { x: m - 14, y: y + 2, rot: -24 }) + D.path(`M${m + 8} ${y - 50} l-9 20 l13 -4 l-9 22`, 'none', { stroke: C.red, sw: 5 }); else o += link(m, y, brk && i > 1 ? C.leaf : C.soft); });
    xs.forEach((x, i) => { const clean = i === 0 || (brk && i >= 2); o += D.rect(x - 68, y - 68, 136, 136, clean ? '#E8F6DF' : C.paper, { r: 18, stroke: clean ? C.leaf : C.soft, sw: 4 }) + D.g(icons[i]() + (clean ? '' : glow(dots[i])), { x, y: y + 2 }) + (clean ? D.circle(x + 58, y - 58, 20, C.paper) + D.check(x + 58, y - 58, 0.7) : ''); });
    return o;
  };
  let o = B(42, 56, 'No controls: tracer spreads from the bottle handle', { size: 27, anchor: 'start' }) + chain(150, false);
  xs.forEach((x, i) => { o += B(x, 254, names[i], { size: 24 }); });
  o += D.line(42, 286, 918, 286, C.line, 3) + B(42, 330, 'Hands washed after the bottle: the chain breaks', { size: 27, anchor: 'start' });
  o += chain(424, true);
  xs.forEach((x, i) => { o += B(x, 528, names[i], { size: 24 }); });
  o += glow([[56, 562]]) + T(78, 570, '= glowing tracer', { size: 23, anchor: 'start' }) + D.check(438, 562, 0.6) + T(458, 570, '= stays clean in this example', { size: 23, anchor: 'start' });
  return D.scene({ title: 'Breaking the contamination chain', desc: 'Tracer starts on a water bottle handle and spreads to hands, scissors and box. With hands washed after touching the bottle, the scissors and box stay clean.', topic: 'food' }, o);
})();

/* ---------- 68-21 ---------- */
scenes['68-21'] = (() => {
  const side = (x, title, sub, vals, max, ticks, labels, win) => {
    let o = D.panel(x, 24, 446, 520) + B(x + 223, 62, title, { size: 30 }) + T(x + 223, 92, sub, { size: 22 });
    const ax = D.axes(x + 70, 112, 350, 254, { xr: [0, 2], yr: [0, max], yTicks: ticks, size: 20 });
    o += ax.svg + D.bars(ax, vals.map((v, i) => ({ x: i + 0.5, v, color: i ? C.sunDeep : C.leaf, label: labels[i] })), { w: 104, size: 27 });
    return { o: o + B(ax.X(0.5), 400, 'Microgreens*', { size: 23, fill: C.leafDark }) + B(ax.X(1.5), 400, 'Food X', { size: 23, fill: '#A85F00' }), ax };
  };
  const veg = (x, y, s) => D.g(D.path('M-60 10 C-60 -40 60 -40 60 10 C52 40 -52 40 -60 10Z', C.sun, { stroke: C.sunDeep, sw: 4 }) + D.path('M-26 -24 Q-34 6 -26 30 M0 -28 L0 32 M26 -24 Q34 6 26 30', 'none', { stroke: C.sunDeep, sw: 3 }) + D.rect(-6, -42, 12, 16, C.leafDark, { r: 3 }), { x, y, s });
  const a = side(24, 'Per 100 grams', 'vitamin C (mg)', [147, 60], 170, [0, 50, 100, 150], ['147', '60']), b = side(490, 'Per serving', 'vitamin C (mg)', [14.7, 54], 170, [0, 50, 100, 150], ['about 15', '54']);
  let o = a.o + b.o;
  const pile = (x, y, w, n, h) => D.row(x - w / 2, y, w, n, { h, leaf: 15, jitter: 0.4 });
  o += pile(181 - 0, 478, 124, 12, 44) + pile(181, 478, 96, 9, 26) + D.rect(112, 478, 140, 10, C.metal, { r: 5 }) + T(182, 516, '100 g', { size: 24, weight: 700 });
  o += veg(356, 448, 0.86) + D.rect(286, 478, 140, 10, C.metal, { r: 5 }) + T(356, 516, '100 g', { size: 24, weight: 700 });
  o += pile(647, 478, 34, 3, 30) + D.rect(578, 478, 140, 10, C.metal, { r: 5 }) + T(648, 516, '10 g', { size: 24, weight: 700 });
  o += veg(822, 450, 0.82) + D.rect(752, 478, 140, 10, C.metal, { r: 5 }) + T(822, 516, '90 g', { size: 24, weight: 700 });
  o += D.exampleTag(834, 134);
  return D.scene({ title: 'Vitamin C per 100 grams and per serving', desc: 'Per 100 grams microgreens have 147 milligrams and Food X has 60. Per serving microgreens have about 15 and Food X has 54.', topic: 'food' }, o, T(480, 576, '* the highest of 25 kinds measured in 2012. Food X is invented.', { size: 21 }));
})();

/* ---------- 68-22 ---------- */
const truck = (x, y, s = 1) => D.g(D.rect(-70, -52, 92, 60, C.paper, { r: 6, stroke: C.ink, sw: 4 }) + D.sprout(-24, 2, { h: 30, leaf: 15 }) + D.path('M26 -34 L52 -34 L72 -10 L72 8 L26 8Z', C.pink, { stroke: C.ink, sw: 4 }) + D.path('M36 -26 L48 -26 L60 -10 L36 -10Z', C.glass) + [-46, 48].map((a) => D.circle(a, 12, 14, C.ink) + D.circle(a, 12, 5, C.metal)).join(''), { x, y, s });
scenes['68-22'] = (() => {
  const x0 = 34, w = 892, tw = w * 0.06, y = 90, h = 92;
  let o = B(x0, 62, 'All the greenhouse gas from food', { size: 29, anchor: 'start' });
  o += D.rect(x0, y, w - tw, h, C.leafDark) + D.rect(x0 + w - tw, y, tw, h, C.pink) + range(19).map((i) => D.line(x0 + (w * (i + 1)) / 20, y + h - 14, x0 + (w * (i + 1)) / 20, y + h, '#fff', 2, { op: 0.6 })).join('');
  o += B(x0 + (w - tw) / 2, y + 42, '94%: everything else', { size: 30, fill: '#fff' }) + T(x0 + (w - tw) / 2, y + 73, 'land, farming, processing, packaging, shops', { size: 22, fill: '#fff' });
  o += B(x0 + w - tw / 2, y + 55, '6%', { size: 25, fill: '#fff' });
  o += truck(816, 254, 0.8) + B(742, 264, 'transport', { size: 27, anchor: 'end', fill: '#A81F50' }) + D.arrow(880, 236, 899, 190, { color: C.pink, w: 6, curve: -10, head: 18 });
  const q = (x, t, icon, ch) => D.panel(x, 306, 286, 270, t, { size: 25 }) + icon + T(x + 143, 520, ch, { size: 23 });
  // 1 grown: field sprouts and lamp tray
  o += q(34, 'How was it grown?', D.sun(84, 392, 17, { rays: 10 }) + D.rect(54, 466, 112, 14, C.coir, { r: 4 }) + D.row(58, 468, 104, 4, { h: 34, leaf: 15 }) + D.lamp(246, 402, { w: 104, beam: 62, spread: 4, cord: false }) + D.row(198, 464, 96, 5, { h: 32, leaf: 14 }) + D.tray(188, 460, 116, { h: 26 }), 'field, greenhouse,\nlamps, window');
  const boat = D.path('M-62 0 L62 0 L46 30 L-48 30Z', C.ink) + [-36, -12, 12].map((a, i) => D.rect(a, -22, 22, 20, [C.leaf, C.sunDeep, C.water][i])).join('') + D.rect(38, -34, 16, 34, C.paper, { stroke: C.ink, sw: 3 }) + D.path('M-78 34 q13 -9 26 0 t26 0 t26 0 t26 0 t26 0 t26 0', 'none', { stroke: C.water, sw: 5 });
  const plane = D.path('M-50 0 C-50 -10 34 -12 52 0 C34 12 -50 10 -50 0Z M6 0 L-18 -34 L-8 -34 L24 0 L-8 34 L-18 34Z M-42 0 L-56 -16 L-48 -16 L-30 0Z', C.soft);
  o += q(337, 'How did it travel?', D.g(boat, { x: 436, y: 432, s: 0.92 }) + D.g(plane, { x: 562, y: 396, s: 0.72, rot: -14 }) + truck(566, 462, 0.62), 'boat, truck,\nrarely by plane');
  o += q(640, 'Was it eaten?', D.ellipse(716, 452, 62, 22, C.paper, { stroke: C.soft, sw: 4 }) + D.ellipse(716, 450, 40, 12, '#E8EFEA') + D.row(690, 454, 52, 5, { h: 32, leaf: 14 }) + D.check(716, 392, 0.8) + D.row(826, 420, 60, 3, { h: 28, leaf: 13, wilt: true }) + D.path('M818 414 L894 414 L886 480 L826 480Z', C.metal, { stroke: C.soft, sw: 4 }) + D.line(842, 426, 845, 468, C.soft, 3) + D.line(856, 426, 856, 468, C.soft, 3) + D.line(870, 426, 867, 468, C.soft, 3), 'waste loses all that\nwent into growing it');
  return D.scene({ title: 'Transport is a small slice of food emissions', desc: 'A bar shows transport as 6 percent of food emissions. Three questions follow: how was it grown, how did it travel, was it eaten.', topic: 'earth' }, o);
})();

scenes['68-22-b'] = (() => {
  const cards = [['Harvest', 'kg from each m² a year', 3.9, 41, '3.9', '41', 'about 10 times more'], ['Water', 'liters per kg', 250, 20, '250', '20', 'about 1/12 as much'], ['Energy', 'kilojoules per kg', 1100, 90000, '1,100', '90,000', 'about 82 times more']];
  let o = B(480, 56, 'Lettuce: open field or heated greenhouse?', { size: 29 }).replace('heated', 'hydroponic');
  cards.forEach(([t, u, a, b, la, lb, n], i) => {
    const x = 24 + i * 308, m = Math.max(a, b), H = 226, y0 = 432;
    o += D.panel(x, 84, 296, 440) + B(x + 148, 124, t, { size: 28 }) + T(x + 148, 154, u, { size: 21 });
    [[a, la, C.coirLight, 92], [b, lb, C.water, 204]].forEach(([v, l, c, dx]) => { const h = Math.max(3, (v / m) * H); o += D.rect(x + dx - 42, y0 - h, 84, h, c, { r: 4 }) + B(x + dx, y0 - h - 11, l, { size: 25 }); });
    o += D.line(x + 28, y0, x + 268, y0, C.ink, 3) + T(x + 92, y0 + 28, 'field', { size: 22 }) + T(x + 204, y0 + 28, 'greenhouse', { size: 22 }) + B(x + 148, y0 + 70, n, { size: 23, fill: i === 2 ? C.red : C.leafDark });
  });
  o += T(480, 562, 'One modeled study in Yuma, Arizona (2015)', { size: 22 });
  return D.scene({ title: 'Trade-offs for one kilogram of lettuce', desc: 'Greenhouse lettuce gave more harvest per area and used less water, but far more energy than field lettuce.', topic: 'earth' }, o);
})();

export default scenes;
