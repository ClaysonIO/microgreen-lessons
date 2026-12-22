import * as D from '../draw.mjs';
const { C } = D;
const scenes = {};

/* ---------- helpers ---------- */
const T = (x, y, s, size = 22, o = {}) => D.text(x, y, s, { size, ...o });
const B = (x, y, s, size = 22, o = {}) => D.text(x, y, s, { size, weight: 700, ...o });
// Small dish with `up` of `n` seeds rooted; dark towel so white roots show
const miniDish = (x, y, r, n, up) => {
  let o = D.circle(x, y, r, C.glass, { stroke: C.metal, sw: 3 }) + D.circle(x, y, r * 0.88, '#5E7F86');
  for (let i = 0; i < n; i++) {
    const a = i ? ((i - 1) / (n - 1)) * 6.283 - 1.2 : 0, d = i ? r * 0.56 : 0, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d - r * 0.12;
    if ((i * 5) % n < up) o += D.path(`M${px.toFixed(1)} ${py.toFixed(1)} q${r * 0.16} ${r * 0.14} ${r * 0.02} ${r * 0.38}`, 'none', { stroke: '#fff', sw: r * 0.09 });
    o += D.seed(px, py, 'radish', r / 118);
  }
  return o;
};

/* ---------- hs-01 ---------- */
scenes['hs-01'] = (() => {
  const t = [[10, 96, 0], [14, 63, 0], [18, 42, 3], [22, 34, 5], [27, 25, 7]];
  const ax = D.axes(116, 176, 560, 320, { xr: [0, 30], yr: [0, 0.045], xTicks: [0, 5, 10, 15, 20, 25, 30], yTicks: [0, 0.01, 0.02, 0.03, 0.04], xLabel: 'Temperature (°C)', yLabel: 'Speed, 1/T50 (per hour)' });
  const f = (x) => 0.001736 * x - 0.007692, tb = 4.43;
  let o = D.panel(14, 14, 932, 572) + ax.svg;
  o += t.map(([c, , up]) => D.line(ax.X(c), 158, ax.X(c), ax.Y(f(c)) - 14, C.line, 2, { dash: '4 6' }) + miniDish(ax.X(c), 78, 35, 8, up) + B(ax.X(c), 142, up, 24, { fill: C.leafDark })).join('');
  o += D.line(ax.X(tb), ax.Y(0), ax.X(10), ax.Y(f(10)), C.pink, 5, { dash: '10 10' }) + D.line(ax.X(10), ax.Y(f(10)), ax.X(28.5), ax.Y(f(28.5)), C.leafDark, 5);
  o += D.points(ax, t.map(([c, h]) => [c, 1 / h]), { color: C.leafDark, r: 10 });
  o += D.circle(ax.X(tb), ax.Y(0), 11, C.paper, { stroke: C.pink, sw: 5 });
  o += B(128, 370, 'Base', 22, { anchor: 'start', fill: C.pink }) + B(128, 397, 'temperature', 22, { anchor: 'start', fill: C.pink }) + B(128, 424, 'about 4.4 °C', 22, { anchor: 'start', fill: C.pink }) + D.arrow(196, 434, ax.X(tb) - 3, ax.Y(0) - 18, { color: C.pink, w: 4, head: 14 });
  o += B(66, 72, 'At 36 hours', 21, { anchor: 'start' }) + T(66, 142, 'rooted, out of 8', 21, { anchor: 'start' });
  // right column
  o += D.rect(704, 40, 220, 256, D.TINT.seeds, { r: 14 }) + B(814, 78, 'T50', 34) + T(814, 110, 'hours until half', 21) + T(814, 136, 'have rooted', 21) + B(814, 188, '10 °C:  96 h', 23) + B(814, 222, '18 °C:  42 h', 23) + B(814, 256, '27 °C:  25 h', 23);
  o += D.rect(704, 314, 220, 176, D.TINT.light, { r: 14 }) + B(814, 352, 'Speed', 26) + T(814, 392, '1 ÷ 96 h = 0.010', 22) + T(814, 424, '1 ÷ 42 h = 0.024', 22) + T(814, 456, '1 ÷ 25 h = 0.040', 22);
  o += D.exampleTag(814, 540);
  return D.scene({ title: 'Germination speed against temperature', desc: 'Speed rises in a straight line with temperature. Extended down, the line meets the axis at a base temperature of about 4.4 degrees Celsius.', topic: 'seeds' }, o);
})();

