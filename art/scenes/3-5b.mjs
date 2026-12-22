import * as D from '../draw.mjs';
const { C } = D;
const scenes = {};
const P = (d, fill, o) => D.path(d, fill, o);

/* ---------- local helpers ---------- */
// radish flower: four petals in a cross
const flower = (x, y, s = 1, c = '#F9D3E1', edge = '#D98AA9') => D.g([45, 135, 225, 315].map((a) => D.g(P('M0 0 C6 -14 26 -18 34 -4 C36 4 30 12 20 11 C12 10 5 6 0 0Z', c, { stroke: edge, sw: 1.5 }), { rot: a })).join('') + D.circle(0, 0, 6, C.sun), { x, y, s });
const peaFlower = (x, y, s = 1) => D.g(P('M0 2 C-30 -4 -30 -34 0 -28 C30 -34 30 -4 0 2Z', '#FFFFFF', { stroke: '#B9A9C9', sw: 2 }) + P('M0 4 C-13 -2 -12 -16 0 -15 C12 -16 13 -2 0 4Z', '#E9D8F2', { stroke: '#B9A9C9', sw: 1.5 }) + P('M-10 6 Q0 -2 10 6 L0 14Z', C.leaf), { x, y, s });
const pod = (x, y, s = 1, rot = 0) => D.g(P('M-34 0 C-28 -14 -10 -12 -4 -9 C4 -15 16 -11 22 -5 L50 0 L22 6 C14 13 2 13 -4 9 C-12 13 -28 13 -34 0Z', C.leafLight, { stroke: C.leafDark, sw: 2 }) + D.line(-48, 0, -34, 0, C.leafDark, 4), { x, y, s, rot });
const peaPod = (x, y, s = 1, rot = 0) => D.g(P('M-52 0 C-34 -20 34 -20 54 0 C34 18 -34 18 -52 0Z', C.leafLight, { stroke: C.leafDark, sw: 2.5 }) + [-28, -9, 10, 29].map((d) => D.circle(d, 0, 9, '#A9CF5A', { stroke: C.leafDark, sw: 1.5 })).join(''), { x, y, s, rot });
const pile = (x, y, w, h, c = C.coir, dots = '#6B4324', n = 26) => P(`M${x} ${y} C${x + w * 0.12} ${y - h * 0.75} ${x + w * 0.3} ${y - h} ${x + w * 0.5} ${y - h} C${x + w * 0.7} ${y - h} ${x + w * 0.88} ${y - h * 0.75} ${x + w} ${y}Z`, c) + Array.from({ length: n }, (_, i) => { const t = 0.12 + 0.76 * (((i * 37) % n) / n), top = h * (1 - Math.pow(Math.abs(t - 0.5) * 2, 2.2)) * 0.86; const px = x + w * t, py = y - 5 - top * (((i * 17) % 23) / 23); return D.line(px, py, px + 7 * Math.cos(i), py + 4 * Math.sin(i * 2), dots, 2.5); }).join('');

/* ---------- 35-13 growth curves ---------- */
const curve = [0, 0, 0.6, 1.8, 3.6, 5.2, 6.2, 6.8, 7.1, 7.3, 7.4];
scenes['35-13'] = (() => {
  const x = 118, y = 32, w = 812, h = 470;
  const ax = D.axes(x, y, w, h, { xr: [-0.5, 10.5], yr: [0, 9.4], xTicks: [...Array(11).keys()], yTicks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], xLabel: 'Days since planting', yLabel: 'Mean height (cm)' });
  const zone = (a, b, c) => D.rect(ax.X(a), y, ax.X(b) - ax.X(a), h, c, { op: 0.55 });
  let o = ax.svg + zone(-0.5, 2, '#E7EDF6') + zone(2, 6, '#FFE9A8') + zone(6, 10.5, '#E7EDF6');
  for (let v = 1; v < 10; v++) o += D.line(x, ax.Y(v), x + w, ax.Y(v), '#CBD7D1', 1.2);
  o += D.line(x, y, x, y + h, C.ink, 3) + D.line(x, y + h, x + w, y + h, C.ink, 3);
  curve.forEach((v, d) => {
    const px = v * h / 9.4;
    if (d < 1) o += D.seed(ax.X(d) + 24, y + h - 11, 'radish', 0.9);
    else if (d === 1) o += D.g(P('M4 2 Q16 12 21 2', 'none', { stroke: C.rootLine, sw: 6 }) + P('M4 2 Q16 12 21 2', 'none', { stroke: '#fff', sw: 3 }), { x: ax.X(d) + 24, y: y + h - 14 }) + D.seed(ax.X(d) + 24, y + h - 12, 'radish', 0.9);
    else o += D.sprout(ax.X(d), y + h, { h: px, stage: d === 2 ? 2 : 3, pale: d === 3, leaf: [0, 0, 10, 22, 28, 32, 34, 35, 35, 35, 35][d], species: 'radish' });
  });
  o += D.series(ax, curve.map((v, d) => [d, v]), { color: C.ink, w: 5, dots: 8 });
  o += D.pill(ax.X(0.75), y + 34, 'slow', { fill: '#4A6FA5' }) + D.pill(ax.X(4), y + 34, 'fast', { fill: C.sunDeep, color: C.ink }) + D.pill(ax.X(7.6), y + 34, 'slow again', { fill: '#4A6FA5' });
  o += D.exampleTag(860, 562);
  return D.scene({ title: 'Sprout growth curve', desc: 'Line graph of mean height over ten days. The line is nearly flat, then steep, then nearly flat again. A sprout stands under each point.', topic: 'data' }, o);
})();
scenes['35-13-b'] = (() => {
  const px = 30, hs = [5, 6, 4, 7, 6], cs = ['#F08C3A', '#2F8FCE', '#D6336C', '#6B3FA0', '#3F9B3A'];
  let o = D.badge(56, 58, 1) + D.text(90, 66, 'Cut a strip as tall as each sprout', { size: 25, weight: 700, anchor: 'start' });
  const yb = 322; o += D.rect(60, yb, 840, 16, C.coir, { r: 6 });
  hs.forEach((v, i) => { const x = 120 + i * 160; o += D.sprout(x, yb + 3, { h: v * px, leaf: 34 }) + D.rect(x + 54, yb - v * px, 30, v * px, cs[i]) + D.text(x + 69, yb - v * px - 10, v + ' cm', { size: 21, weight: 700 }); });
  o += D.badge(56, 372, 2) + D.text(90, 380, 'Tape the strips end to end: 28 cm', { size: 25, weight: 700, anchor: 'start' });
  let x = 60; hs.forEach((v, i) => { o += D.rect(x, 402, v * px, 40, cs[i], { stroke: '#fff', sw: 2 }) + D.text(x + v * px / 2, 430, v, { size: 23, weight: 700, fill: '#fff' }); x += v * px; });
  o += D.badge(56, 484, 3) + D.text(90, 492, 'Share into 5 equal parts: 28 ÷ 5 = 5.6 cm', { size: 25, weight: 700, anchor: 'start' });
  for (let i = 0; i < 5; i++) o += D.rect(60 + i * 5.6 * px, 514, 5.6 * px, 40, '#FFFFFF', { stroke: C.ink, sw: 3 }) + D.text(60 + (i + 0.5) * 5.6 * px, 542, '5.6', { size: 23, weight: 700 });
  o += D.exampleTag(840, 58);
  return D.scene({ title: 'Finding a mean with paper strips', desc: 'Five strips of 5, 6, 4, 7 and 6 centimeters are joined into one 28 centimeter strip, then shared into five parts of 5.6 centimeters.', topic: 'data' }, o);
})();

/* ---------- 35-14 typical sprout ---------- */
scenes['35-14'] = (() => {
  let o = D.panel(24, 24, 270, 552, 'Measure');
  const yb = 520, u = 50; o += D.ruler(64, yb, 8, { px: u, w: 52, unit: '' }) + D.text(90, 552, 'cm', { size: 20, weight: 700 });
  o += D.sprout(200, yb, { h: 6.6 * u, leaf: 54 }) + D.line(116, yb - 6.6 * u, 194, yb - 6.6 * u, C.pink, 4, { dash: '9 8' }) + D.line(120, yb, 262, yb, C.soft, 4);
  o += D.text(212, 124, '6½ cm', { size: 25, weight: 700, fill: C.pink });
  o += D.panel(312, 24, 624, 552, 'Then plot: one X for each of 20 sprouts');
  const data = { 3: 1, 5: 1, 5.5: 2, 6: 4, 6.5: 6, 7: 3, 7.5: 2, 8: 1 }, X = (v) => 350 + (v - 2.5) * 95, y0 = 480;
  o += D.rect(X(6.5) - 23, y0 - 262, 46, 262, '#FFE9A8', { r: 8 });
  o += D.line(336, y0, 912, y0, C.ink, 4);
  for (let v = 2.5; v <= 8.01; v += 0.5) o += D.line(X(v), y0 - 7, X(v), y0 + 7, C.ink, 3) + D.text(X(v), y0 + 36, Math.floor(v) + (v % 1 ? '½' : ''), { size: 21, weight: v % 1 ? 400 : 700 });
  for (const [v, n] of Object.entries(data)) for (let i = 0; i < n; i++) o += D.cross(X(+v), y0 - 28 - i * 42, 1, +v === 3 ? '#4A6FA5' : C.pink);
  o += D.text(624, y0 + 74, 'Height to the nearest ½ cm', { size: 23, weight: 700 });
  o += D.text(X(6.5), 122, 'middle and', { size: 23, weight: 700 }) + D.text(X(6.5), 150, 'most common', { size: 23, weight: 700 }) + D.arrow(X(6.5), 162, X(6.5), 210, { w: 5 });
  o += D.text(X(3) + 6, 346, 'outlier', { size: 23, weight: 700, fill: '#4A6FA5' }) + D.arrow(X(3), 360, X(3), 424, { w: 5, color: '#4A6FA5' });
  o += D.exampleTag(398, 104);
  return D.scene({ title: 'Measure sprouts and make a line plot', desc: 'A sprout beside a ruler measures six and a half centimeters. A line plot of twenty heights piles up at six and a half, with one outlier at three.', topic: 'data' }, o);
})();

/* ---------- 35-15 life cycle ---------- */
const bulbPlant = (x, y, s = 1) => D.g(D.trueLeaf(-4, 0, 78, -128) + D.trueLeaf(4, 0, 78, -52) + D.trueLeaf(0, 0, 90, -90, C.leafDark) + P('M-26 18 C-28 -4 28 -4 26 18 C26 40 8 46 0 74 C-8 46 -26 40 -26 18Z', C.pink) + P('M-14 10 Q-10 2 0 2', 'none', { stroke: C.pinkLight, sw: 4 }), { x, y, s });
const flowering = (x, y, s = 1) => D.g(D.line(0, 60, 0, -40, C.leaf, 6) + P('M0 10 Q-22 -4 -30 -26 M0 -6 Q20 -16 30 -34', 'none', { stroke: C.leaf, sw: 5 }) + D.trueLeaf(0, 44, 46, 200) + D.trueLeaf(0, 40, 46, -20) + flower(0, -46, 0.85) + flower(-32, -28, 0.75) + flower(32, -34, 0.75), { x, y, s });
const podding = (x, y, s = 1) => D.g(D.line(0, 62, 0, -56, C.leaf, 6) + pod(38, -34, 0.72, -28) + pod(-38, -10, 0.72, 208) + pod(38, 20, 0.72, -28), { x, y, s });
scenes['35-15'] = (() => {
  const cx = 480, cy = 290, rx = 350, ry = 194, r = 78, st = ['Seed', 'Sprouting seed', 'Microgreen', 'Leafy plant', 'Flowers', 'Seed pods'];
  const pos = st.map((_, i) => { const a = (-90 + i * 60) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a) * (i % 3 ? 1.04 : 1)]; });
  let o = '';
  const art = [
    (x, y) => D.seed(x - 20, y - 14, 'radish', 1.5) + D.seed(x + 24, y - 22, 'radish', 1.5, 50) + D.seed(x + 4, y + 18, 'radish', 1.5, 110),
    (x, y) => D.root(x + 6, y - 18, 58, { w: 7 }) + D.seed(x, y - 24, 'radish', 1.9),
    (x, y) => D.sprout(x, y + 34, { h: 66, leaf: 40, roots: 18 }),
    (x, y) => bulbPlant(x, y + 4, 0.72),
    (x, y) => flowering(x, y - 2, 0.92),
    (x, y) => podding(x, y - 6, 0.88),
  ];
  // arrows between neighbours, trimmed to the circle edges
  pos.forEach(([x, y], i) => { const [a, b] = pos[(i + 1) % 6], L = Math.hypot(a - x, b - y), vert = Math.abs(a - x) < 5; if (!vert) o += D.arrow(x + (a - x) / L * (r + 16), y + (b - y) / L * (r + 16), a - (a - x) / L * (r + 14), b - (b - y) / L * (r + 14), { w: 8, head: 24, curve: 14, color: i === 5 ? C.leafDark : C.leafDark }); });
  o += D.arrow(pos[1][0] + 88, pos[1][1] + 40, pos[2][0] + 88, pos[2][1] - 40, { w: 8, head: 24, curve: 26, color: C.leafDark }) + D.arrow(pos[4][0] - 88, pos[4][1] - 40, pos[5][0] - 88, pos[5][1] + 40, { w: 8, head: 24, curve: 26, color: C.leafDark });
  pos.forEach(([x, y], i) => { o += D.circle(x, y, r, i === 2 ? '#FFF1C7' : C.paper, { stroke: i === 2 ? C.pink : C.leafDark, sw: i === 2 ? 7 : 4 }) + art[i](x, y) + D.pill(x, y + r - 4, st[i], { size: 21, fill: i === 2 ? C.pink : C.ink, pad: 13 }); });
  o += D.text(456, 276, 'Growers cut here.', { size: 27, weight: 700, fill: C.pink }) + D.text(456, 311, 'The plant is still a baby,', { size: 23 }) + D.text(456, 341, 'so it never makes seeds.', { size: 23 }) + D.scissors(652, 372, { s: 0.6, rot: 184 });
  return D.scene({ title: 'Life cycle of a radish', desc: 'Six stages in a ring: seed, sprouting seed, microgreen, leafy plant, flowers and seed pods. Scissors mark the microgreen stage.', topic: 'structure' }, o);
})();
const egg = (x, y) => D.g(D.trueLeaf(-62, 26, 120, -8, C.leaf) + D.ellipse(0, 0, 9, 13, '#FFF6D0', { stroke: '#C9B46A', sw: 2 }) + P('M-3 -11 L-3 11 M3 -11 L3 11', 'none', { stroke: '#D9C67C', sw: 1.5 }), { x, y });
const caterpillar = (x, y) => D.g(D.trueLeaf(-66, 30, 130, -6, C.leaf) + [0, 1, 2, 3, 4].map((i) => D.circle(-36 + i * 17, 6 - (i % 2) * 7, 14, i % 2 ? '#9BCB55' : '#7DB53F')).join('') + D.circle(50, -4, 15, '#5E8F2D') + D.circle(55, -8, 3, C.ink) + P('M46 -18 L42 -30 M56 -17 L60 -29', 'none', { stroke: C.ink, sw: 2.5 }), { x, y });
const chrysalis = (x, y) => D.g(D.line(-56, -44, 56, -48, C.cardDark, 8) + D.line(0, -46, 0, -36, C.soft, 3) + P('M0 -38 C22 -32 24 6 0 44 C-24 6 -22 -32 0 -38Z', '#A9C77C', { stroke: C.leafDark, sw: 2.5 }) + P('M-15 -12 Q0 -4 15 -12 M-14 4 Q0 12 14 4 M-8 20 Q0 26 8 20', 'none', { stroke: C.leafDark, sw: 2 }), { x, y });
const butterfly = (x, y, s = 1) => D.g([1, -1].map((k) => `<g transform="scale(${k} 1)">` + P('M4 -6 C18 -52 62 -50 60 -22 C58 0 26 6 4 2Z', '#FFFFFF', { stroke: C.soft, sw: 2.5 }) + P('M4 4 C26 4 48 14 42 32 C34 50 10 34 4 12Z', '#FBF6E4', { stroke: C.soft, sw: 2.5 }) + D.circle(40, -24, 5, C.ink) + P('M48 -40 Q62 -38 60 -24 Q54 -32 48 -40Z', C.ink) + '</g>').join('') + D.ellipse(0, 4, 5, 26, C.ink) + P('M-2 -20 Q-8 -36 -16 -40 M2 -20 Q8 -36 16 -40', 'none', { stroke: C.ink, sw: 2.5 }), { x, y, s });
scenes['35-15-b'] = (() => {
  const xs = [250, 440, 630, 825], ys = [160, 328, 496]; let o = '';
  ['Start', 'Young', 'Growing', 'Adult'].forEach((t, i) => o += D.text(xs[i], 56, t, { size: 26, weight: 700 }));
  ys.forEach((y, k) => { o += D.rect(24, y - 78, 912, 156, C.paper, { r: 18 }) + D.text(44, y + 9, ['Radish', 'Pea', 'Butterfly'][k], { size: 26, weight: 700, anchor: 'start', fill: [C.pink, C.leafDark, '#4A6FA5'][k] }); for (let i = 0; i < 3; i++) { const m = (xs[i] + xs[i + 1]) / 2 - (i === 2 ? 16 : 0); o += D.arrow(m - 17, y, m + 17, y, { w: 5, head: 16, color: C.soft }); } });
  o += D.seed(xs[0], ys[0], 'radish', 1.7) + D.sprout(xs[1], ys[0] + 50, { h: 84, leaf: 40 }) + bulbPlant(xs[2], ys[0] + 10, 0.76) + flowering(xs[3] - 28, ys[0] + 6, 0.92) + pod(xs[3] + 62, ys[0] + 8, 0.8, -8);
  o += D.seed(xs[0], ys[1], 'pea', 1.3) + D.sprout(xs[1], ys[1] + 58, { species: 'pea', h: 86 }) + D.line(xs[2] + 24, ys[1] + 66, xs[2] + 24, ys[1] - 66, C.cardDark, 6) + D.sprout(xs[2] - 2, ys[1] + 66, { species: 'pea', h: 112, lean: 14, leaf: 0.95 });
  o += D.line(xs[3] - 40, ys[1] + 66, xs[3] - 40, ys[1] - 34, C.leaf, 6) + D.g(D.ellipse(22, 0, 22, 10, C.leaf, { rot: -20 }), { x: xs[3] - 40, y: ys[1] + 40 }) + D.g(D.ellipse(-22, 0, 22, 10, C.leaf, { rot: 20 }), { x: xs[3] - 40, y: ys[1] + 24 }) + peaFlower(xs[3] - 40, ys[1] - 32, 1.15) + peaPod(xs[3] + 48, ys[1], 0.8, -10);
  o += egg(xs[0], ys[2]) + caterpillar(xs[1], ys[2]) + chrysalis(xs[2], ys[2]) + butterfly(xs[3], ys[2] + 2, 1.1);
  return D.scene({ title: 'Three life cycles compared', desc: 'Radish and pea go from seed to seedling to leafy plant to flowers and pods. A butterfly goes from egg to caterpillar to chrysalis to adult.', topic: 'structure' }, o);
})();