/* ---------- hs-02 ---------- */
scenes['hs-02'] = (() => {
  let o = D.panel(14, 14, 300, 572) + D.panel(328, 14, 618, 572);
  // step 1: soak
  o += D.badge(48, 50, 1) + B(80, 58, 'Soak 6 to 12 h', 23, { anchor: 'start' });
  const sd = [[-34, 0], [-14, 3], [6, 0], [26, 3], [-24, -13], [-4, -11], [16, -13]].map(([a, b]) => D.seed(164 + a, 167 + b, 'radish', 0.75)).join('');
  o += D.jar(104, 78, { w: 120, h: 108, level: 0.62, liquid: C.waterLight, inside: sd });
  o += D.arrow(164, 196, 164, 224, { w: 5, head: 15 });
  // step 2: dry
  o += D.badge(48, 252, 2) + B(80, 260, 'Dry back', 23, { anchor: 'start' });
  o += D.rect(96, 296, 136, 11, '#F3EFE2', { r: 3, stroke: C.line, sw: 2 }) + [0, 1, 2, 3, 4, 5].map((i) => D.seed(112 + i * 21, 289, 'radish', 0.75)).join('') + D.scale(80, 307, '3.0 g', { w: 168 });
  o += T(164, 404, 'to the starting mass', 21) + D.arrow(164, 412, 164, 436, { w: 5, head: 15 });
  // step 3: test
  o += D.badge(48, 466, 3) + B(80, 474, 'Test', 23, { anchor: 'start' }) + miniDish(214, 510, 62, 8, 6);
  // chart
  const ax = D.axes(424, 76, 494, 400, { xr: [0, 80], yr: [0, 100], xTicks: [0, 20, 40, 60, 80], yTicks: [0, 25, 50, 75, 100], xLabel: 'Hours since planting', yLabel: 'Seeds germinated (%)' });
  const S = (t50, k) => Array.from({ length: 81 }, (_, i) => [i, i < 1 ? 0 : 95 / (1 + Math.pow(t50 / i, k))]);
  o += ax.svg + D.line(ax.X(0), ax.Y(47.5), ax.X(80), ax.Y(47.5), C.soft, 3, { dash: '9 8' });
  for (const [h, c] of [[32, C.water], [38, C.coir]]) o += D.line(ax.X(h), ax.Y(47.5), ax.X(h), ax.Y(0), c, 3, { dash: '5 7' });
  o += D.series(ax, S(38, 7), { color: C.coir, dots: 0, w: 6 }) + D.series(ax, S(32, 7), { color: C.water, dots: 0, w: 6 });
  o += D.circle(ax.X(32), ax.Y(47.5), 9, C.paper, { stroke: C.water, sw: 5 }) + D.circle(ax.X(38), ax.Y(47.5), 9, C.paper, { stroke: C.coir, sw: 5 });
  o += B(ax.X(25), ax.Y(76), 'Primed', 24, { fill: '#1F6FA6', anchor: 'end' }) + B(ax.X(47), ax.Y(62), 'Not primed', 24, { fill: C.coir, anchor: 'start' });
  o += B(ax.X(30), ax.Y(53), '32 h', 22, { fill: '#1F6FA6', anchor: 'end' }) + B(ax.X(40), ax.Y(39.5), '38 h', 22, { fill: C.coir, anchor: 'start' });
  o += D.exampleTag(846, 48) + B(424, 54, 'T50 = half of the final 95%', 22, { anchor: 'start' });
  return D.scene({ title: 'Seed priming and cumulative germination', desc: 'Seeds are soaked, dried back to starting mass and tested. Primed seeds reach half germination at 32 hours and untreated seeds at 38 hours.', topic: 'seeds' }, o);
})();

/* ---------- hs-03 ---------- */
const RATE = { L: ['#F2C14E', 'Low'], M: ['#5BA3D0', 'Medium'], H: ['#7A4AA5', 'High'] };
const shelf = (x, y, w, plan, rh, labels) => {
  let o = '';
  plan.forEach((r, i) => {
    const yy = y + i * rh, m = r.length, gap = 10, tw = (w - 20 - gap * (m + 1)) / m;
    o += D.rect(x + 3, yy + 6, w - 6, rh - 12, ['#FFF3C0', '#FFF8DC', '#F6F3E6', '#EAEBE6'][i]) + D.rect(x + 26, yy + 9, w - 52, 8, ['#FFCF33', '#FFDC6B', '#F3E0A0', '#DDD6BB'][i], { r: 4 });
    r.forEach((k, j) => {
      const tx = x + 10 + gap + j * (tw + gap), n = { L: 3, M: 5, H: 8 }[k], yb = yy + rh - 9;
      o += D.row(tx + 5, yb - 32, tw - 10, n, { h: 28, jitter: 0.25, leaf: 13 }) + D.path(`M${tx} ${yb - 34} L${tx + tw} ${yb - 34} L${tx + tw - 5} ${yb} L${tx + 5} ${yb}Z`, RATE[k][0]) + B(tx + tw / 2, yb - 9, k, 23, { fill: k === 'H' ? '#fff' : C.ink });
    });
    o += D.rect(x, yy + rh - 9, w, 9, C.metal, { r: 3 });
    if (labels) o += B(x + w + 18, yy + rh / 2 + 8, 'Block ' + (i + 1), 22, { anchor: 'start' });
  });
  return D.rect(x - 7, y - 6, 9, rh * plan.length + 18, C.soft, { r: 3 }) + D.rect(x + w - 2, y - 6, 9, rh * plan.length + 18, C.soft, { r: 3 }) + o;
};
scenes['hs-03'] = (() => {
  let o = D.panel(14, 14, 386, 572) + D.panel(414, 14, 532, 572);
  o += D.cross(50, 54, 1.1) + B(78, 62, 'Rate and shelf mixed up', 24, { anchor: 'start' });
  o += D.check(456, 54, 1.1) + B(486, 62, 'Every shelf gets every rate', 24, { anchor: 'start' });
  o += shelf(40, 96, 334, [['L', 'L', 'L', 'L'], ['M', 'M', 'M', 'M'], ['H', 'H', 'H', 'H']], 106);
  o += T(207, 460, 'Is a tray heavy because of', 22) + T(207, 488, 'its seed or its shelf?', 22) + B(207, 526, 'No way to tell', 24, { fill: C.red });
  o += shelf(446, 96, 370, [['M', 'L', 'H'], ['H', 'M', 'L'], ['L', 'H', 'M'], ['H', 'L', 'M']], 106, true);
  o += ['L', 'M', 'H'].map((k, i) => D.rect(452 + i * 162, 545, 30, 26, RATE[k][0], { r: 5 }) + B(467 + i * 162, 566, k, 20, { fill: k === 'H' ? '#fff' : C.ink }) + T(490 + i * 162, 566, ['1.5 g seed', '3.0 g seed', '4.5 g seed'][i], 21, { anchor: 'start' })).join('');
  return D.scene({ title: 'A confounded shelf plan and a randomized block plan', desc: 'On the left each seeding rate fills its own shelf. On the right each of four shelves holds one tray of every rate in random order.', topic: 'data' }, o);
})();
scenes['hs-03-b'] = (() => {
  const data = [[15.2, 22.1, 24.6], [12.4, 21.8, 20.9], [12.9, 17.6, 22.7], [9.1, 17.2, 16.6]], col = [C.sunDeep, C.leaf, C.water, C.purple], nm = ['Shelf 1, top', 'Shelf 2', 'Shelf 3', 'Shelf 4, bottom'];
  const ax = D.axes(116, 60, 590, 440, { xr: [0.6, 3.3], yr: [0, 30], xTicks: [[1, 'Low'], [2, 'Medium'], [3, 'High']], yTicks: [0, 5, 10, 15, 20, 25, 30], xLabel: 'Seeding rate', yLabel: 'Shoot mass (g)', size: 21 });
  let o = D.panel(14, 14, 932, 572) + ax.svg;
  [12.4, 19.675, 21.2].forEach((m, i) => { o += D.line(ax.X(i + 1) - 42, ax.Y(m), ax.X(i + 1) + 42, ax.Y(m), C.ink, 7); });
  data.forEach((r, i) => { o += D.series(ax, r.map((v, j) => [j + 1, v]), { color: col[i], w: 4, dots: 10 }); });
  const ly = [24.9, 20.2, 22.9, 16.6];
  data.forEach((r, i) => { o += B(724, ax.Y(ly[i]) + 8, nm[i], 22, { anchor: 'start', fill: [ '#B36600', C.leafDark, '#1F6FA6', C.purple][i] }); });
  o += D.line(728, 414, 768, 414, C.ink, 7) + T(780, 421, 'rate mean', 21, { anchor: 'start' }) + D.exampleTag(816, 480);
  return D.scene({ title: 'Shoot mass by seeding rate and shelf', desc: 'Four lines, one per shelf, climb from low to medium seed. From medium to high, two rise and two fall slightly.', topic: 'data' }, o);
})();