/* ---------- 35-16 where does the stuff come from ---------- */
const dryShoots = (x, y) => Array.from({ length: 15 }, (_, i) => { const lv = i < 7 ? 0 : i < 12 ? 1 : 2, k = [i, i - 7, i - 12][lv], n = [7, 5, 3][lv], right = (i * 3) % 2; return D.g(D.sprout(0, 0, { h: 40, leaf: 15, brown: true }), { x: x + (k - (n - 1) / 2) * 15 + (right ? -20 : 20), y: y - 4 - lv * 13 - (k % 2) * 4, rot: (right ? 1 : -1) * (74 + ((i * 11) % 22)) }); }).join('');
const smallBunch = (x, y, n = 9, h = 84, leaf = 26) => Array.from({ length: n }, (_, i) => D.g(D.sprout(0, 0, { h: h * (0.86 + ((i * 5) % 4) * 0.05), leaf }), { x: x + (i - (n - 1) / 2) * 6, y, rot: (i - (n - 1) / 2) * (56 / n) })).join('') + D.rect(x - n * 3.4 - 6, y - 24, n * 6.8 + 12, 11, C.water, { r: 5 });
scenes['35-16'] = (() => {
  let o = '';
  const side = (x, title, total) => D.panel(x, 24, 392, 386, title, { size: 26 }) + D.rect(x + 20, 346, 352, 48, '#E4EEE0', { r: 10 }) + D.text(x + 196, 379, total, { size: 26, weight: 700 });
  o += side(24, 'Day 1, all dry', '100 + 20 = 120 g') + side(544, 'Day 12, all dry again', '108 + 10 = 118 g');
  const seeds = (x, y) => { let s = ''; [[7, 0], [6, 1], [5, 2], [3, 3]].forEach(([n, k]) => { for (let i = 0; i < n; i++) s += D.seed(x + (i - (n - 1) / 2) * 17, y - 8 - k * 13, 'radish', 0.62, i * 40); }); return s; };
  const sc = (x, r) => D.scale(x, 236, r, { w: 160 });
  o += pile(48, 237, 150, 92) + sc(43, '100 g') + seeds(312, 237) + sc(232, '20 g');
  o += D.text(123, 118, 'coir', { size: 23, weight: 700 }) + D.text(312, 118, 'seeds', { size: 23, weight: 700 });
  o += pile(568, 237, 150, 98) + [0, 1, 2, 3, 4, 5].map((i) => P(`M${590 + i * 19} ${196 - (i % 3) * 14} q10 10 4 24 t8 20`, 'none', { stroke: C.root, sw: 3.5 })).join('') + sc(563, '108 g') + dryShoots(832, 228) + sc(752, '10 g');
  o += D.text(643, 118, 'coir + roots', { size: 23, weight: 700 }) + D.text(832, 118, 'dry shoots', { size: 23, weight: 700 });
  o += D.arrow(428, 214, 532, 214, { w: 9, head: 26, color: C.leafDark }) + D.text(480, 178, 'grow', { size: 23, weight: 700, fill: C.leafDark }) + D.text(480, 258, 'then dry', { size: 23, weight: 700, fill: C.leafDark });
  o += D.panel(24, 428, 912, 148) + smallBunch(112, 562) + D.text(204, 496, '150 g fresh shoots', { size: 25, weight: 700, anchor: 'start' }) + D.text(204, 530, 'on harvest day', { size: 22, anchor: 'start' });
  o += D.text(456, 512, '=', { size: 44, weight: 700 }) + D.text(496, 508, '10 g dry', { size: 25, weight: 700, anchor: 'start' }) + D.text(622, 508, '+', { size: 34, weight: 700 }) + [0, 1, 2, 3, 4, 5, 6].map((i) => D.drop(664 + (i % 4) * 34 + (i > 3 ? 17 : 0), i > 3 ? 530 : 484, 0.85)).join('') + D.text(812, 508, '140 g', { size: 25, weight: 700, anchor: 'start', fill: '#1F6FA8' }) + D.text(812, 536, 'water', { size: 23, weight: 700, anchor: 'start', fill: '#1F6FA8' });
  o += D.exampleTag(852, 453);
  return D.scene({ title: 'A dry mass ledger for a tray of radish', desc: 'Dry coir and seeds start at 120 grams. After growing and drying, coir with roots and dry shoots total 118 grams. The fresh shoots weighed 150 grams, of which 140 grams was water.', topic: 'earth' }, o);
})();
scenes['35-16-b'] = (() => {
  const tub = (x, y, w, h) => P(`M${x} ${y} L${x + w} ${y} L${x + w - 14} ${y + h} L${x + 14} ${y + h}Z`, C.card, { stroke: C.cardDark, sw: 4 }) + P(`M${x + 8} ${y - 2} Q${x + w / 2} ${y - 16} ${x + w - 8} ${y - 2} L${x + w - 8} ${y + 8} L${x + 8} ${y + 8}Z`, C.soil) + D.rect(x + 3, y + h * 0.3, w - 6, 9, C.metal) + D.rect(x + 9, y + h * 0.75, w - 18, 9, C.metal);
  const strand = (x, y, len, dir) => P(`M${x} ${y} q${dir * 18} ${len * 0.3} ${dir * 12} ${len}`, 'none', { stroke: '#6FA34A', sw: 3 }) + Array.from({ length: Math.floor(len / 16) }, (_, i) => { const t = (i + 1) / (len / 16 + 1); return D.ellipse(x + dir * (18 * 2 * t * (1 - t) + 12 * t) + (i % 2 ? 9 : -9), y + len * t, 12, 4.5, i % 3 ? C.leaf : C.leafLight, { rot: i % 2 ? 55 : 125 }); }).join('');
  let o = D.text(128, 232, 'Start', { size: 26, weight: 700 }) + D.line(128, 430, 128, 270, C.cardDark, 8) + strand(128, 272, 70, -1) + strand(128, 266, 78, 1) + strand(128, 300, 60, -1) + strand(128, 296, 60, 1) + tub(58, 430, 140, 110);
  o += D.arrow(222, 400, 312, 400, { w: 9, head: 26, color: C.leafDark }) + D.text(266, 374, '5 years', { size: 23, weight: 700, fill: C.leafDark });
  const X = 520;
  o += P(`M${X - 20} 436 C${X - 10} 340 ${X - 16} 260 ${X - 12} 170 L${X + 12} 170 C${X + 16} 260 ${X + 10} 340 ${X + 22} 436Z`, C.cardDark) + P(`M${X} 250 Q${X - 50} 180 ${X - 110} 150 M${X} 230 Q${X + 50} 170 ${X + 110} 146 M${X} 180 Q${X - 20} 120 ${X - 50} 90 M${X} 180 Q${X + 20} 120 ${X + 50} 88`, 'none', { stroke: C.cardDark, sw: 11 });
  [[-112, 148, 170], [-84, 132, 200], [-52, 92, 210], [-24, 96, 150], [4, 100, 130], [28, 96, 150], [54, 88, 214], [86, 130, 200], [114, 146, 170], [-134, 160, 130], [136, 158, 130]].forEach(([dx, y, L], i) => o += strand(X + dx, y, L, dx < 0 ? -1 : 1));
  o += tub(X - 104, 436, 208, 116);
  o += D.arrow(280, 104, 372, 150, { w: 10, head: 28, color: '#5F7F8C' }) + D.text(178, 86, 'carbon dioxide', { size: 25, weight: 700 }) + D.text(178, 116, 'from the air', { size: 23 });
  o += D.drop(322, 468, 1.1) + D.arrow(346, 470, 408, 470, { w: 10, head: 28, color: C.water }) + D.text(320, 520, 'water', { size: 25, weight: 700, fill: '#1F6FA8' });
  o += D.panel(708, 96, 228, 150) + D.text(822, 144, 'Tree gained', { size: 24, weight: 700 }) + D.text(822, 192, '164 pounds', { size: 34, weight: 700, fill: C.leafDark }) + D.text(822, 226, '(74 kg)', { size: 22 });
  o += D.panel(708, 400, 228, 150) + D.text(822, 448, 'Soil lost about', { size: 24, weight: 700 }) + D.text(822, 496, '2 ounces', { size: 34, weight: 700, fill: C.soil }) + D.text(822, 530, '(57 g)', { size: 22 }) + D.line(708, 474, 632, 474, C.ink, 3) + D.circle(630, 474, 6, C.ink);
  return D.scene({ title: 'Van Helmont and the willow', desc: 'A small willow in a tub grows for five years. The tree gains 164 pounds and the soil loses about two ounces. Arrows show carbon dioxide entering from the air and water entering from below.', topic: 'earth' }, o);
})();