/* ---------- hs-04 ---------- */
// Fast Plants style seedling: only the stem colour differs
const fp = (x, y, h, purple, lean = 0, leaf = 0) => D.sprout(x, y, { species: 'radish', stage: 3, h, lean, leaf }).replaceAll(C.pink, purple ? C.purple : '#A9C77C');
scenes['hs-04'] = (() => {
  let o = D.panel(14, 14, 432, 572) + D.panel(460, 14, 486, 572);
  o += B(230, 54, 'F1 purple x F1 purple', 25);
  const x0 = 104, y0 = 124, c = 158, al = ['ANL', 'anl'];
  const col = (a) => (a === 'ANL' ? C.purple : '#54771F');
  al.forEach((a, i) => { o += B(x0 + c * (i + 0.5), 108, a, 26, { fill: col(a) }) + B(66, y0 + c * (i + 0.5) + 8, a, 26, { fill: col(a) }); });
  for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) {
    const pu = !(r && k), X = x0 + k * c, Y = y0 + r * c;
    o += D.rect(X, Y, c, c, pu ? '#EFE6F8' : '#EEF5DF', { stroke: C.soft, sw: 3 }) + fp(X + c / 2, Y + 110, 74, pu) + B(X + c / 2, Y + 142, [al[Math.min(r, k)], al[Math.max(r, k)]].join(' / '), 21);
  }
  o += D.rect(48, 462, 364, 100, D.TINT.data, { r: 14 }) + B(230, 500, '3 purple : 1 non-purple', 26) + T(230, 536, 'expected in the F2', 22);
  // tray
  o += B(703, 60, 'One F2 tray, 48 seedlings', 25) + T(703, 96, 'Score the stem, not the leaves', 22);
  const non = new Set([3, 7, 12, 17, 18, 22, 27, 31, 34, 38, 41, 44, 47]);
  o += D.rect(476, 118, 454, 310, C.tray, { r: 16 }) + D.rect(488, 130, 430, 286, '#E9DCC8', { r: 8 });
  for (let r = 0; r < 4; r++) {
    const y = 192 + r * 70;
    o += D.rect(488, y - 5, 430, 14, C.coir);
    for (let k = 0; k < 12; k++) { const i = r * 12 + k; o += fp(506 + k * 36, y, 42 + ((i * 7) % 5) * 1.5, !non.has(i), ((i * 5) % 5) - 2, 15); }
  }
  o += T(612, 476, 'Observed', 22, { anchor: 'end' }) + B(690, 476, '35', 28, { fill: C.purple }) + B(790, 476, '13', 28, { fill: '#54771F' });
  o += T(612, 514, 'Expected', 22, { anchor: 'end' }) + B(690, 514, '36', 28, { fill: C.purple }) + B(790, 514, '12', 28, { fill: '#54771F' });
  o += B(490, 560, 'Is the gap just chance?', 24, { anchor: 'start' }) + D.exampleTag(858, 552);
  return D.scene({ title: 'Punnett square and F2 tray for stem color', desc: 'Three of the four boxes give purple stems and one gives a non-purple stem. A tray of 48 seedlings has 35 purple and 13 non-purple; 36 and 12 were expected.', topic: 'structure' }, o);
})();

/* ---------- hs-05 ---------- */
// Root that starts horizontal at (x,y) and bends until its tip points `deg` below horizontal
const bentRoot = (x, y, deg, L0 = 58, L1 = 104) => {
  let px = x + L0, py = y, d = `M${x} ${y} L${px} ${py}`; const n = 24;
  for (let i = 1; i <= n; i++) { const a = (Math.min(1, i / (n * 0.62)) * deg * Math.PI) / 180; px += (Math.cos(a) * L1) / n; py += (Math.sin(a) * L1) / n; d += ` L${px.toFixed(1)} ${py.toFixed(1)}`; }
  return { svg: D.path(d, 'none', { stroke: C.rootLine, sw: 17 }) + D.path(d, 'none', { stroke: C.root, sw: 14 }) + D.seed(x - 6, y - 3, 'radish', 1.8), tip: [px, py], a: (deg * Math.PI) / 180 };
};
const angleFrame = (x, y, w, h, deg, title) => {
  const sx = x + 52, sy = y + 92, R = bentRoot(sx, sy, deg), [tx, ty] = R.tip;
  // vertex: a little way back from the tip along the final direction
  const vx = tx - Math.cos(R.a) * 30, vy = ty - Math.sin(R.a) * 30, r = 84;
  let o = D.rect(x, y, w, h, '#2F3E3B', { r: 14 });
  o += D.line(vx, vy, vx + 116, vy, '#fff', 3, { dash: '7 7' });
  if (deg) {
    o += D.line(vx, vy, vx + Math.cos(R.a) * 112, vy + Math.sin(R.a) * 112, C.sun, 4) + D.path(`M${vx} ${vy} L${vx + r} ${vy} A${r} ${r} 0 0 1 ${vx + Math.cos(R.a) * r} ${vy + Math.sin(R.a) * r}Z`, C.sun, { op: 0.6 });
  }
  o += R.svg;
  o += B(x + 20, y + 36, title, 22, { anchor: 'start', fill: '#fff' }) + B(x + 24, y + h - 20, deg + '°', 34, { anchor: 'start', fill: C.sun });
  return o;
};
scenes['hs-05'] = (() => {
  let o = D.panel(14, 14, 256, 572);
  o += B(142, 52, '1. Grow down', 24) + D.rect(52, 70, 180, 180, '#2F3E3B', { r: 12 });
  o += [92, 142, 192].map((x, i) => D.path(`M${x} 118 L${x + (i - 1) * 2} 214`, 'none', { stroke: C.root, sw: 9 }) + D.seed(x, 114, 'radish', 1.15)).join('');
  o += B(142, 306, '2. Turn the case 90°', 24) + D.rect(76, 338, 126, 126, '#2F3E3B', { r: 10 }) + [366, 401, 436].map((y, i) => D.path(`M104 ${y} L172 ${y + (i - 1)}`, 'none', { stroke: C.root, sw: 7 }) + D.seed(100, y, 'radish', 0.9)).join('') + D.arrow(222, 400, 142, 326, { color: C.pink, w: 7, head: 20, curve: -34 });
  o += B(122, 534, 'Gravity', 24, { anchor: 'middle' }) + D.arrow(196, 490, 196, 566, { color: C.ink, w: 8, head: 24 });
  o += angleFrame(286, 14, 322, 278, 0, '3. At the turn') + angleFrame(624, 14, 322, 278, 27, 'After 90 min') + angleFrame(286, 308, 322, 278, 57, 'After 3 h') + angleFrame(624, 308, 322, 278, 77, 'After 6 h');
  o += D.exampleTag(524, 556);
  return D.scene({ title: 'Measuring a root as it bends toward gravity', desc: 'After the case is turned ninety degrees, the root tip points 0, then 27, 57 and 77 degrees below the horizontal.', topic: 'structure' }, o);
})();
scenes['hs-05-b'] = (() => {
  const t = [0, 30, 60, 90, 120, 180, 240, 360], a = [0, 4, 14, 27, 39, 57, 68, 77], b = [0, 1, 2, 1, 3, 4, 5, 8];
  const ax = D.axes(116, 50, 560, 430, { xr: [0, 370], yr: [0, 95], xTicks: [0, 60, 120, 180, 240, 300, 360], yTicks: [0, 15, 30, 45, 60, 75, 90], xLabel: 'Minutes after the turn', yLabel: 'Tip angle below horizontal (°)' });
  let o = D.panel(14, 14, 932, 572) + ax.svg + D.line(ax.X(0), ax.Y(90), ax.X(370), ax.Y(90), C.pink, 4, { dash: '10 8' });
  o += D.series(ax, t.map((v, i) => [v, a[i]]), { color: C.leafDark, w: 5, dots: 9 }) + D.series(ax, t.map((v, i) => [v, b[i]]), { color: C.coir, w: 5, dots: 9 });
  o += B(694, ax.Y(90) + 8, 'Straight down', 23, { anchor: 'start', fill: C.pink }) + B(694, ax.Y(77) + 14, 'Whole root', 23, { anchor: 'start', fill: C.leafDark }) + B(694, ax.Y(8), 'Tip removed', 23, { anchor: 'start', fill: C.coir });
  // slope triangle 60-90
  o += D.line(ax.X(60), ax.Y(14), ax.X(90), ax.Y(14), C.ink, 3) + D.line(ax.X(90), ax.Y(14), ax.X(90), ax.Y(27), C.ink, 3);
  o += D.rect(694, 180, 232, 212, D.TINT.light, { r: 14 }) + B(810, 218, 'Steepest part', 23) + T(810, 256, '13° in 30 min', 23) + B(810, 292, '= 26° per hour', 24) + T(810, 334, 'Then it slows as', 21) + T(810, 362, 'the tip nears 90°', 21);
  o += D.exampleTag(810, 540);
  return D.scene({ title: 'Root tip angle over time', desc: 'The whole root bends fastest between 60 and 120 minutes and levels off near 77 degrees. The root without its tip stays almost horizontal.', topic: 'structure' }, o);
})();