/* ---------- 35-17 indicator ---------- */
scenes['35-17'] = (() => {
  const juice = '#5D4AA8'; let o = D.panel(24, 24, 912, 212);
  o += Array.from({ length: 9 }, (_, i) => D.g(D.sprout(0, 0, { species: 'cabbage', h: 106 + ((i * 5) % 4) * 6, leaf: 28 }), { x: 118 + (i - 4) * 6, y: 216, rot: (i - 4) * 4.6 })).join('') + D.rect(88, 188, 60, 11, C.water, { r: 5 });
  o += D.text(224, 100, 'Red cabbage', { size: 24, weight: 700, anchor: 'start' }) + D.text(224, 130, 'microgreens or leaves', { size: 22, anchor: 'start' }) + D.arrow(250, 168, 420, 168, { w: 7, head: 22 }) + D.text(334, 206, 'soak in hot water', { size: 21 });
  o += D.jar(456, 52, { w: 120, h: 164, liquid: juice, level: 0.68 });
  o += D.text(600, 100, 'Strain to get', { size: 24, weight: 700, anchor: 'start' }) + D.text(600, 130, 'purple test juice', { size: 24, weight: 700, anchor: 'start', fill: juice }) + D.text(600, 170, 'The same juice goes', { size: 22, anchor: 'start' }) + D.text(600, 198, 'into every cup.', { size: 22, anchor: 'start' });
  const cups = [['Vinegar', '#E23B6D', 'pink-red'], ['Sparkling water', '#A5469C', 'purple-pink'], ['Plain water', '#5148B4', 'blue-purple'], ['Baking soda', '#2A86A8', 'blue-green'], ['Antacid', '#3E9E6A', 'green']];
  cups.forEach(([n, c, w], i) => { const x = 115 + i * 182.5; o += D.cup(x - 62, 290, { w: 124, h: 130, fillH: 0 }) + P(`M${x - 54} 326 L${x + 54} 326 L${x + 47.5} 416 L${x - 47.5} 416Z`, c) + D.text(x, 272, n, { size: 22, weight: 700 }) + D.text(x, 454, w, { size: 22 }); });
  o += D.arrow(430, 506, 60, 506, { w: 8, head: 26, color: '#E23B6D' }) + D.arrow(530, 506, 900, 506, { w: 8, head: 26, color: '#3E9E6A' }) + D.circle(480, 506, 13, '#5148B4');
  o += D.text(180, 552, 'more acidic', { size: 24, weight: 700 }) + D.text(480, 552, 'neutral', { size: 24, weight: 700 }) + D.text(780, 552, 'more basic', { size: 24, weight: 700 });
  return D.scene({ title: 'Red cabbage juice changes color', desc: 'Red cabbage is soaked to make purple juice. The juice turns pink-red in vinegar, purple-pink in sparkling water, blue-purple in plain water, blue-green in baking soda and green in antacid.', topic: 'chemistry' }, o);
})();

/* ---------- 35-18 chromatography ---------- */
scenes['35-18'] = (() => {
  let o = D.panel(24, 24, 272, 552) + D.panel(312, 24, 312, 552) + D.panel(640, 24, 296, 552);
  o += D.badge(60, 62, 1) + D.text(94, 70, 'Rub', { size: 26, weight: 700, anchor: 'start' }) + D.badge(348, 62, 2) + D.text(382, 70, 'Stand in alcohol', { size: 26, weight: 700, anchor: 'start' }) + D.badge(676, 62, 3) + D.text(710, 70, 'Dry and look', { size: 26, weight: 700, anchor: 'start' });
  // 1: strip, leaf, coin
  o += D.rect(122, 118, 76, 400, '#FFFFFF', { r: 3, stroke: C.line, sw: 3 }) + D.line(124, 450, 196, 450, C.grey, 2, { dash: '6 6' }) + D.rect(128, 442, 64, 13, C.leaf, { r: 6 });
  o += D.g(D.line(-34, 0, 4, 0, C.pink, 8) + P('M0 0 C24 -62 104 -66 122 -28 Q128 -8 108 0 Q128 8 122 28 C104 66 24 62 0 0Z', C.leaf) + D.line(8, 0, 92, 0, '#CFE8B4', 4), { x: 98, y: 352 }) + D.circle(160, 334, 36, '#D9A441', { stroke: '#A97722', sw: 4 }) + D.circle(160, 334, 26, 'none', { stroke: '#A97722', sw: 2 }) + D.arrow(160, 486, 232, 486, { w: 6, head: 18, color: C.soft }) + D.arrow(160, 486, 88, 486, { w: 6, head: 18, color: C.soft });
  o += D.label(212, 262, 'coin', [180, 312], { size: 22 }) + D.label(40, 262, 'leaf', [116, 334], { size: 22 }) + D.text(160, 552, 'green line, 2 cm up', { size: 21, weight: 700 });
  // 2: jar
    o += D.jar(392, 190, { w: 152, h: 330, liquid: '#D5E9F2', level: 0.12, inside: D.rect(441, 176, 54, 328, '#FFFFFF', { stroke: C.line, sw: 2 }) + D.rect(442, 300, 52, 148, '#D5E9F2', { op: 0.55 }) + D.rect(443, 330, 50, 26, '#F0D25A', { r: 8 }) + D.rect(443, 376, 50, 40, '#6FB25A', { r: 8 }) + D.rect(443, 452, 50, 9, '#A9CFA0', { r: 4 }) });
  o += D.rect(441, 158, 54, 36, '#FFFFFF', { stroke: C.line, sw: 2 }) + D.rect(372, 164, 192, 14, C.sun, { r: 5 }) + P('M564 164 L586 171 L564 178Z', C.ink) + D.arrow(520, 440, 520, 330, { w: 6, head: 18, color: C.water });
  o += D.text(468, 552, 'alcohol climbs the paper', { size: 21, weight: 700 }) + D.text(468, 130, 'adult only', { size: 24, weight: 700, fill: C.red });
  // 3: result strip
  o += D.rect(672, 118, 76, 400, '#FFFFFF', { r: 3, stroke: C.line, sw: 3 }) + D.line(674, 196, 746, 196, C.line, 3) + D.rect(676, 206, 68, 40, '#F2CF45', { r: 10 }) + D.rect(676, 274, 68, 62, '#4FA35B', { r: 12 }) + D.rect(676, 336, 68, 40, '#9CC95A', { r: 12 }) + D.rect(676, 443, 68, 12, '#BBD9B2', { r: 6 });
  o += D.label(776, 232, 'yellow', [738, 226], { size: 25 }) + D.text(776, 262, 'was hiding', { size: 22, anchor: 'start' }) + D.label(776, 330, 'greens', [738, 322], { size: 25 }) + D.text(776, 360, '(chlorophyll)', { size: 22, anchor: 'start' }) + D.label(776, 456, 'start line', [738, 449], { size: 25 }) + D.label(776, 166, 'alcohol', [738, 196], { size: 22 }) + D.text(776, 192, 'stopped here', { size: 22, anchor: 'start' });
  return D.scene({ title: 'Separating leaf colors on paper', desc: 'A coin rubs green from a leaf onto paper. The paper stands in a little alcohol in a jar. Dried, it shows a yellow band above green bands.', topic: 'chemistry' }, o);
})();