/* ---------- hs-06 ---------- */
const chromX = (x, y, s = 1, rot = 0, c = C.purple) => D.g(D.path('M-7 -9 L7 9 M7 -9 L-7 9', 'none', { stroke: c, sw: 5 }), { x, y, s, rot });
const phaseCell = (x, y, kind, s = 1) => {
  const w = 118, h = 84; let o = D.rect(0, 0, w, h, '#EAF4DD', { r: 12, stroke: C.leafDark, sw: 5 });
  const cx = w / 2, cy = h / 2;
  if (kind === 'inter') o += D.circle(cx, cy, 24, C.purpleLight, { stroke: C.purple, sw: 3 }) + D.circle(cx + 7, cy - 5, 6, C.purple);
  if (kind === 'pro') o += D.circle(cx, cy, 28, '#F3EBFA', { stroke: C.purpleLight, sw: 3, dash: '5 5' }) + ['M-16 -6 q6 -12 12 0 t10 -2', 'M-12 10 q8 -10 14 2', 'M4 12 q6 -12 14 -4', 'M2 -16 q8 2 12 8'].map((d) => D.g(D.path(d, 'none', { stroke: C.purple, sw: 5 }), { x: cx, y: cy })).join('');
  const poles = (a, b) => [-24, -10, 10, 24].map((k) => D.path(`M${a} ${cy} Q${cx} ${cy + k * 2} ${b} ${cy}`, 'none', { stroke: C.grey, sw: 1.6 })).join('');
  if (kind === 'meta') o += poles(10, w - 10) + [-24, -8, 8, 24].map((k) => chromX(cx, cy + k, 0.72, 90)).join('');
  if (kind === 'ana') o += poles(10, w - 10) + [-21, -7, 7, 21].map((k) => D.path(`M${cx - 16} ${cy + k * 1.15 - 5} L${cx - 28} ${cy + k * 0.8} L${cx - 16} ${cy + k * 1.15 + 5}`, 'none', { stroke: C.purple, sw: 4.5 }) + D.path(`M${cx + 16} ${cy + k * 1.15 - 5} L${cx + 28} ${cy + k * 0.8} L${cx + 16} ${cy + k * 1.15 + 5}`, 'none', { stroke: C.purple, sw: 4.5 })).join('');
  if (kind === 'telo') o += D.circle(28, cy, 15, C.purpleLight, { stroke: C.purple, sw: 4 }) + D.circle(w - 28, cy, 15, C.purpleLight, { stroke: C.purple, sw: 4 }) + D.line(cx, 12, cx, h - 12, C.leafDark, 5, { dash: '9 9' });
  return D.g(o, { x, y, s });
};
scenes['hs-06'] = (() => {
  let o = D.panel(14, 14, 440, 572) + D.panel(468, 14, 478, 572);
  // root outline, tip down
  const cx = 134, top = 36, W = 84;
  const out = `M${cx - W} ${top} L${cx - W} 392 C${cx - W} 470 ${cx - 52} 548 ${cx} 560 C${cx + 52} 548 ${cx + W} 470 ${cx + W} 392 L${cx + W} ${top}Z`;
  let cells = D.path(out, '#F4EFD8');
  const cw = W * 2 / 6, rows = [];
  let y = top; for (const h of [84, 72, 60, 50, 40, 32, 25, 19, 18, 18, 18, 18]) { rows.push([y, h]); y += h; }
  const mit = { 8: { 2: 'm', 4: 'p' }, 9: { 1: 'p', 3: 'a' }, 10: { 2: 'p', 4: 'm' }, 11: { 3: 'p' }, 7: { 1: 'm' } };
  rows.forEach(([yy, h], r) => { for (let k = 0; k < 6; k++) {
    const off = k % 2 && r < 7 ? Math.min(10, h * 0.2) : 0, X = cx - W + k * cw, zone = r < 3 ? '#E9E2F2' : r < 7 ? '#DCEBF5' : '#FBE0E8';
    cells += D.rect(X, yy + off, cw, h, zone, { stroke: '#8FA39B', sw: 2, r: 3 });
    const mx = X + cw / 2, my = yy + off + h / 2, m = (mit[r] || {})[k];
    if (m === 'm') cells += D.line(mx, my - 6, mx, my + 6, C.purple, 5); else if (m === 'a') cells += D.line(mx - 6, my - 5, mx - 6, my + 5, C.purple, 4) + D.line(mx + 6, my - 5, mx + 6, my + 5, C.purple, 4); else if (m === 'p') cells += D.circle(mx, my, 7, C.purple); else cells += D.circle(mx, my, r < 7 ? 5 : 6, C.purpleLight, { stroke: C.purple, sw: 1.5 });
  } });
  // cap
  const capTop = y; let cap = '';
  cap += D.path(`M${cx - W - 5} ${capTop - 20} Q${cx} ${capTop + 46} ${cx + W + 5} ${capTop - 20} L${cx + W + 5} 600 L${cx - W - 5} 600Z`, '#EBD8A6', { stroke: C.cardDark, sw: 3 });
  for (const [a, b] of [[-58, 20], [-34, 34], [-8, 42], [18, 40], [44, 30], [-22, 58], [6, 64]]) cap += D.ellipse(cx + a, capTop + b, 11, 7, '#F7ECCB', { stroke: C.cardDark, sw: 1.8 });
  o += `<clipPath id="rt6"><path d="${out}"/></clipPath><g clip-path="url(#rt6)">${cells}${cap}</g>` + D.path(out, 'none', { stroke: C.leafDark, sw: 5 });
  // root hairs on maturation zone
  for (let i = 0; i < 7; i++) { const hy = 50 + i * 24, l = 34 - i * 3.5; o += D.path(`M${cx - W} ${hy} q${-l / 2} -4 ${-Math.min(l, 24)} 5`, 'none', { stroke: C.rootLine, sw: 5 }) + D.path(`M${cx + W} ${hy} q${l / 2} -4 ${l} 6`, 'none', { stroke: C.rootLine, sw: 5 }); }
  const br = (y1, y2, t1, t2, c) => D.path(`M260 ${y1 + 4} L270 ${y1 + 4} L270 ${y2 - 4} L260 ${y2 - 4}`, 'none', { stroke: c, sw: 5 }) + B(284, (y1 + y2) / 2 - 3, t1, 23, { anchor: 'start', fill: c }) + T(284, (y1 + y2) / 2 + 23, t2, 21, { anchor: 'start' });
  const e3 = rows[3][0], e7 = rows[7][0];
  o += br(top, e3, 'Maturation', 'root hairs form', C.purple) + br(e3, e7, 'Elongation', 'cells stretch', '#1F6FA6') + br(e7, capTop - 2, 'Cell division', 'count here', C.pink) + br(capTop + 2, 562, 'Root cap', 'protects the tip', '#8A6420');
  // phases
  o += B(707, 54, 'What to look for', 25);
  const P = [['inter', 'Interphase', 'round nucleus'], ['pro', 'Prophase', 'threads appear'], ['meta', 'Metaphase', 'lined up'], ['ana', 'Anaphase', 'pulling apart'], ['telo', 'Telophase', 'two nuclei']];
  P.forEach(([k, n, d], i) => { const Y = 76 + i * 80; o += phaseCell(490, Y, k, 0.84) + B(610, Y + 32, n, 24, { anchor: 'start' }) + T(610, Y + 59, d, 21, { anchor: 'start' }); });
  o += D.path('M794 160 L806 160 L806 466 L794 466', 'none', { stroke: C.pink, sw: 5 }) + B(818, 306, 'Cells in', 22, { anchor: 'start', fill: C.pink }) + B(818, 334, 'mitosis', 22, { anchor: 'start', fill: C.pink });
  o += D.rect(488, 486, 438, 84, '#FBE6EC', { r: 14 }) + B(586, 536, 'Mitotic index =', 23) + B(796, 518, 'cells in mitosis', 23) + D.line(692, 530, 900, 530, C.ink, 3) + B(796, 558, 'all cells counted', 23);
  return D.scene({ title: 'Zones of a root tip and the phases of mitosis', desc: 'Dividing cells sit just behind the root cap. Farther up, cells elongate and then mature. Five cells show interphase, prophase, metaphase, anaphase and telophase.', topic: 'structure' }, o);
})();

/* ---------- hs-07 ---------- */
const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
scenes['hs-07'] = (() => {
  const lux = [[4200, 6100, 7000, 6300, 4300], [5600, 8600, 10200, 8800, 5700], [4400, 6500, 7400, 6600, 4500]];
  const dli = (v) => (v / 60) * 16 * 0.0036;
  let o = D.panel(14, 14, 932, 384) + B(52, 56, 'Shelf seen from above: DLI at each spot', 25, { anchor: 'start' }) + D.exampleTag(838, 48);
  const x0 = 52, y0 = 82, cw = 134, ch = 96;
  lux.forEach((r, j) => r.forEach((v, i) => { const d = dli(v), t = (d - 4) / 5.8; o += D.rect(x0 + i * cw, y0 + j * ch, cw - 6, ch - 6, mix('#FFF6CF', '#F59A00', t), { r: 10 }) + B(x0 + i * cw + (cw - 6) / 2, y0 + j * ch + 58, d.toFixed(1), 32); }));
  o += D.rect(x0 + cw - 11, y0 + ch - 11, cw * 3 + 16, ch + 16, 'none', { r: 16, stroke: C.ink, sw: 4, dash: '12 9' });
  o += B(748, 142, 'Lamp above', 23, { anchor: 'start' }) + D.line(742, 146, x0 + cw * 4 + 4, y0 + ch + 2, C.ink, 2.5);
  o += T(748, 208, 'mol of light', 22, { anchor: 'start' }) + T(748, 236, 'per m² per day', 22, { anchor: 'start' });
  const gx = 750; for (let i = 0; i < 40; i++) o += D.rect(gx + i * 4, 262, 5, 26, mix('#FFF6CF', '#F59A00', i / 39)); o += T(gx, 314, '4', 21, { anchor: 'start' }) + T(gx + 164, 314, '10', 21, { anchor: 'end' });
  // conversion chain
  o += D.panel(14, 412, 932, 174);
  const bx = [40, 366, 692], hd = ['10,200 lux', '170 µmol/m²/s', '9.8 mol/m²/day'], sb = ['bright to our eyes', 'PPFD: light plants use', 'DLI: total for the day'];
  bx.forEach((x, i) => { o += D.rect(x, 442, 228, 112, ['#EEF1F6', '#FFF0BE', '#FFD27A'][i], { r: 14 }) + B(x + 114, 492, hd[i], 26) + T(x + 114, 528, sb[i], 20); });
  o += D.arrow(276, 506, 358, 506, { w: 6, head: 20 }) + B(316, 484, '÷ 60', 23) + D.arrow(602, 506, 684, 506, { w: 6, head: 20 }) + B(642, 484, '× 16 h', 23);
  return D.scene({ title: 'Light map of a shelf and the conversion from lux to daily light integral', desc: 'The middle of the shelf gets 9.8 moles of light per square meter per day and the corners about 4. 10,200 lux divided by 60 gives 170 micromoles per square meter per second, and 16 hours of that gives 9.8 moles.', topic: 'light' }, o);
})();
scenes['hs-07-b'] = (() => {
  const P = [[0, 0.9], [1, 1.11], [2.5, 1.36], [4.5, 1.52], [7, 1.68], [10, 1.73]];
  const ax = D.axes(116, 46, 796, 440, { xr: [0, 11], yr: [0, 2], xTicks: [0, 2, 4, 6, 8, 10], yTicks: [[0, '0'], 0.5, [1, '1.0'], 1.5, [2, '2.0']], xLabel: 'DLI (mol per m² per day)', yLabel: 'Shoot dry mass (g)' });
  let o = D.panel(14, 14, 932, 572) + ax.svg + D.rect(ax.X(0) + 2, ax.Y(0.9), 794, ax.Y(0) - ax.Y(0.9) - 2, '#F1E3CC');
  const f = (d) => 0.91 + 0.9 * (1 - Math.exp(-d / 3.8));
  o += D.series(ax, Array.from({ length: 45 }, (_, i) => [i / 4, f(i / 4)]).filter(([d]) => d <= 11), { color: C.leafDark, w: 6, dots: 0 }) + D.points(ax, P, { color: C.leafDark, r: 11 });
  o += B(ax.X(5.5), ax.Y(0.42), 'Mass from the seed’s own food', 24, { fill: C.coirDark });
  o += B(ax.X(1.1), ax.Y(1.82), 'Extra light adds a lot', 23, { anchor: 'start' }) + D.arrow(ax.X(2.1), ax.Y(1.79), ax.X(1.75), ax.Y(1.37), { w: 4, head: 14, curve: -10 });
  o += B(ax.X(8.4), ax.Y(1.2), 'Extra light adds little', 23) + D.arrow(ax.X(8.4), ax.Y(1.3), ax.X(8.4), ax.Y(1.63), { w: 4, head: 14 });
  o += D.exampleTag(842, 556);
  return D.scene({ title: 'Shoot dry mass against daily light integral', desc: 'Dry mass starts at 0.9 grams with no light, climbs quickly, then levels off near 1.7 grams as light increases.', topic: 'light' }, o);
})();