/* ---------- people ---------- */
const kid = (x, y, { s = 1, skin = '#B97A4B', hair = '#2B211C', shirt = C.water, pose = 'eat' } = {}) => {
  const limb = (d, c, w) => P(d, 'none', { stroke: c, sw: w }); let o = '';
  if (pose === 'eat') o += D.rect(-34, 0, 68, 92, shirt, { r: 22 }) + limb('M-28 20 L-54 54 L-34 78', skin, 15) + limb('M28 20 L62 40 L45 0', skin, 15);
  else o += limb('M-4 78 L-46 96 L-74 74', '#31456B', 18) + limb('M6 78 L36 112 L82 104', '#31456B', 18) + D.rect(68, 90, 32, 16, C.ink, { r: 8 }) + D.rect(-88, 60, 16, 32, C.ink, { r: 8 }) + limb('M-18 18 L-52 40 L-34 64', skin, 14) + D.rect(-26, -4, 52, 86, shirt, { r: 20 }) + limb('M18 16 L48 38 L70 14', skin, 14);
  o += D.rect(-9, -16, 18, 22, skin) + D.circle(0, -40, 32, skin) + P('M-34 -40 C-36 -84 36 -84 34 -40 C24 -58 -10 -62 -34 -40Z', hair) + D.circle(-11, -38, 3.5, C.ink) + D.circle(11, -38, 3.5, C.ink) + limb('M-9 -26 Q0 -18 9 -26', '#6B2E1E', 3);
  return D.g(o, { x, y, s });
};
const heat = (x, y, len = 70, c = C.red) => P(`M${x} ${y} q-14 ${-len * 0.17} 0 ${-len * 0.33} t0 ${-len * 0.33} l0 ${-len * 0.14}`, 'none', { stroke: c, sw: 6 }) + `<path d="M${x} ${y - len} l-11 18 l22 0Z" fill="${c}"/>`;
scenes['35-19'] = (() => {
  const xs = [132, 364, 596, 828], w = 204, y = 156, h = 290; let o = D.rect(24, 24, 912, 58, '#FBD9D2', { r: 14 }) + D.text(480, 61, 'Heat: energy that spreads out and cannot be eaten', { size: 25, weight: 700, fill: '#A02A1A' });
  xs.forEach((x, i) => { o += D.panel(x - w / 2, y, w, h) + D.text(x, y + h - 20, ['Sun', 'Leaf', 'Eater', 'Motion'][i], { size: 26, weight: 700 }); if (i) o += heat(x - 52, y - 4, 58) + D.text(x - 28, y - 22, ['', '5 to heat', '4 to heat', '1 at the end'][i], { size: 21, weight: 700, anchor: 'start', fill: '#A02A1A' }); });
  o += D.text(132, 136, '90 not caught', { size: 21, weight: 700 }) + D.sun(132, 284, 48) + [0, 1, 2, 3, 4, 5].map((i) => D.sprout(314 + i * 20, 372, { h: 92 + ((i * 7) % 4) * 12, leaf: 26, lean: (i - 2.5) * 3 })).join('') + D.tray(294, 366, 140, { h: 34 });
  o += [0, 1, 2].map((i) => D.g(D.sprout(0, 0, { h: 34, leaf: 15 }), { x: 640 + (i - 1) * 3, y: 288, rot: (i - 1) * 24 })).join('') + kid(596, 290, { s: 0.98 }) + D.rect(504, 376, 184, 14, C.cardDark, { r: 5 }) + D.ellipse(576, 372, 40, 7, C.paper, { stroke: C.metal, sw: 3 }) + [0, 1, 2, 3].map((i) => D.ellipse(556 + i * 13, 364 - (i % 2) * 4, 11, 6, i % 2 ? C.leafLight : C.leaf, { rot: i * 40 })).join('');
  o += kid(812, 266, { s: 0.88, pose: 'run', shirt: C.leaf }) + D.circle(904, 344, 13, C.paper, { stroke: C.ink, sw: 4 });
  xs.slice(0, 3).forEach((x) => { o += D.arrow(x + w / 2 - 16, y + 206, x + w / 2 + 46, y + 206, { w: 12, head: 32, color: C.sunDeep }); });
  // tokens
  const tok = (x, y, n, cols, c = C.sun, r = 7) => Array.from({ length: n }, (_, i) => D.circle(x + (i % cols - (Math.min(n, cols) - 1) / 2) * r * 2.3, y + Math.floor(i / cols) * r * 2.3, r, c, { stroke: C.sunDeep, sw: 2 })).join('');
  o += D.panel(24, 462, 912, 114);
  o += tok(132, 488, 100, 20, C.sun, 4) + D.text(132, 566, '100 tokens', { size: 22, weight: 700 }) + tok(364, 500, 10, 5, C.sun, 10) + D.text(364, 566, '10 caught', { size: 22, weight: 700 }) + tok(596, 510, 5, 5, C.sun, 10) + D.text(596, 566, '5 eaten', { size: 22, weight: 700 }) + tok(828, 510, 1, 1, C.sun, 10) + D.text(828, 566, '1 for moving', { size: 22, weight: 700 });
  return D.scene({ title: 'Energy from the sun to motion', desc: 'Energy arrows go from the sun to leaves, to a child eating, to a child running. Red wavy arrows show heat leaving. Tokens fall from 100 to 10 to 5 to 1.', topic: 'light' }, o);
})();