/* ---------- hs-08 ---------- */
const wave = (x, y, len, color, o = {}) => { let d = ''; for (let i = 0; i <= 60; i++) d += `${i ? 'L' : 'M'}${(x + Math.sin((i / 60) * 6.283 * 4) * 8).toFixed(1)} ${(y + (len * i) / 60).toFixed(1)} `; return D.g(D.path(d, 'none', { stroke: color, sw: 5.5, dash: o.dash || '' }) + D.path(`M${x - 12} ${y + len - 2} L${x + 12} ${y + len - 2} L${x} ${y + len + 18}Z`, color), { op: o.op || 1 }); };
const RED = '#E3342B', FR = '#7D1F2B';
scenes['hs-08'] = (() => {
  let o = D.panel(14, 14, 280, 572) + D.panel(308, 14, 344, 572) + D.panel(666, 14, 280, 572);
  // open
  o += B(154, 54, 'Open sky', 25) + D.sun(154, 112, 28) + [62, 104, 146].map((x) => wave(x, 172, 104, RED)).join('') + [204, 246].map((x) => wave(x, 172, 104, FR)).join('');
  o += D.row(60, 484, 188, 5, { h: 70, jitter: 0.1, leaf: 32 }) + D.tray(44, 478, 220) + B(154, 562, 'Short stems', 24);
  // shade
  o += B(806, 54, 'Under other leaves', 25) + [[720, 112, 200], [806, 104, 190], [892, 112, -20], [762, 132, -15], [846, 134, 195], [806, 92, -10], [740, 90, 10], [866, 90, 170]].map(([x, y, r]) => D.trueLeaf(x + (Math.cos((r * Math.PI) / 180) > 0 ? -34 : 34), y, 72, r, C.leafDark)).join('');
  o += wave(752, 172, 104, RED, { dash: '6 11', op: 0.6 }) + [816, 858].map((x) => wave(x, 172, 104, FR)).join('');
  o += D.row(712, 484, 188, 5, { h: 142, jitter: 0.08, leaf: 26 }).replace(/stroke-width="(8\.\d+|9)"/g, 'stroke-width="4.5"') + D.tray(696, 478, 220) + B(806, 562, 'Long stems', 24);
  // toggle
  o += B(480, 54, 'Phytochrome switch', 25);
  o += D.circle(480, 172, 62, '#DDEAF6', { stroke: C.water, sw: 6 }) + B(480, 184, 'Pr', 38) + D.circle(480, 392, 62, '#DDF0D4', { stroke: C.leaf, sw: 6 }) + B(480, 404, 'Pfr', 38);
  o += D.arrow(530, 214, 530, 350, { color: RED, w: 9, head: 26, curve: 34 }) + D.arrow(430, 350, 430, 214, { color: FR, w: 9, head: 26, curve: 34 });
  o += B(604, 276, 'Red', 24, { fill: RED }) + T(604, 304, '660 nm', 21) + B(361, 262, 'Far-', 24, { fill: FR }) + B(361, 290, 'red', 24, { fill: FR }) + T(361, 318, '730 nm', 21);
  o += D.rect(326, 478, 308, 90, D.TINT.structure, { r: 14 }) + B(480, 514, 'Much Pfr: stay short', 23) + B(480, 548, 'Little Pfr: stretch', 23);
  return D.scene({ title: 'How seedlings read shade with phytochrome', desc: 'Red light turns Pr into Pfr and far-red turns it back. In the open, much Pfr keeps seedlings short. Under leaves, far-red dominates, Pfr falls and seedlings stretch.', topic: 'light' }, o);
})();