/* ---------- 35-20 mold or root hair ---------- */
const fuzzRoot = (len, w = 12, spread = 46) => { let o = ''; for (let i = 0; i < 60; i++) { const t = i / 59, yy = len * (0.1 + 0.62 * t), l = spread * Math.sin(Math.min(1, (t + 0.06) * 1.6) * Math.PI / 2) * (t > 0.8 ? (1 - t) * 4.4 + 0.1 : 1) * (0.86 + ((i * 7) % 5) * 0.06); o += P(`M0 ${yy.toFixed(1)} q${(-l * 0.5).toFixed(1)} -3 ${(-l).toFixed(1)} 2 M0 ${yy.toFixed(1)} q${(l * 0.5).toFixed(1)} -3 ${l.toFixed(1)} 2`, 'none', { stroke: '#FFFFFF', sw: 2 }); } return o + D.line(0, 0, 0, len, C.rootLine, w + 3) + D.line(0, 0, 0, len, C.root, w); };
const web = (w, h, n = 34, c = '#E9ECE6', dots = 12) => Array.from({ length: n }, (_, i) => { const x1 = ((i * 53) % 100) / 100 * w, y1 = ((i * 31) % 100) / 100 * h, x2 = ((i * 53 + 37 + (i * 11) % 30) % 100) / 100 * w, y2 = ((i * 31 + 29 + (i * 17) % 40) % 100) / 100 * h; return P(`M${x1.toFixed(0)} ${y1.toFixed(0)} Q${((x1 + x2) / 2 + (i % 2 ? 18 : -18)).toFixed(0)} ${((y1 + y2) / 2 + (i % 3 - 1) * 20).toFixed(0)} ${x2.toFixed(0)} ${y2.toFixed(0)}`, 'none', { stroke: c, sw: 2 }); }).join('') + Array.from({ length: dots }, (_, i) => D.circle(((i * 41 + 9) % 100) / 100 * w, ((i * 67 + 5) % 100) / 100 * h, 4, '#5E6B66')).join('');
scenes['35-20'] = (() => {
  let o = D.panel(24, 24, 448, 552, 'Root hairs', { size: 30, head: C.leafDark }) + D.panel(488, 24, 448, 552, 'Mold', { size: 30, head: C.red });
  const bg = D.rect(-180, -180, 360, 360, '#7A4F2E');
  o += D.lens(248, 212, 138, bg + D.g(fuzzRoot(210, 13, 58), { x: 4, y: -66, rot: -6 }) + D.seed(0, -76, 'radish', 2.8), { handle: 128 });
  o += D.lens(712, 212, 138, D.rect(-180, -180, 360, 360, '#DDEFE3') + D.rect(-180, 64, 360, 140, '#7A4F2E') + D.sprout(-64, 70, { h: 128, leaf: 52 }) + D.sprout(46, 70, { h: 118, leaf: 52 }) + D.seed(-8, 62, 'radish', 1.7) + D.seed(96, 66, 'radish', 1.7) + D.g(web(236, 104, 46, '#B9C3BD', 0) + web(236, 104, 34, '#F4F6F2', 15), { x: -116, y: 2 }), { handle: 52 });
  const row = (x, y, t) => D.circle(x, y - 8, 6, C.ink) + D.text(x + 18, y, t, { size: 23, anchor: 'start' });
  o += row(66, 452, 'Only on the roots') + row(66, 494, 'Neat, like a bottle brush') + row(66, 536, 'Lies flat when misted, then returns');
  o += row(530, 452, 'On stems, seeds or the surface') + row(530, 494, 'Tangled, like a cobweb') + row(530, 536, 'Spreads, may have dark specks');
  return D.scene({ title: 'Root hairs and mold compared', desc: 'Left lens: a seed with a root covered in short, even white hairs. Right lens: a tangled gray web with dark specks across stems, seeds and the surface.', topic: 'food' }, o);
})();
scenes['35-20-b'] = (() => {
  const boxq = (x, y, w, n, q) => D.rect(x, y, w, 112, C.paper, { r: 16, stroke: C.ink, sw: 3 }) + D.badge(x + 36, y + 56, n, { r: 23 }) + D.text(x + 72, y + (q.includes('\n') ? 48 : 64), q, { size: 25, weight: 700, anchor: 'start' });
  let o = '';
  const Q = ['Is the fuzz only\non the roots?', 'Is it short, even\nand tidy?', 'Does it lie flat\nwhen you mist it?'];
  Q.forEach((q, i) => { const y = 32 + i * 152; o += boxq(40, y, 372, i + 1, q); o += D.arrow(412, y + 56, 556, y + 56, { w: 7, head: 22, color: C.red }) + D.text(480, y + 40, i === 0 ? 'no' : i === 1 ? 'no' : 'no', { size: 24, weight: 700, fill: C.red }); o += D.arrow(226, y + 112, 226, y + 150, { w: 7, head: 20, color: C.leafDark }) + D.text(262, y + 141, 'yes', { size: 24, weight: 700, fill: C.leafDark }); });
  o += D.rect(40, 488, 372, 88, C.leaf, { r: 16 }) + D.text(226, 526, 'Root hairs.', { size: 27, weight: 700, fill: '#fff' }) + D.text(226, 558, 'Keep growing the tray.', { size: 24, weight: 700, fill: '#fff' });
  o += D.rect(566, 32, 354, 416, '#FBD9D2', { r: 18, stroke: C.red, sw: 4 }) + D.text(743, 82, 'Mold, or not sure', { size: 28, weight: 700, fill: '#A02A1A' });
  o += D.zipBag(640, 112, 206, 178, D.tray(662, 226, 162, { n: 7, plantH: 62, h: 38 }) + D.g(web(140, 40, 22, '#9FAAA4', 8), { x: 674, y: 194 }));
  o += D.text(743, 332, 'Seal it in a bag.', { size: 25, weight: 700 }) + D.text(743, 368, 'Put it in the trash.', { size: 25, weight: 700 }) + D.text(743, 404, 'Do not open or sniff.', { size: 25, weight: 700 });
  o += D.text(743, 520, 'When in doubt,', { size: 30, weight: 700 }) + D.text(743, 558, 'throw it out.', { size: 30, weight: 700 });
  return D.scene({ title: 'Three clues for judging white fuzz', desc: 'A decision chart asks whether fuzz is only on roots, is short and tidy, and lies flat when misted. Three yes answers mean root hairs. Any no means bag it and throw it away.', topic: 'food' }, o);
})();

/* ---------- 35-21 label detectives ---------- */
const curly = (x, y, L, rot, c = C.leafDark) => { let d = `M0 0 L${L * 0.26} 0`; const n = 7, up = [], dn = []; for (let i = 0; i <= n; i++) { const t = i / n, w = L * 0.31 * Math.sin(Math.min(1, 0.22 + t * 0.95) * Math.PI) ** 0.7; up.push([L * (0.26 + 0.74 * t), -w]); dn.push([L * (0.26 + 0.74 * t), w]); } const scallop = (pts, sg) => pts.slice(1).map(([a, b], i) => { const [p, q] = pts[i]; return `Q${((p + a) / 2 + (b - q) * 0.1).toFixed(1)} ${((q + b) / 2 + sg * L * 0.13).toFixed(1)} ${a.toFixed(1)} ${b.toFixed(1)}`; }).join(' '); d += ` L${up[0][0].toFixed(1)} ${up[0][1].toFixed(1)} ` + scallop(up, -1) + ` L${dn[n][0].toFixed(1)} ${dn[n][1].toFixed(1)} ` + scallop([...dn].reverse(), 1) + 'Z'; return D.g(P(d, c, { stroke: '#174F27', sw: 2.5 }) + P(`M0 0 L${L * 0.92} 0 M${L * 0.42} 0 l${L * 0.12} ${-L * 0.13} M${L * 0.42} 0 l${L * 0.12} ${L * 0.13} M${L * 0.62} 0 l${L * 0.12} ${-L * 0.12} M${L * 0.62} 0 l${L * 0.12} ${L * 0.12}`, 'none', { stroke: '#BFDDA8', sw: Math.max(2.5, L * 0.03) }), { x, y, rot }); };
scenes['35-21'] = (() => {
  const xs = [128, 340, 556, 798], ws = [190, 214, 200, 266]; let o = '';
  const name = ['Sprout', 'Microgreen', 'Baby leaf', 'Full grown'], age = ['3 to 6 days', '1 to 3 weeks', '3 to 5 weeks', '2 months or more'], eat = ['Eat it all,\nroots too', 'Eat the stem\nand seed leaves', 'Eat the young\nleaves', 'Eat the big\nleaves'];
  xs.forEach((x, i) => { o += D.panel(x - ws[i] / 2, 24, ws[i], 552) + D.text(x, 66, name[i], { size: 27, weight: 700 }) + D.text(x, 98, age[i], { size: 21 }); });
  const gy = 408; [1, 2, 3].forEach((i) => o += P(`M${xs[i] - ws[i] / 2 + 12} ${gy} Q${xs[i]} ${gy - 12} ${xs[i] + ws[i] / 2 - 12} ${gy} L${xs[i] + ws[i] / 2 - 12} ${gy + 62} L${xs[i] - ws[i] / 2 + 12} ${gy + 62}Z`, i === 1 ? C.coir : C.soil));
  // sprouts, loose in a bowl of nothing: whole plants
  o += [[-44, 0, -10], [0, 14, 4], [44, 2, 14]].map(([dx, dy, rot]) => D.g(D.root(0, 0, 66, { w: 5 }) + D.sprout(0, 0, { species: 'kale', h: 66, leaf: 24, pale: true }) + D.seed(5, 2, 'broccoli', 0.6), { x: xs[0] + dx, y: 312 + dy, rot })).join('');
  o += [-58, -20, 20, 58].map((d, i) => D.sprout(xs[1] + d, gy, { species: 'kale', h: 112 + (i % 2) * 18, leaf: 36, roots: 34 })).join('');
  o += D.root(xs[2], gy, 46, { w: 6, branches: 2 }) + [[-150, 86], [-30, 86], [-118, 116], [-62, 118], [-90, 128]].map(([r, L]) => D.trueLeaf(xs[2], gy - 4, L, r, r === -90 ? C.leafDark : C.leaf)).join('');
  o += D.root(xs[3], gy, 54, { w: 10, branches: 4 }) + D.line(xs[3], gy, xs[3], gy - 84, '#8DB56A', 18) + [[-90, 188, 70], [-122, 158, 58], [-58, 158, 58], [-157, 122, 42], [-23, 122, 42]].map(([r, L, h], i) => curly(xs[3], gy - h, L, r, ['#3F9150', '#2F7F40', '#2F7F40', C.leafDark, C.leafDark][i])).join('');
  // cut lines
  [1, 2, 3].forEach((i) => o += D.line(xs[i] - ws[i] / 2 + 14, [0, gy - 22, gy - 26, gy - 56][i] + (i === 3 ? 26 : 0), xs[i] + ws[i] / 2 - 14, [0, gy - 22, gy - 26, gy - 56][i] + (i === 3 ? 26 : 0), C.pink, 4, { dash: '10 9' }));
  [1, 2, 3].forEach((i) => o += D.scissors(xs[i] - ws[i] / 2 + 28, [0, gy - 22, gy - 26, gy - 30][i], { s: 0.4, rot: 180 }));
  xs.forEach((x, i) => o += D.text(x, 516, eat[i], { size: 22, weight: 700 }));
  return D.scene({ title: 'Four ages of kale', desc: 'Kale as a sprout eaten whole, a microgreen cut above the medium, a baby leaf plant and a full-grown plant with large curly leaves. Dashed lines mark the cut.', topic: 'food' }, o);
})();
scenes['35-21-b'] = (() => {
  const mk = (x, title, yr, yT, a, b, la, lb, sub) => { const ax = D.axes(x + 86, 120, 330, 300, { xr: [0, 2], yr: [0, yr], yTicks: yT, xTicks: [], yLabel: 'Vitamin C (mg)' }); return D.panel(x, 24, 448, 480) + D.text(x + 224, 66, title, { size: 27, weight: 700 }) + D.text(x + 224, 97, sub, { size: 21 }) + ax.svg + D.bars(ax, [{ x: 0.55, v: a, color: C.leafLight, label: a + ' mg' }, { x: 1.45, v: b, color: C.leafDark, label: b + ' mg' }], { w: 92, size: 25 }) + D.text(ax.X(0.55), 452, 'Leaf A', { size: 23, weight: 700 }) + D.text(ax.X(0.55), 482, la, { size: 21 }) + D.text(ax.X(1.45), 452, 'Leaf B', { size: 23, weight: 700 }) + D.text(ax.X(1.45), 482, lb, { size: 21 }); };
  let o = mk(24, 'Same mass: 100 g', 100, [0, 20, 40, 60, 80, 100], 80, 40, '100 g', '100 g', 'Which leaf is richer?') + mk(488, 'One serving', 30, [0, 5, 10, 15, 20, 25, 30], 8, 24, '10 g', '60 g', 'Which plate gives more?');
  o += D.pill(480, 544, 'A is a microgreen, B is a full-grown leaf', { fill: C.ink, size: 22 }) + D.exampleTag(862, 544);
  return D.scene({ title: 'Per 100 grams and per serving', desc: 'Two bar charts. Per 100 grams, leaf A has 80 milligrams of vitamin C and leaf B has 40. Per serving, 10 grams of A gives 8 and 60 grams of B gives 24.', topic: 'food' }, o);
})();

/* ---------- 35-22 space salad ---------- */
scenes['35-22'] = (() => {
  const W = '#FFFFFF'; let o = D.rect(24, 24, 540, 552, '#141C36', { r: 18 }) + Array.from({ length: 34 }, (_, i) => D.circle(40 + ((i * 137) % 506), 96 + ((i * 89) % 250), 1.6 + (i % 3) * 0.7, W, { op: 0.75 })).join('');
  o += D.text(294, 66, 'In space: a plant pillow', { size: 27, weight: 700, fill: W });
  o += P('M136 128 L456 128 L520 400 L72 400Z', '#D93BC4', { op: 0.42 }) + D.rect(126, 92, 340, 28, '#9AA5B8', { r: 8 }) + Array.from({ length: 9 }, (_, i) => D.circle(150 + i * 36, 124, 8, i % 3 === 1 ? '#6EA8FF' : '#FF6FD0')).join('');
  o += [-90, -52, -18, 18, 54, 90].map((d, i) => D.g(D.trueLeaf(0, 0, 118 + (i % 3) * 16, -90 + d * 0.42, i % 2 ? C.leaf : '#7A4B9A'), { x: 296 + d * 0.28, y: 392 })).join('');
  o += P('M88 404 C76 380 120 382 180 386 L412 386 C472 382 516 380 504 404 L520 494 C524 520 480 516 420 514 L172 514 C112 516 68 520 72 494Z', '#EDEBE2', { stroke: '#B9B4A2', sw: 5 }) + D.ellipse(296, 390, 62, 9, C.soil) + P('M110 420 L482 420 M104 486 L488 486', 'none', { stroke: '#B9B4A2', sw: 2.5, dash: '8 7' });
  o += D.rect(176, 432, 240, 42, '#C98F5A', { r: 14 }) + [0, 1, 2, 3, 4, 5].map((i) => P(`M${206 + i * 36} 436 q8 12 -2 20 t4 14`, 'none', { stroke: '#FFFDF5', sw: 3.5 })).join('');
  o += D.text(294, 552, 'Roots and wet mix stay inside', { size: 23, weight: 700, fill: W });
  o += P('M52 398 Q48 448 84 456', 'none', { stroke: C.waterLight, sw: 9 }) + D.text(34, 382, 'water', { size: 21, weight: 700, fill: C.waterLight, anchor: 'start' });
  // classroom version
  o += D.panel(580, 24, 356, 552) + D.text(758, 66, 'In class: a zip-bag pillow', { size: 25, weight: 700 });
  o += D.g(D.rect(0, 0, 280, 200, C.coir, { r: 12 }) + D.rect(-12, -40, 304, 254, C.glass, { r: 12, op: 0.42 }) + D.rect(-12, -40, 304, 254, 'none', { r: 12, stroke: C.soft, sw: 4 }) + D.rect(-12, -30, 304, 13, C.water), { x: 618, y: 250 });
  [[690, 330], [826, 330]].forEach(([x, y]) => { o += D.line(x - 34, y + 34, x + 34, y + 34, C.ink, 6); [-22, 0, 22].forEach((d, i) => o += D.sprout(x + d, y + 36, { h: 62 + (i % 2) * 14, leaf: 26 })); });
  o += D.text(758, 130, 'zip top, squeezed', { size: 22, weight: 700 }) + D.text(758, 158, 'flat and sealed', { size: 22, weight: 700 }) + D.line(758, 168, 758, 224, C.ink, 2.5) + D.circle(758, 226, 6, C.ink) + D.text(758, 432, 'slits for seeds', { size: 23, weight: 700 }) + D.arrow(720, 408, 698, 374, { w: 4, head: 14 }) + D.arrow(796, 408, 818, 374, { w: 4, head: 14 });
  o += D.text(758, 498, 'damp coir inside', { size: 23, weight: 700 }) + D.text(758, 534, 'Upside-down test:', { size: 23, weight: 700, fill: C.pink }) + D.text(758, 562, 'does anything fall out?', { size: 22 });
  return D.scene({ title: 'A space plant pillow and a classroom model', desc: 'Left: greens grow from a fabric pillow under magenta light with roots and mix inside. Right: a sealed zip bag of damp coir with two slits where radish sprouts grow.', topic: 'food' }, o);
})();