/* ---------- hs-09 ---------- */
scenes['hs-09'] = (() => {
  const P = [[0, 62], [25, 58], [50, 49], [100, 30], [150, 14], [200, 5]];
  const ax = D.axes(108, 116, 520, 360, { xr: [0, 210], yr: [0, 70], xTicks: [0, 50, 100, 150, 200], yTicks: [0, 10, 20, 30, 40, 50, 60, 70], xLabel: 'Salt, NaCl (mM)', yLabel: 'Root length (mm)' });
  let o = D.panel(14, 14, 634, 572) + D.panel(662, 14, 284, 572) + ax.svg;
  o += D.line(ax.X(0), 116, ax.X(210), 116, C.water, 4);
  [[0, '0'], [50, '−0.23'], [100, '−0.47'], [150, '−0.70'], [200, '−0.93']].forEach(([c, l]) => { o += D.line(ax.X(c), 108, ax.X(c), 124, C.water, 4) + T(ax.X(c), 98, l, 20, { fill: '#1F6FA6' }); });
  o += B(368, 58, 'Osmotic potential of the solution (MPa)', 22, { fill: '#1F6FA6' });
  o += D.line(ax.X(0), ax.Y(31), ax.X(97.4), ax.Y(31), C.pink, 4, { dash: '9 8' }) + D.line(ax.X(97.4), ax.Y(31), ax.X(97.4), ax.Y(0), C.pink, 4, { dash: '9 8' });
  o += D.series(ax, P, { color: C.leafDark, w: 5, dots: 10 }) + D.circle(ax.X(97.4), ax.Y(31), 0.1, C.pink);
  o += B(ax.X(4), ax.Y(24.5), 'half of', 22, { anchor: 'start', fill: C.pink }) + B(ax.X(4), ax.Y(19), 'the control', 22, { anchor: 'start', fill: C.pink }) + B(ax.X(103), ax.Y(4), 'EC50', 25, { anchor: 'start', fill: C.pink });
  o += D.exampleTag(552, 144 + 10);
  // seedlings
  o += B(804, 54, 'Day 6 roots', 25);
  [[0, 62], [100, 30], [200, 5]].forEach(([c, L], i) => {
    const x = 716 + i * 88; o += D.rect(x - 38, 84, 76, 396, ['#D3E7F1', '#AFD0E3', '#8BB8D3'][i], { r: 12 });
    o += (i < 2 ? D.sprout(x, 200, { species: 'radish', h: [84, 52][i], roots: 0, leaf: [30, 24][i] }) : D.sprout(x, 200, { species: 'radish', stage: 2, h: 26 })) + D.root(x, 198, L * 4, { w: 8, bend: i === 2 ? 1 : 6, hairs: i < 2 });
    o += B(x, 512, c, 26);
  });
  o += D.line(676, 200, 932, 200, C.coir, 4, { dash: '3 9' }) + T(804, 552, 'mM NaCl', 22);
  return D.scene({ title: 'Salt dose-response curve for radish roots', desc: 'Root length falls from 62 to 5 millimeters as salt rises from 0 to 200 millimolar. Half of the control length falls near 97 millimolar, an osmotic potential near minus 0.45 megapascals.', topic: 'water' }, o);
})();
scenes['hs-09-b'] = (() => {
  const S = [[0, 0], [25, 12.5], [50, 25], [100, 50], [150, 75], [200, 100]];
  let o = D.panel(14, 14, 932, 572) + B(480, 58, 'Every beaker ends at 100 mL', 27);
  const bw = 116, bh = 250, by = 116;
  S.forEach(([c, m], i) => {
    const x = 44 + i * 150, full = 200, yb = by + bh - 6, salt = (full * m) / 100;
    o += D.rect(x, by, bw, bh, C.glass, { r: 12, op: 0.45 }) + (m < 100 ? D.rect(x + 5, yb - full, bw - 10, full - salt, C.waterLight) : '') + (m ? D.rect(x + 5, yb - salt, bw - 10, salt, C.purple, { r: 5 }) : '') + D.path(`M${x} ${by} L${x} ${by + bh - 12} Q${x} ${by + bh} ${x + 12} ${by + bh} L${x + bw - 12} ${by + bh} Q${x + bw} ${by + bh} ${x + bw} ${by + bh - 12} L${x + bw} ${by}`, 'none', { stroke: C.soft, sw: 5 });
    o += D.line(x + 5, yb - full, x + bw - 5, yb - full, C.ink, 2.5, { dash: '6 5' });
    if (100 - m) o += B(x + bw / 2, m > 70 ? yb - full + 33 : yb - full + (full - salt) / 2 + 8, 100 - m, 24);
    if (m) o += m < 20 ? B(x + bw / 2, yb - 5, m, 20, { fill: '#fff' }) : B(x + bw / 2, yb - salt / 2 + 9, m, 24, { fill: '#fff' });
    o += B(x + bw / 2, 412, c + ' mM', 25) + T(x + bw / 2, 446, ['0', '0.146', '0.292', '0.584', '0.877', '1.169'][i] + ' g salt', 20);
  });
  o += D.rect(186, 484, 30, 30, C.purple, { r: 5 }) + T(228, 507, 'mL of 200 mM stock', 22, { anchor: 'start' }) + D.rect(514, 484, 30, 30, C.waterLight, { r: 5 }) + T(556, 507, 'mL of distilled water', 22, { anchor: 'start' });
  o += T(480, 562, 'Example: 50 mL × 200 mM = 100 mL × 100 mM', 23);
  return D.scene({ title: 'Dilution series for the salt test', desc: 'Six beakers of 100 milliliters hold 0, 12.5, 25, 50, 75 and 100 milliliters of 200 millimolar stock, topped up with water.', topic: 'water' }, o);
})();

export default scenes;