/* ---------- 35-23 skyscraper farm ---------- */
scenes['35-23'] = (() => {
  let o = ''; const L = 150, R = 560, top = 92, gap = 148;
  o += D.text(355, 60, 'Side view of one model', { size: 26, weight: 700 });
  for (let k = 0; k < 4; k++) { const y = top + k * gap;
    if (k < 3) { o += P(`M${L + 60} ${y + 30} L${R - 60} ${y + 30} L${R - 30} ${y + gap - 40} L${L + 30} ${y + gap - 40}Z`, '#FFE27A', { op: 0.55 }) + D.rect(L + 50, y + 18, R - L - 100, 12, C.ink, { r: 5 }) + D.rect(L + 58, y + 27, R - L - 116, 6, '#FFF3B0', { r: 3 }); }
    if (k) o += D.tray(L + 60, y - 32, R - L - 120, { h: 32, n: 11, plantH: 44 }); }
  for (let k = 0; k < 4; k++) o += D.rect(L - 14, top + k * gap, R - L + 28, 18, C.card, { r: 3, stroke: C.cardDark, sw: 3 });
  [L - 8, R - 14].forEach((x) => o += D.rect(x, top + 16, 24, gap * 3 + 2, C.card, { stroke: C.cardDark, sw: 3 }) + D.line(x + 12, top + 24, x + 12, top + gap * 3 + 10, C.cardDark, 2, { dash: '8 8' }));
  [0, 1, 2].forEach((k) => { const y = top + k * gap + 18; o += P(`M${L + 16} ${y} L${L + 48} ${y} L${L + 16} ${y + 32}Z M${R - 14} ${y} L${R - 46} ${y} L${R - 14} ${y + 32}Z`, C.cardDark); });
  o += D.rect(96, 555, 520, 8, C.soft, { r: 4 });
  const T = (y, h, s, to) => D.text(650, y, h, { size: 25, weight: 700, anchor: 'start' }) + D.text(650, y + 30, s, { size: 22, anchor: 'start' }) + (to ? D.line(640, y - 8, to[0], to[1], C.ink, 2.5) + D.circle(to[0], to[1], 6, C.ink) : '');
  o += T(96, 'Light', 'reaches every level', [500, 122]) + T(188, 'Corner braces', 'stop the wobble', [530, 252]) + T(280, 'Room to reach in', '10 cm or more', [596, 312]) + T(372, 'Strong shelves', 'hold a real load', [520, 397]);
  o += D.arrow(596, 300, 596, 264, { w: 4, head: 14 }) + D.arrow(596, 324, 596, 366, { w: 4, head: 14 });
  o += D.panel(640, 436, 296, 140) + D.text(788, 474, 'Same floor space,', { size: 24, weight: 700 }) + D.text(788, 504, '3 times the growing space', { size: 21, weight: 700, fill: C.leafDark }) + [0, 1, 2].map((i) => D.rect(668 + i * 84, 522, 72, 36, C.leafLight, { r: 5, stroke: C.leafDark, sw: 3 })).join('');
  return D.scene({ title: 'A three-level farm rack model', desc: 'Side view of a cardboard rack with three shelves of microgreens. A lamp lights each level. Labels point to light, corner braces, room to reach in and strong shelves.', topic: 'engineering' }, o);
})();
scenes['35-23-b'] = (() => {
  const xs = [138, 366, 594, 822]; let o = '';
  const books = (x, y, n) => Array.from({ length: n }, (_, i) => D.rect(x - 62 + (i % 2) * 5, y - 24 * (i + 1), 120, 23, [C.water, C.pink, C.leaf, C.purple, C.orange][i], { r: 4 }) + D.line(x - 46 + (i % 2) * 5, y - 24 * (i + 1) + 11, x + 38, y - 24 * (i + 1) + 11, '#fff', 3, { op: 0.7 })).join('');
  xs.forEach((x, i) => { o += D.panel(x - 106, 84, 212, 468) + D.text(x, 124, ['Flat', 'Folded', 'Tube', 'Braced'][i], { size: 28, weight: 700 }) + D.line(x - 88, 440, x + 88, 440, C.soft, 6); });
  const st = { stroke: C.cardDark, sw: 4 };
  // flat legs buckle
  o += P('M88 440 C52 390 128 350 92 292 L104 292 C140 350 66 390 102 440Z', C.card, st) + P('M174 440 C140 390 214 350 178 292 L190 292 C226 350 154 390 188 440Z', C.card, st) + D.g(D.rect(-76, -14, 152, 14, C.card, st) + books(0, -16, 1), { x: 138, y: 290, rot: -4 });
  const legs = (x, f) => f(x - 48) + f(x + 48) + D.rect(x - 78, 276, 156, 14, C.card, st);
  o += legs(366, (x) => P(`M${x - 18} 290 L${x} 296 L${x} 440 L${x - 18} 432Z`, C.card, st) + P(`M${x} 296 L${x + 18} 290 L${x + 18} 432 L${x} 440Z`, '#C5975F', st)) + books(366, 274, 3);
  o += legs(594, (x) => P(`M${x - 18} 290 L${x + 4} 290 L${x + 4} 440 L${x - 18} 440Z`, C.card, st) + P(`M${x + 4} 290 L${x + 18} 290 L${x + 18} 434 L${x + 4} 440Z`, '#C5975F', st)) + books(594, 274, 4);
  o += legs(822, (x) => P(`M${x - 18} 290 L${x + 4} 290 L${x + 4} 440 L${x - 18} 440Z`, C.card, st) + P(`M${x + 4} 290 L${x + 18} 290 L${x + 18} 434 L${x + 4} 440Z`, '#C5975F', st)) + P('M794 292 L822 292 L794 328Z M850 292 L822 292 L850 328Z', C.cardDark) + D.line(796, 424, 848, 340, C.cardDark, 9) + D.line(848, 424, 796, 340, C.cardDark, 9) + books(822, 274, 4);
  const t = [['Bends sideways', 'easily'], ['One fold makes', 'it stiffer'], ['Closed on all', 'sides'], ['Triangles stop', 'side-to-side sway']];
  xs.forEach((x, i) => { o += D.text(x, 492, t[i][0], { size: 22 }) + D.text(x, 520, t[i][1], { size: 22 }); });
  o = D.g(o, { y: -60 });
  return D.scene({ h: 516, title: 'Four ways to make cardboard legs', desc: 'Flat cardboard legs buckle under one book. Folded legs, tube legs and tube legs with triangle braces hold taller stacks.', topic: 'engineering' }, o);
})();

/* ---------- 35-24 water budget ---------- */
scenes['35-24'] = (() => {
  let o = D.panel(24, 24, 376, 268) + D.panel(24, 308, 376, 268) + D.text(320, 64, 'No cover', { size: 24, weight: 700, fill: '#B4530A' }) + D.text(320, 348, 'Clear cover', { size: 24, weight: 700, fill: '#1F6FA8' });
  const sc = (y, a) => D.tray(66, y - 36, 170, { n: 8, plantH: 62, h: 34 }) + D.scale(56, y, a, { w: 190 });
  o += sc(200, '658 g') + [[92, 80], [140, 70], [188, 82], [226, 96]].map(([x, y]) => D.arrow(x, y + 18, x + 4, y - 12, { w: 4, head: 13, color: C.water })).join('') + sc(484, '694 g') + P('M60 456 L60 382 Q60 366 78 366 L224 366 Q242 366 242 382 L242 456', C.glass, { stroke: C.soft, sw: 4, op: 0.3 }) + P('M60 456 L60 382 Q60 366 78 366 L224 366 Q242 366 242 382 L242 456', 'none', { stroke: C.soft, sw: 4 }) + [88, 124, 160, 196, 222].map((x, i) => D.drop(x, 380 + (i % 2) * 5, 0.34)).join('');
  const side = (y, lost) => D.text(318, y, 'Start', { size: 21 }) + D.text(318, y + 28, '700 g', { size: 24, weight: 700 }) + D.text(318, y + 66, 'Lost', { size: 21 }) + D.text(318, y + 95, lost + ' g', { size: 26, weight: 700, fill: C.red }) + D.text(318, y + 128, `Add ${lost} mL`, { size: 22, weight: 700, fill: '#1F6FA8' });
  o += side(108, 42) + side(392, 6);
  const days = ['Tue', 'Wed', 'Thu', 'Fri'], A = [42, 45, 48, 50], B = [6, 5, 6, 7];
  o += D.panel(416, 24, 520, 552) + D.text(676, 62, 'Water added each day', { size: 26, weight: 700 });
  const ax = D.axes(512, 130, 400, 336, { xr: [0, 4], yr: [0, 60], yTicks: [0, 10, 20, 30, 40, 50, 60], xTicks: days.map((d, i) => [i + 0.5, d]), yLabel: 'Milliliters (mL)' });
  o += ax.svg + D.bars(ax, A.map((v, i) => ({ x: i + 0.29, v, color: C.orange })), { w: 36 }) + D.bars(ax, B.map((v, i) => ({ x: i + 0.71, v, color: C.water })), { w: 36 });
  o += D.rect(520, 88, 24, 24, C.orange, { r: 4 }) + D.text(552, 108, 'No cover', { size: 22, anchor: 'start' }) + D.rect(680, 88, 24, 24, C.water, { r: 4 }) + D.text(712, 108, 'Clear cover', { size: 22, anchor: 'start' });
  o += D.text(620, 548, '1 g of water = 1 mL', { size: 24, weight: 700 }) + D.exampleTag(846, 540);
  return D.scene({ title: 'Weighing trays to find water lost', desc: 'An uncovered tray drops from 700 to 658 grams in a day and needs 42 milliliters. A covered tray drops to 694 grams and needs 6. A bar chart shows four days of water added to each.', topic: 'earth' }, o);
})();

export default scenes;
