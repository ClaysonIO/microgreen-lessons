import * as D from '../draw.mjs';
const { C } = D;
const scenes = {};

scenes['k2-05'] = (() => {
  const x0 = 44, y0 = 44, c = 51, not = new Set([7, 23, 28, 41, 56, 62, 65, 74, 80, 86, 89, 93, 98]);
  let grid = D.rect(x0 - 12, y0 - 12, c * 10 + 24, c * 10 + 24, C.paper, { r: 12 });
  for (let i = 0; i < 100; i++) {
    const x = x0 + (i % 10) * c, y = y0 + Math.floor(i / 10) * c, up = !not.has(i);
    grid += D.rect(x + 2, y + 2, c - 4, c - 4, up ? '#DDEFD0' : '#F1F3F1', { r: 6 });
    grid += up ? D.root(x + 27, y + 20, 23, { w: 3.5, bend: i % 2 ? 4 : -4 }) + D.seed(x + 24, y + 17, 'radish', 0.72) : D.seed(x + 25, y + 25, 'radish', 0.72);
  }
  let right = D.text(770, 96, '87', { size: 92, weight: 700 }) + D.text(770, 134, 'sprouted', { size: 26, weight: 700, fill: C.leafDark });
  for (let i = 0; i < 8; i++) right += D.rect(628, 170 + i * 27, 200, 21, C.leaf, { r: 4 }) + Array.from({ length: 9 }, (_, k) => D.line(648 + k * 20, 172 + i * 27, 648 + k * 20, 189 + i * 27, '#fff', 2)).join('');
  for (let i = 0; i < 7; i++) right += D.rect(870, 170 + i * 27, 21, 21, C.pink, { r: 4 });
  right += D.text(728, 426, '8 tens', { size: 28, weight: 700, fill: C.leafDark }) + D.text(880, 426, '7 ones', { size: 28, weight: 700, fill: C.pink });
  right += D.panel(616, 462, 308, 92) + D.seed(660, 508, 'radish', 1.4) + D.text(692, 500, '13 did not sprout', { size: 23, weight: 700, anchor: 'start' }) + D.text(692, 532, '87 + 13 = 100', { size: 23, anchor: 'start' });
  return D.scene({ title: 'One hundred seeds on a ten-by-ten grid', desc: 'Eighty-seven seeds have sprouted, shown as eight tens and seven ones. Thirteen have not.', topic: 'data' }, grid, right);
})();

/* ---------- helpers for this band ---------- */
// Big opened-bean shape, scar in the top edge. Width about 2*w, height about 1.5*h.
const beanD = (w, h) => `M${-w} 0 C${-w} ${-h} ${-w * 0.35} ${-h} 0 ${-h * 0.62} C${w * 0.35} ${-h} ${w} ${-h * 0.95} ${w} 0 C${w * 0.95} ${h * 1.02} ${-w * 0.95} ${h * 1.02} ${-w} 0Z`;
const T = (x, y, s, o = {}) => D.text(x, y, s, { size: 24, weight: 700, ...o });
const speck = (x, y, w, h, n, f) => { let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; rnd(); return Array.from({ length: n }, (_, i) => f(x + rnd() * w, y + rnd() * h, i)).join(''); };
const clip = (() => { let k = 0; return (shape, inner) => { const id = 'k2c' + ++k; return `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${inner}</g>`; }; })();
// Table top
const table = (y, h = 600 - y) => D.rect(0, y, 960, h, '#E3C79C') + D.rect(0, y, 960, 6, '#C9A671');

scenes['k2-01'] = (() => {
  // left column: outside of the seed
  let left = D.panel(24, 24, 236, 552);
  left += D.seed(142, 100, 'bean', 1.7) + T(142, 168, 'Dry');
  left += D.arrow(142, 186, 142, 232) + D.drop(178, 212, 0.8);
  left += D.g(D.path(beanD(62, 50), '#F3E6C8', { stroke: '#CDB88C', sw: 4 }) + D.ellipse(0, -30, 11, 5, '#A98B57') + D.path('M-46 -6 q8 8 2 18 M-34 -16 q6 7 2 14 M44 -6 q-8 8 -2 18', 'none', { stroke: '#CDB88C', sw: 3 }), { x: 142, y: 296 }) + T(142, 372, 'Soaked');
  left += D.arrow(142, 390, 142, 430);
  left += D.g(D.path(beanD(40, 34), '#FAF3DF', { stroke: '#D9C89D', sw: 3 }), { x: 100, y: 486, rot: -14 }) + D.g(D.path(beanD(40, 34), '#FAF3DF', { stroke: '#D9C89D', sw: 3 }) + D.path('M-2 -20 Q-14 -16 -16 -4', 'none', { stroke: '#D9B84E', sw: 6 }), { x: 184, y: 486, rot: 14 }) + T(142, 554, 'Opened');
  // the big view
  const W = 142, H = 128;
  const half = (inner = '') => D.path(beanD(W, H), '#FBF4E0', { stroke: '#D9C89D', sw: 6 }) + D.path(beanD(W * 0.86, H * 0.84), '#F7ECCB') + inner;
  const baby = D.path('M18 -52 C30 -78 58 -84 74 -66 C80 -58 76 -50 66 -52 C52 -58 42 -50 38 -34 C32 -24 18 -34 18 -52Z', '#FFFDF2', { stroke: '#C9B26A', sw: 4 })
    + D.g(D.path('M0 0 C-30 -10 -52 6 -58 34 C-30 38 -6 24 0 0Z', '#E4DD8A', { stroke: '#B9A84A', sw: 3 }) + D.path('M-6 5 L-44 27 M-20 12 L-26 24 M-30 14 L-40 18', 'none', { stroke: '#B9A84A', sw: 2 }), { x: 26, y: -36 })
    + D.g(D.path('M0 0 C-6 26 8 48 34 52 C36 26 22 6 0 0Z', '#EFE9A4', { stroke: '#B9A84A', sw: 3 }) + D.path('M4 8 L26 42 M12 20 L10 30 M18 28 L28 30', 'none', { stroke: '#B9A84A', sw: 2 }), { x: 24, y: -34 });
  const coat = D.path('M-120 0 C-110 -46 -40 -56 0 -34 C40 -56 104 -46 118 -4 C96 -18 70 6 40 -8 C14 4 -18 -10 -44 4 C-70 -8 -98 10 -120 0Z', '#C9A36A', { stroke: '#9C7740', sw: 4 }) + D.path('M-86 -22 Q-40 -40 0 -20 Q44 -38 84 -22', 'none', { stroke: '#E2C594', sw: 5 });
  let big = D.panel(284, 24, 652, 552, '', { fill: '#FFFFFF' });
  big += D.g(half(), { x: 448, y: 268 }) + D.g(half(D.g(baby, { x: -4, y: 0, s: 1.18 })), { x: 768, y: 268 });
  big += D.g(coat, { x: 470, y: 484 });
  big += T(448, 292, 'food', { size: 34, fill: '#8A6A1F' }) + T(768, 350, 'food', { size: 34, fill: '#8A6A1F' });
  big += T(768, 66, 'baby plant', { size: 32, fill: C.leafDark }) + D.path('M640 96 L640 82 L896 82 L896 96', 'none', { stroke: C.leafDark, sw: 4 });
  big += D.label(700, 122, 'tiny leaves', [752, 226], { anchor: 'middle' }) + D.label(852, 122, 'tiny root', [846, 192], { anchor: 'middle' });
  big += D.label(640, 492, 'seed coat, peeled off', [582, 478], { size: 26 });
  return D.scene({ title: 'Inside a bean seed', desc: 'A dry bean, a soaked bean and an opened bean. In the large view one half holds the baby plant with tiny leaves and a tiny root. Both halves are food. The seed coat has been peeled off.', topic: 'seeds' }, left, big);
})();

scenes['k2-02'] = (() => {
  const mats = {
    Sand: ['#E5C889', (x, y, i) => D.circle(x, y, 2.4 + (i % 3) * 0.5, i % 2 ? '#C29C54' : '#F6E3B5')],
    'Potting mix': ['#4A3426', (x, y, i) => i % 5 === 0 ? D.circle(x, y, 5, '#F2EEE4') : i % 3 === 0 ? D.rect(x, y, 15, 5, '#8A6846', { r: 2 }) : D.circle(x, y, 3.4, '#2F2119')],
    Coir: ['#8A5A33', (x, y, i) => D.path(`M${x} ${y} q8 ${i % 2 ? -9 : 9} 20 ${i % 3 ? 2 : -4}`, 'none', { stroke: i % 2 ? '#C29766' : '#5F3B1E', sw: 2.4 })],
  };
  const o = [['Sand', 0.58, 'A lot drips out'], ['Potting mix', 0.27, 'A little drips out'], ['Coir', 0.22, 'A little drips out']].map(([name, lev, cap], i) => {
    const x = 24 + i * 312, cx = x + 144, [col, f] = mats[name];
    let s = D.panel(x, 24, 288, 552);
    // measuring cup pouring
    s += D.g(D.path('M-44 -26 L36 -26 L30 28 L-36 28Z', C.glass, { stroke: C.soft, sw: 4 }) + D.path('M-40 -2 L33 -2 L29 25 L-34 25Z', C.water, { op: 0.8 }) + D.path('M36 -18 q26 2 20 22 q-6 14 -24 12', 'none', { stroke: C.soft, sw: 5 }), { x: cx - 54, y: 76 });
    s += T(cx + 72, 70, 'same', { size: 22 }) + T(cx + 72, 96, 'water', { size: 22 });
    s += D.arrow(cx - 6, 104, cx - 6, 146, { color: C.water, w: 7 });
    // test cup
    const y0 = 158, d = `M${cx - 84} ${y0} L${cx + 84} ${y0} L${cx + 66} ${y0 + 140} L${cx - 66} ${y0 + 140}Z`;
    s += clip(`<path d="${d}"/>`, D.rect(cx - 90, y0, 180, 145, C.glass) + D.rect(cx - 90, y0 + 34, 180, 110, col) + speck(cx - 84, y0 + 40, 160, 96, name === 'Sand' ? 150 : 90, f));
    s += D.path(d, 'none', { stroke: C.soft, sw: 5 }) + D.rect(cx - 90, y0 - 5, 180, 9, C.soft, { r: 4 });
    // holes and drips
    const n = lev > 0.4 ? [-36, 0, 36] : [0];
    s += [-36, 0, 36].map((k) => D.rect(cx + k - 5, y0 + 136, 10, 8, '#fff')).join('');
    s += n.map((k, j) => D.drop(cx + k, y0 + 164 + (j % 2) * 6, 0.6)).join('');
    // jar
    const jy = 348, jh = 130;
    s += D.jar(cx - 72, jy, { w: 144, h: jh, level: lev });
    s += D.rect(cx - 60, jy + jh + 0, 0, 0);
    return s + T(cx, 516, name, { size: 30 }) + T(cx, 552, cap, { size: 23, weight: 400 });
  }).join('');
  return D.scene({ title: 'Three materials, same water', desc: 'The same amount of water is poured into cups of sand, potting mix and coir. A lot drips through the sand. Only a little drips through the potting mix and the coir.', topic: 'water' }, o);
})();

scenes['k2-03'] = (() => {
  const x0 = 196, dx = 92, X = (d) => x0 + d * dx, lanes = [['Radish', 'radish', 1, 2, '1 to 2 days', '#F9D3DF'], ['Pea', 'pea', 2, 4, '2 to 4 days', '#DDEBC2'], ['Basil', 'basil', 4, 7, '4 to 7 days', '#D3E8E4']];
  let o = T(96, 68, 'START', { size: 24, fill: C.leafDark });
  for (let d = 0; d <= 7; d++) o += D.circle(X(d), 60, 25, d ? C.ink : C.leafDark) + T(X(d), 68, d, { fill: '#fff' });
  o += lanes.map(([name, sp, a, b, cap, tint], i) => {
    const y = 104 + i * 152, h = 138, cy = y + 74;
    let s = D.rect(24, y, 912, h, '#D7A274', { r: 14 }) + D.rect(24, y, 144, h, C.paper, { r: 14 }) + D.rect(150, y, 18, h, C.paper);
    s += D.line(168, y, 168, y + h, C.ink, 5);
    for (let d = 0; d <= 7; d++) s += D.line(X(d), y + 8, X(d), y + h - 8, '#fff', 3, { dash: '4 12', op: 0.8 });
    s += D.rect(X(a) - 32, y + 10, (b - a) * dx + 64, h - 20, tint, { r: 14 });
    s += D.seed(96, y + 50, sp, sp === 'pea' ? 1.25 : sp === 'radish' ? 1.6 : 1.7) + T(96, y + 112, name, { size: 26 });
    const mx = X((a + b) / 2), k = sp === 'basil' ? 0.4 : 0;
    // sprouted seed with root
    s += D.root(mx + 4, y + 44, 44, { w: 7, bend: 7, hairs: false });
    if (sp === 'basil') s += D.ellipse(mx, y + 36, 25, 19, '#C8DCEB', { stroke: '#8FB2CB', sw: 2, op: 0.95 });
    s += D.seed(mx, y + 36, sp, sp === 'pea' ? 1 : 1.5);
    s += T(mx, y + 118, cap, { size: 22 });
    return s;
  }).join('');
  o += T(480, 588, 'Days after planting when the first roots often show', { size: 22 });
  return D.scene({ title: 'A race between three kinds of seed', desc: 'A race track with three lanes marked in days from 0 to 7. Radish roots often show at 1 to 2 days, pea at 2 to 4 days and basil at 4 to 7 days.', topic: 'seeds' }, o);
})();

const tally = (x, y, n, { h = 44, gap = 13, color = C.ink } = {}) => { let o = '', px = x; for (let i = 1; i <= n; i++) { if (i % 5 === 0) { o += D.line(px - gap * 4 - 7, y + h - 4, px - gap + 7, y + 4, color, 5); px += gap * 1.3; } else { o += D.line(px, y, px, y + h, color, 5); px += gap; } } return o; };

scenes['k2-03-b'] = (() => {
  const cols = [['Radish', 'radish', C.pink], ['Pea', 'pea', C.leafDark], ['Basil', 'basil', '#1F6E78']], rows = [['Day 2', [7, 1, 0]], ['Day 4', [9, 6, 2]], ['Day 7', [9, 9, 8]]];
  let o = D.rect(24, 24, 912, 452, C.paper, { r: 18 });
  cols.forEach(([n, sp, c], i) => { const cx = 294 + i * 246; o += D.seed(cx - 62, 72, sp, sp === 'pea' ? 0.95 : 1.4) + T(cx - 30, 81, n, { size: 28, anchor: 'start', fill: c }); });
  rows.forEach(([d, v], r) => { const y = 116 + r * 120; o += D.line(44, y, 916, y, C.line, 3) + T(48, y + 70, d, { size: 28, anchor: 'start' }); v.forEach((n, i) => { const x = 206 + i * 246; o += n ? tally(x, y + 38, n, { color: cols[i][2] }) : ''; o += T(x + 160, y + 72, n, { size: 32 }); }); });
  for (let i = 0; i < 3; i++) o += D.line(178 + i * 246, 44, 178 + i * 246, 456, C.line, 3);
  return D.scene({ title: 'Tally chart of seeds with roots', desc: 'Example data for ten seeds of each kind. Day 2: radish 7, pea 1, basil 0. Day 4: radish 9, pea 6, basil 2. Day 7: radish 9, pea 9, basil 8.', topic: 'seeds', h: 540 }, o, T(48, 516, 'Seeds with roots, out of 10', { anchor: 'start' }), D.exampleTag(856, 508));
})();

scenes['k2-04'] = (() => {
  const ty = 430;
  let o = D.rect(0, 0, 960, ty, '#FFF6DD') + table(ty, 170);
  o += D.windowPane(46, 52, 170, 220);
  o += D.path('M222 70 L222 262 L470 416 L250 416Z', '#FFE27A', { op: 0.45 });
  const plate = (cx) => D.ellipse(cx, ty + 4, 146, 17, '#C5D2CC') + D.ellipse(cx, ty - 4, 146, 17, '#FFFFFF', { stroke: C.metal, sw: 3 }) + D.ellipse(cx, ty - 6, 118, 11, '#DDEBF1');
  const stand = (cx, opt) => Array.from({ length: 6 }, (_, i) => { const x = cx - 88 + i * 35, y = ty - 5 + (i % 2) * 5; return D.path(`M${x} ${y} q10 3 20 0`, 'none', { stroke: C.rootLine, sw: 7 }) + D.path(`M${x} ${y} q10 3 20 0`, 'none', { stroke: '#fff', sw: 4 }) + D.sprout(x, y, { ...opt, h: opt.h * (0.9 + ((i * 3) % 4) * 0.07) }); }).join('');
  o += plate(340) + stand(340, { h: 72, leaf: 30 });
  o += D.box(560, 150, 352, 292, '');
  o += plate(736) + stand(736, { h: 150, leaf: 24, pale: true });
  o += T(736, 206, 'dark box', { fill: '#fff', size: 26 });
  o += D.check(250, 492, 1.1) + T(278, 502, 'Sprouted', { size: 30, anchor: 'start' }) + T(340, 544, 'short and green', { size: 25, weight: 400 });
  o += D.check(646, 492, 1.1) + T(674, 502, 'Sprouted', { size: 30, anchor: 'start' }) + T(736, 544, 'tall and yellow', { size: 25, weight: 400 });
  o += T(400, 96, 'Light', { size: 32 }) + T(736, 124, 'No light', { size: 32 });
  return D.scene({ title: 'Seeds sprout with or without light', desc: 'One plate of radish seeds sits by a window. Another sits inside a dark box. Seeds on both plates have sprouted. The sprouts in the light are short and green. The sprouts in the dark are tall and yellow.', topic: 'light' }, o);
})();

// Bean on a clear cup wall. dir = way the scar points (deg, 0 up). Root starts at the scar and turns down.
const wallBean = (x, y, dir, { s = 1.5, len = 90 } = {}) => {
  const a = (dir * Math.PI) / 180, sx = x + Math.sin(a) * 17 * s, sy = y - Math.cos(a) * 14 * s, ox = Math.sin(a), oy = -Math.cos(a);
  const p1 = [sx + ox * 34, sy + oy * 34]; let d;
  if (dir === 0) d = `M${sx} ${sy} C${sx + 4} ${sy - 44} ${sx + 58} ${sy - 40} ${sx + 58} ${sy + 14} L${sx + 56} ${sy + 14 + len * 0.7}`;
  else if (dir === 180) d = `M${sx} ${sy} q5 ${len * 0.5} -2 ${len}`;
  else d = `M${sx} ${sy} C${p1[0]} ${p1[1]} ${sx + ox * 40} ${sy + 20} ${sx + ox * 38} ${sy + len * 0.95}`;
  return D.path(d, 'none', { stroke: C.rootLine, sw: 13 }) + D.path(d, 'none', { stroke: '#fff', sw: 8.5 }) + D.seed(x, y, 'bean', s, dir);
};
scenes['k2-06'] = (() => {
  let o = '';
  const cup = 'M208 40 L752 40 L708 560 L252 560Z';
  o += D.path(cup, '#FFFFFF', { op: 0.9 }) + D.path('M214 96 L746 96 L709 556 L251 556Z', '#CFE4EE') + speck(262, 118, 430, 420, 26, (x, y, i) => D.path(`M${x} ${y} q14 ${i % 2 ? 9 : -9} 26 2`, 'none', { stroke: '#B5D2E0', sw: 3 }));
  o += D.path(cup, 'none', { stroke: C.soft, sw: 7 }) + D.rect(198, 30, 564, 16, C.soft, { r: 7 });
  o += wallBean(334, 222, 0, { s: 1.9, len: 100 }) + wallBean(600, 190, 180, { s: 1.9, len: 112 }) + wallBean(390, 420, -90, { s: 1.9, len: 92 }) + wallBean(566, 420, 90, { s: 1.9, len: 92 });
  o += T(332, 148, 'scar up', { size: 23 }) + T(600, 140, 'scar down', { size: 23 }) + T(372, 366, 'scar left', { size: 23 }) + T(590, 366, 'scar right', { size: 23 });
  o += D.panel(24, 92, 152, 206) + D.seed(100, 170, 'bean', 2.2) + D.label(100, 124, 'scar', [100, 152], { anchor: 'middle' }) + T(100, 250, 'Look for', { size: 21, weight: 400 }) + T(100, 276, 'the scar.', { size: 21, weight: 400 });
  o += D.panel(784, 92, 152, 372) + T(860, 134, 'Roots', { size: 27 }) + T(860, 166, 'go down', { size: 27 }) + D.arrow(860, 194, 860, 430, { w: 16, head: 46, color: C.coirDark });
  return D.scene({ title: 'Four beans, four ways round, all roots go down', desc: 'A clear cup lined with damp paper towel holds four beans. Their scars point up, down, left and right. Each root comes out near the scar and then turns down.', topic: 'structure' }, o);
})();

scenes['k2-06-b'] = (() => {
  // a cup lying down or standing, bean seedling with root and arched stem
  const seedling = (rootD, stemD, bx, by, rot) => D.path(rootD, 'none', { stroke: C.rootLine, sw: 12 }) + D.path(rootD, 'none', { stroke: '#fff', sw: 8 }) + D.path(stemD, 'none', { stroke: '#A9C77C', sw: 14 }) + D.seed(bx, by, 'bean', 1.5, rot);
  const cupUp = D.path('M-94 -150 L94 -150 L74 150 L-74 150Z', '#E4F0F5', { stroke: C.soft, sw: 6 }) + D.rect(-100, -158, 200, 13, C.pink, { r: 5 });
  const stand = D.g(seedling('M0 6 C4 40 -6 70 2 112', 'M0 6 C-2 -40 4 -88 34 -84 C44 -80 44 -66 38 -52', 38, -46, 200), {});
  const P = (x, n, cap, inner) => D.panel(x, 24, 288, 552) + D.badge(x + 42, 66, n) + T(x + 74, 74, cap[0], { size: 25, anchor: 'start' }) + inner + T(x + 144, 514, cap[1], { size: 23, weight: 400 }) + T(x + 144, 544, cap[2], { size: 23, weight: 400 });
  let o = P(24, 1, ['Growing', 'Root goes down.', 'Stem goes up.'], D.g(cupUp + stand, { x: 168, y: 296 }));
  o += P(336, 2, ['Lay it down', 'Now both point', 'sideways.'], D.g(D.g(cupUp + stand, { rot: 90, s: 0.86 }), { x: 480, y: 300 }) + D.arrow(410, 176, 550, 176, { curve: 34, color: C.pink, w: 7, head: 22 }));
  // after: base geometry rotated, tips re-bent
  const bent = seedling('M0 6 C4 40 -6 58 4 74 C8 92 30 100 62 98', 'M0 6 C-2 -34 -2 -60 -14 -78 C-26 -94 -46 -96 -56 -84 C-60 -76 -58 -66 -52 -58', -50, -52, 160);
  o += P(648, 3, ['Later', 'Root bends down.', 'Stem bends up.'], D.g(D.g(cupUp + bent, { rot: 90, s: 0.86 }), { x: 792, y: 300 }));
  return D.scene({ title: 'Turning the cup', desc: 'Three pictures. First, a bean in a standing cup with its root down and stem up. Second, the cup is laid on its side so both point sideways. Third, the root tip has bent down and the stem has bent up again.', topic: 'structure' }, o);
})();

scenes['k2-07'] = (() => {
  const cx = [382, 750], ry = [110, 354], cw = 348, ch = 226;
  let o = '';
  // column heads
  o += D.sun(300, 58, 21, { rays: 10 }) + T(346, 68, 'Light', { size: 32, anchor: 'start' });
  o += D.box(618, 26, 62, 60, '') + T(698, 68, 'No light', { size: 32, anchor: 'start' });
  // row heads
  o += D.drop(104, 190, 2.3) + T(104, 270, 'Water', { size: 28 });
  o += D.drop(104, 434, 2.3, '#C9D6D1') + D.line(66, 478, 142, 394, C.red, 9) + T(104, 516, 'No water', { size: 28 });
  const cellAt = (i, j, opt, cap, sub) => {
    const x = cx[i] - cw / 2, y = ry[j], dark = i === 1;
    let s = D.rect(x, y, cw, ch, dark ? '#3A3F3D' : '#FFFFFF', { r: 18 });
    s += D.cup(x + 24, y + 124, { w: 136, h: 86, fillH: 68, medium: j ? '#B98A5B' : '#6B4324', plants: { species: 'radish', stage: 3, jitter: 0.2, ...opt }, n: opt.n || 4 });
    const col = dark ? '#FFFFFF' : C.ink;
    return s + T(x + 256, y + 104, cap, { size: 28, fill: col }) + T(x + 256, y + 142, sub, { size: 28, fill: col });
  };
  o += cellAt(0, 0, { h: 84, leaf: 30 }, 'green,', 'standing');
  o += cellAt(1, 0, { h: 112, pale: true, leaf: 22, n: 5, jitter: 0.1 }, 'yellow,', 'tall');
  o += cellAt(0, 1, { h: 74, wilt: true, n: 4, leaf: 20 }, 'dry,', 'droopy');
  o += cellAt(1, 1, { h: 92, wilt: true, pale: true, leaf: 17, n: 4 }, 'yellow,', 'droopy');
  return D.scene({ title: 'Four cups of radish sprouts', desc: 'A two by two grid. Light and water: green and standing. No light, with water: yellow and tall. Light, no water: dry and droopy. No light and no water: yellow and droopy.', topic: 'light' }, o);
})();

const spoonIcon = (x, y, s = 1, full = true) => D.g(D.rect(-4, -2, 8, 44, C.metal, { r: 4 }) + D.ellipse(0, -14, 14, 18, C.metal) + (full ? D.ellipse(0, -14, 9, 12, C.water) : D.ellipse(0, -14, 9, 12, '#DDE5E2')), { x, y, s });
scenes['k2-08'] = (() => {
  const data = [[0, 'Too dry', C.red], [1, 'Close', C.sunDeep], [3, 'Best here', C.leafDark], [8, 'Too wet', C.red]];
  let o = '';
  data.forEach(([n, cap, col], i) => {
    const x = 24 + i * 231, w = 219, cx = x + w / 2;
    o += D.panel(x, 24, w, 552);
    o += T(cx, 78, n, { size: 50 });
    if (!n) o += spoonIcon(cx, 150, 1.1, false);
    else { const cols = n > 4 ? 4 : n; for (let k = 0; k < n; k++) o += spoonIcon(cx + ((k % cols) - (cols - 1) / 2) * 46, n > 4 ? 122 + Math.floor(k / 4) * 66 : 150, n > 4 ? 0.8 : 1.1); }
    // cup 150 wide
    const px = cx - 78, y0 = 336, H = 150, top = 368, d = `M${px + 3} ${y0} L${px + 153} ${y0} L${px + 141} ${y0 + H} L${px + 15} ${y0 + H}Z`;
    const med = ['#C39A6C', '#8F5E36', '#6B4324', '#4A2D17'][i];
    const plant = [{ h: 84, wilt: true, brown: true, leaf: 24 }, { h: 74, leaf: 28 }, { h: 122, leaf: 40 }, { h: 88, wilt: true, pale: true, leaf: 26 }][i];
    o += D.row(px + 18, top + 6, 120, 4, { ...plant, jitter: 0.16 }).replaceAll('#F2E58F', '#D9C544').replaceAll('#FBF6D3', '#E6DA9A');
    o += clip(`<path d="${d}"/>`, D.rect(px, top, 160, 130, med) + (i === 0 ? D.path(`M${px + 40} ${top} l8 26 l-6 22 M${px + 104} ${top} l-10 20 l9 26`, 'none', { stroke: '#7A5630', sw: 4 }) : '') + (i === 3 ? D.rect(px, top - 18, 160, 136, C.water, { op: 0.5 }) + D.line(px, top - 18, px + 160, top - 18, C.water, 5) : ''));
    o += D.path(d, C.glass, { op: 0.25 }) + D.path(`M${px} ${y0} L${px + 15} ${y0 + H} L${px + 141} ${y0 + H} L${px + 156} ${y0}`, 'none', { stroke: C.soft, sw: 5 }) + D.line(px - 4, y0, px + 160, y0, C.glass, 0);
    o += T(cx, 546, cap, { size: 30, fill: col });
  });
  return D.scene({ title: 'Four amounts of water', desc: 'Four cups of radish sprouts get 0, 1, 3 and 8 spoonfuls of water a day. With 0 the soil is cracked and the plants droop. With 1 they are short and green. With 3 they are tall and green. With 8 there is a puddle on top and the plants are yellow and droopy.', topic: 'water' }, o);
})();

scenes['k2-08-b'] = (() => {
  const ax = D.axes(120, 40, 800, 440, { xr: [0, 4], yr: [0, 10], yTicks: Array.from({ length: 11 }, (_, i) => i), xTicks: [[0.5, '0'], [1.5, '1'], [2.5, '3'], [3.5, '8']], xLabel: 'Spoonfuls of water each day', yLabel: 'Sprouts standing up', size: 24 });
  const items = [[0.5, 1, C.red], [1.5, 7, C.sun], [2.5, 9, C.leaf], [3.5, 4, C.water]];
  return D.scene({ title: 'Bar graph of sprouts standing up on day 8', desc: 'Example data out of ten sprouts. 0 spoonfuls: 1 standing. 1 spoonful: 7. 3 spoonfuls: 9. 8 spoonfuls: 4.', topic: 'water', h: 580 }, D.panel(24, 20, 912, 540), ax.svg, items.map(([x, v, c]) => D.rect(ax.X(x) - 60, ax.Y(v), 120, ax.Y(0) - ax.Y(v), c, { r: 4 }) + Array.from({ length: v - 1 }, (_, k) => D.line(ax.X(x) - 60, ax.Y(k + 1), ax.X(x) + 60, ax.Y(k + 1), '#fff', 2)).join('') + T(ax.X(x), ax.Y(v) - 10, v, { size: 28 })).join(''), D.exampleTag(212, 66));
})();

const sideWindow = (x, y, w, h) => D.path(`M${x + w} ${y + 10} L${x + w + 150} ${y + h * 0.55} L${x + w + 150} ${y + h} L${x + w} ${y + h - 10}Z`, '#FFE27A', { op: 0.5 }) + D.rect(x, y, w, h, '#BFE3F5') + D.sun(x + w / 2, y + h * 0.27, w * 0.2, { rays: 10 }) + D.rect(x, y, w, h, 'none', { stroke: '#D8C9A8', sw: 8, r: 3 }) + D.line(x, y + h / 2, x + w, y + h / 2, '#D8C9A8', 6);
// tray with an arrow sticker on its side
const arrowTray = (x, y, w, lean, dir, { h = 90, n = 7, bend = 0 } = {}) => {
  let p = '';
  for (let i = 0; i < n; i++) {
    const px = x + 30 + ((w - 60) * i) / (n - 1), hh = h * (0.94 + ((i * 5) % 3) * 0.05);
    if (!bend) p += D.sprout(px, y + 6, { h: hh, lean, leaf: h > 100 ? 38 : 28 });
    else { // lower stem still tilted right, top has bent back left
      const d = `M0 0 C2 ${-hh * 0.3} 22 ${-hh * 0.4} 24 ${-hh * 0.58} C26 ${-hh * 0.8} 10 ${-hh * 0.9} -10 ${-hh}`;
      p += D.g(D.path(d, 'none', { stroke: C.pink, sw: 5.6 }) + D.g(D.sprout(0, 0, { h: 6, leaf: 28 }), { x: -10, y: -hh + 4, rot: -44 }), { x: px, y: y + 6 });
    }
  }
  return p + D.tray(x, y, w, { h: 58 }) + D.arrow(x + w / 2 - dir * 46, y + 38, x + w / 2 + dir * 46, y + 38, { color: C.sun, w: 10, head: 26 });
};
scenes['k2-09'] = (() => {
  let o = D.panel(24, 24, 426, 552) + D.badge(62, 64, 1) + T(96, 73, 'Sprouts lean to the light', { size: 25, anchor: 'start' });
  o += sideWindow(46, 116, 100, 300) + clip('<rect x="24" y="24" width="426" height="552" rx="18"/>', D.rect(24, 498, 426, 78, '#E3C79C') + D.rect(24, 494, 426, 7, '#C9A671'));
  o += arrowTray(176, 438, 254, -46, -1, { h: 150, n: 6 });
  o += D.panel(474, 24, 462, 264) + D.badge(512, 64, 2) + T(546, 73, 'Turn the tray around', { size: 25, anchor: 'start' });
  o += sideWindow(494, 104, 70, 150) + arrowTray(610, 208, 236, 34, 1, { h: 84, n: 6 });
  o += D.arrow(884, 246, 884, 150, { curve: -26, color: C.pink, w: 8, head: 24 });
  o += D.panel(474, 312, 462, 264) + D.badge(512, 352, 3) + T(546, 361, 'Later: they lean back', { size: 25, anchor: 'start' });
  o += sideWindow(494, 392, 70, 150) + arrowTray(610, 496, 236, 0, 1, { h: 88, n: 6, bend: 1 });
  return D.scene({ title: 'Turning a tray of sprouts by a window', desc: 'One: sprouts in a tray lean left toward a window. An arrow on the tray points at the window. Two: the tray is turned around, so the arrow and sprouts point away from the window. Three: later, the arrow still points away but the tops have bent back toward the window.', topic: 'light' }, o);
})();

scenes['k2-10'] = (() => {
  const rows = [['Clear plastic', 'Most light', 'gets through', 1], ['Wax paper', 'Some light', 'gets through', 0.45], ['Cardboard', 'No light', 'gets through', 0]];
  const o = rows.map(([m, a, b, k], i) => {
    const y = 20 + i * 190, cy = y + 90, sx = 420;
    let s = D.rect(24, y, 912, 180, '#2E3A44', { r: 18 });
    s += D.path(`M190 ${cy - 22} L${sx} ${cy - 50} L${sx} ${cy + 50} L190 ${cy + 22}Z`, '#FFE27A', { op: 0.85 });
    if (k === 1) s += D.path(`M${sx} ${cy - 50} L650 ${cy - 78} L650 ${cy + 78} L${sx} ${cy + 50}Z`, '#FFE27A', { op: 0.8 });
    if (k > 0 && k < 1) s += [0.12, 0.12, 0.12].map((op, j) => D.path(`M${sx} ${cy - 50 + j * 8} L650 ${cy - 80 + j * 18} L650 ${cy + 80 - j * 18} L${sx} ${cy + 50 - j * 8}Z`, '#FFE27A', { op })).join('');
    s += D.flashlight(130, cy, { s: 1.05, beam: 0 });
    // sheet
    if (k === 1) s += D.rect(sx - 8, cy - 74, 16, 148, '#DFF3FA', { r: 3, stroke: '#FFFFFF', sw: 3, op: 0.8 });
    else if (k) s += D.rect(sx - 8, cy - 74, 16, 148, '#F4EFDD', { r: 3, stroke: '#D8CFAE', sw: 2 });
    else s += D.rect(sx - 10, cy - 74, 20, 148, C.card, { r: 2, stroke: C.cardDark, sw: 3 });
    // wall
    s += D.rect(650, y + 10, 262, 160, k === 1 ? '#FFF3B8' : k ? '#8C8A6E' : '#46525B', { r: 10 });
    const col = k === 1 ? C.ink : '#FFFFFF';
    s += T(781, cy - 2, a, { size: 29, fill: col }) + T(781, cy + 32, b, { size: 24, fill: col });
    s += T(130, y + 38, m, { size: 26, fill: '#FFFFFF' });
    return s;
  }).join('');
  return D.scene({ title: 'What lets the light through', desc: 'A flashlight shines at three sheets. Most of the light goes through clear plastic, some goes through wax paper, and none goes through cardboard.', topic: 'light' }, o);
})();

scenes['k2-10-b'] = (() => {
  const items = [['Clear plastic', { h: 88 }, 3, 'green'], ['Wax paper', { h: 104 }, 2, 'green, often taller'], ['Cardboard', { h: 140, pale: true, leaf: 26 }, 0, 'yellow and tallest']];
  const o = items.map(([m, p, rays, cap], i) => {
    const x = 24 + i * 312, cx = x + 144;
    let s = D.panel(x, 24, 288, 512);
    s += T(cx, 66, m, { size: 27 });
    for (let k = 0; k < 3; k++) s += D.arrow(cx - 60 + k * 60, 86, cx - 60 + k * 60, 148, { color: C.sun, w: 10, head: 24 });
    // tub
    const px = cx - 104, y0 = 172;
    s += D.path(`M${px} ${y0} L${px + 208} ${y0} L${px + 192} ${y0 + 284} L${px + 16} ${y0 + 284}Z`, i === 2 ? '#565E5C' : i === 1 ? '#FBF6E4' : '#FFF9DC');
    for (let k = 0; k < rays; k++) { const ax = cx - (rays - 1) * 30 + k * 60; s += D.arrow(ax, y0 + 10, ax, y0 + (i ? 46 : 62), { color: C.sun, w: i ? 6 : 10, head: i ? 17 : 24 }); }
    s += clip(`<path d="M${px} ${y0} L${px + 208} ${y0} L${px + 192} ${y0 + 284} L${px + 16} ${y0 + 284}Z"/>`, D.row(px + 32, y0 + 226, 144, 5, { leaf: 32, ...p, jitter: 0.14 }));
    s += D.path(`M${px + 13} ${y0 + 222} L${px + 195} ${y0 + 222} L${px + 192} ${y0 + 284} L${px + 16} ${y0 + 284}Z`, C.coir);
    s += D.path(`M${px} ${y0} L${px + 16} ${y0 + 284} L${px + 192} ${y0 + 284} L${px + 208} ${y0}`, 'none', { stroke: '#7D8B99', sw: 13 });
    s += D.rect(px - 12, y0 - 10, 232, i === 2 ? 14 : 9, i === 2 ? C.card : i ? '#E9E0BE' : '#BFE0EC', { r: 4, stroke: i === 2 ? C.cardDark : C.soft, sw: 2 });
    return s + T(cx, 506, cap, { size: 25 });
  }).join('');
  return D.scene({ title: 'Sprouts under three lids', desc: 'Cut-away tubs with solid sides. Under the clear lid the sprouts are green. Under wax paper they are green and often taller. Under cardboard they are yellow and tallest.', topic: 'light', h: 560 }, o);
})();

scenes['k2-11'] = (() => {
  let o = table(520, 80);
  // glass with celery
  const glass = (x, y, w, h, lvl, inside) => D.rect(x, y, w, h, C.glass, { r: 10, op: 0.45 }) + inside + D.rect(x + 4, y + h - lvl, w - 8, lvl - 4, C.water, { r: 8, op: 0.55 }) + D.path(`M${x} ${y} L${x} ${y + h - 10} Q${x} ${y + h} ${x + 10} ${y + h} L${x + w - 10} ${y + h} Q${x + w} ${y + h} ${x + w} ${y + h - 10} L${x + w} ${y}`, 'none', { stroke: C.soft, sw: 5 });
  const cel = D.trueLeaf(214, 178, 100, -140, C.leaf) + D.trueLeaf(250, 178, 100, -42, C.leaf) + D.trueLeaf(232, 160, 116, -90, C.leafDark)
    + D.path('M184 506 C190 380 192 270 206 160 L258 160 C272 270 276 380 284 506Z', '#C8E08E', { stroke: '#94B65A', sw: 4 })
    + [0.14, 0.32, 0.5, 0.68, 0.86].map((f) => { const xb = 184 + 100 * f, xt = 206 + 52 * f; return D.path(`M${xb} 504 C${xb + (xt - xb) * 0.2} 380 ${xb + (xt - xb) * 0.45} 270 ${xt} 164`, 'none', { stroke: C.water, sw: 6 }); }).join('')
    + D.path('M218 158 L190 110 M246 158 L276 112 M232 158 L232 84', 'none', { stroke: C.water, sw: 4 });
  o += glass(140, 330, 188, 192, 96, cel);
  // pea shoots
  const pea = (x, h, lean) => D.sprout(x, 510, { species: 'pea', h, lean }) + D.path(`M${x} 510 C${x} ${510 - h * 0.5} ${x + lean} ${510 - h * 0.6} ${x + lean} ${510 - h}`, 'none', { stroke: C.water, sw: 4 });
  o += glass(396, 392, 116, 130, 72, pea(434, 262, -18) + pea(470, 224, 22));
  o += T(234, 566, 'celery', { size: 28 }) + T(454, 566, 'pea shoots', { size: 28 });
  o += D.arrow(78, 490, 78, 300, { color: C.water, w: 14, head: 40 }) + T(78, 240, 'Color', { size: 25 }) + T(78, 270, 'goes up', { size: 25 });
  // cut face
  const dots = Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.0 - i / 8) , r = 102; return D.circle(Math.cos(a) * r * 1.02, 8 + Math.sin(a) * r * 0.72 - 30, 9, C.water, { stroke: '#1C6FA6', sw: 3 }); }).join('');
  const face = D.path('M-128 -46 C-124 92 124 92 128 -46 C112 -62 92 -54 86 -40 C60 24 -60 24 -86 -40 C-92 -54 -112 -62 -128 -46Z', '#D7EBA4', { stroke: '#94B65A', sw: 6 }) + dots;
  o += D.lens(744, 238, 172, D.g(face, { y: 10, s: 1.12 }), { handle: 118 });
  o += T(744, 176, 'cut across', { size: 26 });
  o += D.label(820, 566, 'tubes', null, { size: 28, anchor: 'middle' }) + D.line(820, 540, 789, 299, C.ink, 3) + D.circle(789, 299, 5, C.ink);
  return D.scene({ title: 'Colored water climbs stems', desc: 'A celery stalk and two pea shoots stand in blue water. Blue lines run up to the leaves. A magnified cut end of the celery shows a curved shape with a row of blue dots, which are the tubes.', topic: 'water' }, o);
})();

scenes['k2-12'] = (() => {
  const soil = (x, y, w, h) => D.path(`M${x} ${y + 5} Q${x + w / 4} ${y - 4} ${x + w / 2} ${y + 1} T${x + w} ${y + 3} L${x + w} ${y + h} L${x} ${y + h}Z`, C.coir) + speck(x + 8, y + 14, w - 30, h - 24, Math.round(w * h / 1100), (a, b, i) => D.path(`M${a} ${b} q8 ${i % 2 ? -7 : 7} 18 0`, 'none', { stroke: i % 2 ? '#C29766' : '#5F3B1E', sw: 2.4 }));
  const Y = 484, px = 58;
  let o = clip('<rect x="24" y="24" width="560" height="552" rx="18"/>', D.rect(24, 24, 560, 552, '#fff') + D.sprout(262, Y + 2, { h: px * 6, leaf: 82, roots: 70 }) + soil(24, Y, 560, 100));
  o += D.root(262, Y + 4, 70, { w: 7 });
  o += D.ruler(104, Y, 7, { px, w: 74, unit: '' }) + T(141, 50, 'cm', { size: 22 });
  o += D.line(178, Y, 420, Y, C.pink, 5, { dash: '3 11' }) + D.line(178, Y - 6 * px, 420, Y - 6 * px, C.pink, 5, { dash: '3 11' });
  o += T(396, Y - 6 * px - 14 + 44, 'Stop', { size: 28, anchor: 'start' }) + T(396, Y - 6 * px + 58, 'where the', { size: 22, anchor: 'start', weight: 400 }) + T(396, Y - 6 * px + 84, 'leaves join', { size: 22, anchor: 'start', weight: 400 });
  o += T(396, Y - 46, 'Start', { size: 28, anchor: 'start' }) + T(396, Y - 18, 'at the soil, 0', { size: 22, anchor: 'start', weight: 400 });
  o += D.arrow(334, Y - 8, 334, Y - 6 * px + 8, { color: C.leafDark, w: 7, head: 24 }) + D.pill(438, 316, '6 cm', { fill: C.leafDark, size: 34 });
  const bad = (y, cap, inner) => clip(`<rect x="608" y="${y}" width="328" height="264" rx="18"/>`, D.rect(608, y, 328, 264, '#fff') + inner) + D.cross(640, y + 34, 1) + T(664, y + 42, cap, { size: 23, anchor: 'start' });
  o += bad(24, 'Ruler in the soil', D.sprout(796, 236, { h: 116, leaf: 40 }) + D.rect(608, 234, 340, 60, C.coir) + clip('<rect x="640" y="60" width="140" height="174"/>', D.ruler(690, 274, 6, { px: 27, w: 46, unit: '' })) + D.path('M690 238 L690 274 L736 274 L736 238', 'none', { stroke: '#F6D77C', sw: 3, dash: '6 7' }));
  o += bad(312, 'Ruler tilted', D.sprout(806, 526, { h: 116, leaf: 40 }) + D.g(D.ruler(-23, 0, 5, { px: 27, w: 46, unit: '' }), { x: 704, y: 520, rot: 22 }) + D.rect(608, 524, 340, 60, C.coir));
  return D.scene({ title: 'How to measure a sprout', desc: 'A ruler stands beside a sprout. Zero is at the soil line. The measurement stops where the leaves join the stem, at 6 centimeters. Two crossed-out pictures show a ruler pushed into the soil and a tilted ruler.', topic: 'data' }, o);
})();

scenes['k2-12-b'] = D.scene({ title: 'Line plot of ten sprout heights', desc: 'Example data. Two sprouts are 4 centimeters tall, three are 5, three are 6, one is 7 and one is 8.', topic: 'data', h: 480 }, D.panel(24, 24, 912, 432), T(480, 74, 'Our ten sprouts', { size: 30 }), D.linePlot(70, 350, 820, { 4: 2, 5: 3, 6: 3, 7: 1, 8: 1 }, { range: [2, 10], size: 26, mark: 66, labelText: 'Height in centimeters' }), D.exampleTag(850, 66));

const bigRadish = (x, y, { h = 200, L = 100, TL = 0, sw = 13, lean = 0 } = {}) => D.g((TL ? D.trueLeaf(-4, -h, TL, -118, C.leafDark) + D.trueLeaf(4, -h, TL * 0.92, -58, C.leafDark) : '') + D.path(`M0 0 C0 ${-h * 0.5} ${lean} ${-h * 0.6} ${lean} ${-h}`, 'none', { stroke: C.pink, sw }) + D.g(D.sprout(0, 0, { h: 8, leaf: L }), { y: -h + 8 }), { x, y });
scenes['k2-13'] = (() => {
  let o = D.panel(24, 24, 280, 552) + D.panel(656, 24, 280, 552);
  const soil = D.path('M316 540 Q400 520 480 530 T644 536 L644 576 L316 576Z', C.coir);
  o += D.root(480, 530, 40, { w: 8 }) + bigRadish(480, 534, { h: 210, L: 104, TL: 190, sw: 15 }) + soil;
  // enlarged leaves
  o += T(164, 72, 'Seed leaves', { size: 30, fill: C.leafDark }) + T(164, 106, 'come first', { size: 25, weight: 400 });
  o += D.g(D.g(D.sprout(0, 0, { h: 4, leaf: 1 }), { op: 0 }) + heartLeaf(210, 122), { x: 164, y: 372, rot: -90 }) + D.line(164, 372, 164, 404, C.pink, 13);
  o += T(164, 462, 'smooth edge', { size: 25 }) + T(164, 500, 'heart shape', { size: 25 }) + T(164, 538, '2 of them', { size: 25 });
  o += T(796, 72, 'True leaves', { size: 30, fill: C.leafDark }) + T(796, 106, 'come next', { size: 25, weight: 400 });
  o += D.trueLeaf(796, 402, 274, -90, C.leafDark) + D.line(796, 404, 796, 318, C.leafDark, 10);
  o += [[-46, -210], [40, -214], [-70, -160], [72, -166], [-20, -236], [24, -150]].map(([a, b]) => D.line(796 + a, 402 + b, 796 + a + 5, 402 + b - 13, '#CFE8B4', 2.5)).join('');
  o += T(796, 462, 'bumpy edge', { size: 25 }) + T(796, 500, 'often hairy', { size: 25 }) + T(796, 538, 'more keep coming', { size: 25 });
  o += D.arrow(312, 236, 372, 280, { w: 5, head: 18 }) + D.arrow(648, 196, 594, 206, { w: 5, head: 18 });
  return D.scene({ title: 'Two kinds of leaves on one radish plant', desc: 'A young radish plant has two smooth heart-shaped seed leaves low on the stem and two bumpy-edged true leaves above them. Each kind of leaf is shown larger at the side.', topic: 'structure' }, o);
})();
function heartLeaf(L, W) { return D.path(`M0 0 C${L * 0.18} ${-W * 0.95} ${L * 0.85} ${-W * 1.05} ${L} ${-W * 0.42} Q${L * 1.04} ${-W * 0.12} ${L * 0.86} 0 Q${L * 1.04} ${W * 0.12} ${L} ${W * 0.42} C${L * 0.85} ${W * 1.05} ${L * 0.18} ${W * 0.95} 0 0Z`, C.leafLight) + D.path(`M10 0 L${L * 0.72} 0`, 'none', { stroke: '#CFE8B4', sw: 7 }); }

scenes['k2-13-b'] = (() => {
  const gy = 400; let o = D.panel(24, 24, 912, 492);
  o += D.path(`M24 ${gy} L936 ${gy} L936 ${gy + 40} L24 ${gy + 40}Z`, C.coir);
  o += D.sprout(120, gy + 4, { stage: 2, h: 60 }) + bigRadish(300, gy + 4, { h: 92, L: 48, sw: 8 }) + bigRadish(500, gy + 4, { h: 104, L: 50, TL: 88, sw: 9 });
  const gr = [[-150, 180], [-124, 230], [-98, 262], [-72, 258], [-48, 224], [-26, 174]].map(([a, L], i) => D.trueLeaf(0, 0, L, a, i % 2 ? C.leaf : C.leafDark)).join('');
  o += D.g(gr, { x: 780, y: gy - 14, s: 0.86 }) + D.g(D.path(`M742 ${gy - 18} Q766 ${gy - 34} 790 ${gy - 18} C806 ${gy + 2} 792 ${gy + 30} 766 ${gy + 36} C740 ${gy + 30} 726 ${gy + 2} 742 ${gy - 18}Z`, C.pink), { x: 14 });
  [[120, 'sprouting'], [300, 'seed leaves'], [500, 'first true leaves'], [780, 'grown radish']].forEach(([x, t]) => { o += T(x, 486, t, { size: 24 }); });
  o += D.arrow(170, 330, 226, 330) + D.arrow(366, 330, 416, 330) + D.arrow(580, 330, 632, 330);
  return D.scene({ title: 'From sprout to grown radish', desc: 'Four stages in a row: a sprouting radish, a seedling with two seed leaves, a seedling with first true leaves, and a grown radish plant with many bumpy leaves and a pink root.', topic: 'structure', h: 540 }, o);
})();

scenes['k2-14'] = (() => {
  let o = D.panel(24, 24, 722, 552) + D.panel(770, 24, 166, 552, '', { fill: '#FFF3CF' });
  o += T(385, 74, 'Six radish sprouts from one packet', { size: 29 });
  o += D.rect(44, 398, 682, 30, C.coir, { r: 6 }) + D.rect(786, 398, 134, 30, C.coir, { r: 6 });
  const list = [['tall', { h: 246, leaf: 46 }], ['short', { h: 108, leaf: 44 }], ['leans', { h: 176, lean: 34, leaf: 44 }], ['pale stem', { h: 184, leaf: 46, tone: 'green' }], ['big leaves', { h: 170, leaf: 62 }], ['tiny leaves', { h: 186, leaf: 29 }]];
  list.forEach(([t, opt], i) => { const x = 104 + i * 113 - (i === 2 ? 12 : 0); o += D.sprout(x, 402, opt) + T(104 + i * 113, 462, t, { size: 20 }); });
  o += D.rect(44, 486, 682, 70, '#E6F2DF', { r: 14 }) + D.check(84, 521, 1) + T(112, 530, 'Same pattern: 2 heart-shaped seed leaves', { size: 27, anchor: 'start' });
  o += T(853, 74, 'A pea', { size: 29 }) + D.sprout(850, 402, { species: 'pea', h: 238, leaf: 0.78 });
  o += T(853, 462, 'many leaves', { size: 20 }) + T(853, 514, 'Different', { size: 25 }) + T(853, 544, 'pattern', { size: 25 });
  return D.scene({ title: 'Same family, not twins', desc: 'Six radish seedlings from one packet. One is tall, one short, one leans, one has a pale stem, one has big leaves and one has tiny leaves. All have two heart-shaped seed leaves. A pea seedling beside them has many small leaves and a curly tendril.', topic: 'structure' }, o);
})();

scenes['k2-15'] = (() => {
  let o = table(470, 130);
  // covered tray
  const dome = 'M66 424 L92 150 Q96 118 128 118 L452 118 Q484 118 488 150 L514 424Z';
  o += D.path(dome, '#EAF6FB');
  o += D.tray(80, 408, 420, { h: 66, n: 11, plantH: 78, jitter: 0.18, medium: '#6B4324' });
  o += D.path(dome, C.glass, { op: 0.28 }) + D.path(dome, 'none', { stroke: C.soft, sw: 7 }) + D.path('M116 168 L108 300', 'none', { stroke: '#fff', sw: 9, op: 0.8 });
  o += Array.from({ length: 9 }, (_, i) => D.drop(136 + i * 38.5, 146 + (i % 3) * 5, 0.52 + (i % 2) * 0.12)).join('');
  o += [170, 290, 410].map((x) => D.path(`M${x} 304 q-14 -16 0 -32 t0 -32`, 'none', { stroke: '#6FB7DF', sw: 7 }) + D.path(`M${x - 13} 246 L${x} 222 L${x + 13} 246`, 'none', { stroke: '#6FB7DF', sw: 7 })).join('');
  o += [230, 350].map((x) => D.drop(x, 218, 0.85) + D.arrow(x, 246, x, 296, { color: C.water, w: 5, head: 18 })).join('');
  o += T(290, 70, 'Clear cover', { size: 34 }) + T(290, 102, 'keeps water in', { size: 25, weight: 400 });
  o += D.check(230, 530, 1.1) + T(258, 540, 'still damp', { size: 30, anchor: 'start' });
  // uncovered
  o += D.tray(600, 408, 320, { h: 66, medium: '#C9A47A' }) + D.sprout(664, 414, { h: 40, wilt: true, leaf: 18 }) + D.sprout(858, 414, { h: 48, wilt: true, leaf: 20 }) + D.sprout(760, 414, { stage: 2, h: 32 });
  o += [700, 730, 800, 830].map((x) => D.seed(x, 409, 'radish', 0.5)).join('');
  o += [640, 710, 780, 850].map((x, i) => D.path(`M${x} 370 q-16 -20 0 -40 t0 -40 t0 -40 t0 -40`, 'none', { stroke: '#8CC7E8', sw: 7, op: 1 }) + D.path(`M${x - 14} 224 L${x} 196 L${x + 14} 224`, 'none', { stroke: '#8CC7E8', sw: 7 })).join('');
  o += T(760, 70, 'No cover', { size: 34 }) + T(760, 102, 'water floats away', { size: 25, weight: 400 });
  o += D.cross(700, 530, 1.1) + T(728, 540, 'dries out', { size: 30, anchor: 'start' });
  return D.scene({ title: 'Why a cover keeps seeds damp', desc: 'Left: a tray under a clear cover. Water rises from the damp bed, makes drops on the cover and falls back. The bed is still damp and full of sprouts. Right: a tray with no cover. Water floats away into the room and the bed dries out with few sprouts.', topic: 'engineering' }, o);
})();

scenes['k2-16'] = (() => {
  const kinds = [
    ['1 big hole', 'Digs a hole', C.red, [0], 26, 4, (u) => -58 * Math.exp(-((u / 34) ** 2)) + 16 * Math.exp(-(((Math.abs(u) - 62) / 18) ** 2))],
    ['5 medium holes', 'Moves some seeds', C.sunDeep, [-48, -24, 0, 24, 48], 7, 3, (u) => -9 * Math.max(0, Math.cos(u / 3.82)) * (Math.abs(u) < 58 ? 1 : 0)],
    ['Many tiny holes', 'Seeds stay put', C.leafDark, [-56, -44, -32, -20, -8, 4, 16, 28, 40, 52], 0, 0, () => 0],
  ];
  const o = kinds.map(([name, cap, col, hs, sw, , f], i) => {
    const x = 24 + i * 312, cx = x + 144, sy = 440;
    let s = D.panel(x, 24, 288, 552) + T(cx, 68, name, { size: 27 });
    // cup
    const d = `M${cx - 82} 92 L${cx + 82} 92 L${cx + 66} 218 L${cx - 66} 218Z`;
    s += clip(`<path d="${d}"/>`, D.rect(cx - 90, 92, 180, 130, C.glass, { op: 0.6 }) + D.rect(cx - 90, 134, 180, 90, C.water, { op: 0.8 })) + D.path(`M${cx - 82} 92 L${cx - 66} 218 L${cx + 66} 218 L${cx + 82} 92`, 'none', { stroke: C.soft, sw: 6 }) + D.rect(cx - 88, 88, 176, 9, C.soft, { r: 4 });
    // sand
    let top = ''; for (let u = -120; u <= 120; u += 3) top += `L${cx + u} ${sy - f(u)} `;
    const sand = `M${cx - 120} 500 ${top} L${cx + 120} 500Z`;
    // water
    if (i === 0) s += D.rect(cx - 13, 214, 26, 8, C.water) + D.path(`M${cx - 13} 218 L${cx + 13} 218 L${cx + 10} 494 L${cx - 10} 494Z`, C.water);
    else s += hs.map((h, k) => D.rect(cx + h - (i === 1 ? 4 : 1.8), 214, i === 1 ? 8 : 3.6, 8, C.waterLight) + D.line(cx + h, 226, cx + h, sy - 6, C.water, i === 1 ? 6 : 3, { dash: i === 1 ? '22 10' : `2 ${11 + (k % 3)}` })).join('');
    s += D.path(sand, '#E5C889') + clip(`<path d="${sand}"/>`, speck(cx - 118, 400, 236, 98, 130, (a, b, k) => D.circle(a, b, 2.2, k % 2 ? '#C29C54' : '#F6E3B5')));
    if (i === 0) s += [[-36, -34], [36, -40], [-58, -52], [56, -58]].map(([a, b]) => D.drop(cx + a, sy + b, 0.5)).join('');
    // seeds
    const sx = i === 0 ? [-108, -92, -78, -66, -50, 50, 64, 76, 92, 106] : i === 1 ? [-104, -80, -62, -34, -29, 11, 14, 60, 80, 104] : Array.from({ length: 10 }, (_, k) => -104 + k * 23);
    s += sx.map((u, k) => D.seed(cx + u, sy - f(u) - 5 - (i === 0 ? (k % 2) * 4 : 0), 'radish', 0.58, k * 30)).join('');
    s += D.path(`M${cx - 124} ${sy - 16} L${cx - 124} 502 L${cx + 124} 502 L${cx + 124} ${sy - 16}`, 'none', { stroke: C.tray, sw: 9 });
    return s + T(cx, 550, cap, { size: 27, fill: col });
  }).join('');
  return D.scene({ title: 'Three sprinklers tested on sand', desc: 'A cup with one big hole pours a thick stream that digs a pit and pushes seeds away. A cup with five medium holes moves some seeds. A cup with many tiny holes makes a gentle rain and the seeds stay in place.', topic: 'engineering' }, o);
})();

scenes['k2-17'] = (() => {
  const cols = [['Greens', '#4E9A33', '#CFCB86'], ['Beet', '#B3174F', '#EBC3CB'], ['Red cabbage', '#6D3C94', '#CBBFD6'], ['Turmeric', '#F2AC0C', '#FBF0C4']];
  let o = D.rect(24, 158, 912, 418, '#FFFFFF', { r: 6 }) + D.rect(24, 158, 912, 418, 'none', { r: 6, stroke: '#DDD6E2', sw: 3 });
  const smear = (x, y, c, k) => D.path(`M${x} ${y + 14} Q${x + 30} ${y - 6} ${x + 70} ${y + 8} T${x + 158} ${y + 4} L${x + 164} ${y + 112} Q${x + 120} ${y + 124} ${x + 84} ${y + 112} T${x - 4} ${y + 116}Z`, c) + [22, 48, 74, 96].map((q, i) => D.path(`M${x + 10 + i * 4} ${y + q} q50 ${i % 2 ? -8 : 8} 134 0`, 'none', { stroke: '#fff', sw: 4, op: 0.22 + k * 0.1 })).join('');
  const pics = [
    (x) => D.bunch(x, 146, { h: 88, n: 6 }),
    (x) => D.g(D.path('M-8 -30 L-26 -74 M0 -32 L0 -84 M8 -30 L26 -72', 'none', { stroke: '#B3174F', sw: 6 }) + D.path('M0 34 C-6 24 -36 14 -34 -10 C-32 -34 32 -34 34 -10 C36 14 6 24 0 34Z', '#8E1140'), { x, y: 116 }),
    (x) => D.circle(x, 98, 47, '#6D3C94') + D.path(`M${x - 44} 88 Q${x - 10} 60 ${x + 8} 53 M${x + 45} 92 Q${x + 14} 78 ${x + 8} 53 M${x - 30} 134 Q${x - 6} 100 ${x + 6} 56 M${x + 30} 132 Q${x + 18} 100 ${x + 8} 56`, 'none', { stroke: '#C3A6E0', sw: 4 }),
    (x) => D.g(D.path('M-52 10 Q-50 -16 -22 -14 L-14 -40 Q0 -50 8 -36 L6 -14 Q48 -20 54 2 Q52 24 20 18 L10 40 Q-6 46 -10 32 L-12 20 Q-46 28 -52 10Z', '#C8842A', { stroke: '#8E5A17', sw: 4 }) + D.path('M-30 -10 q-6 12 0 26 M-4 -12 q-6 14 0 30 M26 -12 q6 12 0 26', 'none', { stroke: '#8E5A17', sw: 3 }), { x, y: 98 }),
  ];
  cols.forEach(([n, a, b], i) => {
    const x = 210 + i * 181;
    o += pics[i](x + 80) + smear(x, 212, a, 0) + smear(x, 380, b, 1) + T(x + 80, 548, n, { size: 25 });
  });
  // foil strip folded back above the kept half
  o += D.path('M188 164 L936 164 L936 192 Q560 206 188 194Z', '#C3CCCB', { stroke: '#8E9C99', sw: 3 }) + D.path('M200 174 L926 172 M230 184 L700 188', 'none', { stroke: '#F1F5F4', sw: 5 });
  o += D.line(40, 354, 920, 354, C.line, 3, { dash: '10 10' });
  o += T(112, 252, 'Under', { size: 26 }) + T(112, 282, 'foil', { size: 26 }) + D.rect(82, 298, 60, 26, '#C3CCCB', { r: 3, stroke: '#8E9C99', sw: 3 });
  o += T(112, 404, 'In the', { size: 26 }) + T(112, 434, 'sun', { size: 26 }) + D.sun(112, 480, 18, { rays: 10 });
  return D.scene({ title: 'Plant colors on paper, covered and in the sun', desc: 'Smears of green leaf, beet, red cabbage and turmeric on white paper. The top row was under foil and is still bright. The bottom row was in the sun and has faded.', topic: 'chemistry' }, o);
})();

scenes['k2-18'] = (() => {
  let o = D.panel(24, 24, 912, 266) + D.panel(24, 310, 912, 266);
  // ice and water
  const cube = (x, y, s, r) => D.g(D.path('M-38 -22 L4 -40 L42 -24 L0 -4Z', '#EAF7FD', { stroke: '#7DBBDD', sw: 4 }) + D.path('M-38 -22 L0 -4 L0 42 L-38 22Z', '#C5E6F5', { stroke: '#7DBBDD', sw: 4 }) + D.path('M42 -24 L0 -4 L0 42 L42 20Z', '#A9D8F2', { stroke: '#7DBBDD', sw: 4 }), { x, y, s, rot: r });
  o += cube(150, 160, 1.25, -4) + cube(248, 176, 1.05, 8) + T(196, 262, 'ice', { size: 28 });
  o += D.path('M676 176 L884 176 L868 230 L692 230Z', C.glass, { stroke: C.soft, sw: 5 }) + D.path('M684 192 L876 192 L865 227 L695 227Z', C.water, { op: 0.85 }) + T(780, 266, 'water', { size: 28 }) + D.drop(780, 146, 1);
  o += D.arrow(352, 136, 620, 136, { color: C.orange, w: 11, head: 34 }) + T(486, 114, 'melt', { size: 27 });
  o += D.arrow(620, 184, 352, 184, { color: C.water, w: 11, head: 34 }) + T(486, 224, 'freeze', { size: 27 });
  o += D.check(320, 60, 1) + T(348, 70, 'It can change back', { size: 28, anchor: 'start', fill: C.leafDark });
  // greens
  o += D.bunch(196, 526, { h: 128, n: 7 }) + T(196, 560, 'crisp greens', { size: 28 });
  const limp = '<g transform="translate(664 494) scale(1 0.5)">' + [66, 74, 84, 92, 100, 80, 108].map((r, i) => D.g(D.sprout(0, 0, { h: 118 + (i % 3) * 22, lean: i % 2 ? 24 : -18, leaf: 44, tone: 'green' }), { x: (i % 4) * 8, y: ((i * 5) % 7) * 3 - 6, rot: r })).join('').replaceAll('#A9C77C', '#8A7D5C').replaceAll(C.leaf, '#47602E').replaceAll(C.leafLight, '#5C7436').replaceAll('#CFE8B4', '#8FA366') + '</g>';
  o += D.ellipse(774, 502, 146, 26, '#D6E7EF') + limp + T(774, 560, 'soft and dark', { size: 28 });
  o += D.arrow(352, 424, 620, 424, { color: C.orange, w: 11, head: 34 }) + T(486, 402, 'freeze or cook', { size: 27 });
  o += D.arrow(620, 474, 352, 474, { color: '#B4BFBB', w: 11, head: 34, dash: '20 18' }) + D.cross(486, 474, 1.7);
  o += D.cross(300, 346, 0.95) + T(326, 356, 'It cannot change back', { size: 28, anchor: 'start', fill: C.red });
  return D.scene({ title: 'Can it change back?', desc: 'Top: ice melts to water and water freezes to ice, shown with arrows both ways. It can change back. Bottom: crisp greens turn soft and dark when frozen or cooked. The arrow back is crossed out. It cannot change back.', topic: 'chemistry' }, o);
})();

const peaPod = (x, y, s = 1, n = 5) => D.g(D.path('M-96 0 Q-60 -44 0 -44 Q62 -44 98 -4 Q60 40 0 40 Q-62 40 -96 0Z', '#5FA43C', { stroke: C.leafDark, sw: 4 }) + D.path('M-80 0 Q-50 -26 0 -26 Q52 -26 80 -2 Q50 24 0 24 Q-52 24 -80 0Z', '#EAF5CB') + Array.from({ length: n }, (_, i) => D.seed(-54 + (i * 108) / (n - 1), -1, 'pea', 0.78)).join('') + D.path('M-96 0 q-16 -4 -24 -18', 'none', { stroke: C.leafDark, sw: 7 }), { x, y, s });
scenes['k2-19'] = (() => {
  const gy = 424;
  let o = D.rect(300, 24, 360, 552, '#EAF5FB', { r: 18 }) + clip('<rect x="300" y="24" width="360" height="552" rx="18"/>', D.rect(300, gy, 360, 160, C.soil) + speck(306, gy + 12, 346, 130, 34, (x, y, i) => D.circle(x, y, 3, i % 2 ? '#6D5140' : '#2F2119')));
  // roots
  o += D.path(`M470 ${gy} C466 ${gy + 50} 482 ${gy + 80} 476 ${gy + 138} C488 ${gy + 80} 496 ${gy + 50} 490 ${gy}Z`, C.root) + [[474, 30, -70, 44], [486, 34, 72, 42], [476, 62, -52, 44], [484, 70, 54, 46]].map(([x, dy, dx, dd]) => D.path(`M${x} ${gy + dy} q${dx * 0.5} 6 ${dx} ${dd}`, 'none', { stroke: C.root, sw: 6 })).join('');
  // stem and leaves
  const g1 = '#6FAE45';
  o += D.path(`M480 ${gy + 4} L480 128`, 'none', { stroke: g1, sw: 15 }) + D.path('M480 232 Q530 214 560 176', 'none', { stroke: g1, sw: 9 });
  o += D.trueLeaf(478, 330, 128, -154, C.leaf) + D.trueLeaf(482, 306, 122, -20, C.leaf) + D.trueLeaf(478, 236, 100, -150, C.leafDark);
  o += D.sprout(598, 430, { h: 52, leaf: 24 });
  // flower
  o += [0, 90, 180, 270].map((a) => D.g(D.ellipse(0, -30, 19, 27, C.sun, { stroke: '#E0A212', sw: 2 }), { x: 480, y: 98, rot: a + 45 })).join('') + D.circle(480, 98, 13, C.sunDeep);
  // pod
  o += D.g(D.path('M0 0 C16 -20 18 -62 2 -88 C-14 -62 -16 -20 0 0Z', '#A9CC62', { stroke: C.leafDark, sw: 3 }) + [-20, -38, -56].map((y) => D.circle(0, y, 6.5, '#8A5A33')).join(''), { x: 562, y: 178, rot: 14 });
  // food cards
  const card = (x, y, title, food, inner, to, col) => {
    const left = x < 480, ex = left ? x + 252 : x;
    return { l: D.line(ex, y + 86, to[0], to[1], col, 5) + D.circle(to[0], to[1], 9, col, { stroke: '#fff', sw: 3 }), c: D.rect(x, y, 252, 172, '#fff', { r: 18, stroke: col, sw: 5 }) + T(x + 16, y + 38, title, { size: 28, anchor: 'start', fill: col }) + D.text(x + 16, y + 66, food, { size: 22, anchor: 'start' }) + inner };
  };
  const brocc = (x, y) => D.path(`M${x - 16} ${y + 44} L${x - 12} ${y} L${x + 12} ${y} L${x + 16} ${y + 44}Z M${x - 10} ${y + 10} L${x - 40} ${y - 12} M${x + 10} ${y + 10} L${x + 40} ${y - 12}`, '#9CC46A', { stroke: '#9CC46A', sw: 12 }) + [[-44, -14, 24], [44, -14, 24], [-22, -34, 27], [22, -36, 27], [0, -16, 26]].map(([a, b, r]) => D.circle(x + a, y + b, r, '#2F7A35')).join('') + speck(x - 56, y - 54, 112, 48, 26, (a, b) => D.circle(a, b, 3, '#4F9E48'));
  const lettuce = (x, y) => [[-150, 58], [-120, 66], [-90, 70], [-60, 66], [-30, 58]].map(([a, L], i) => D.trueLeaf(x, y + 36, L * 1.32, a, i % 2 ? '#7CC04A' : '#5FAE3F')).join('');
  const carrot = (x, y) => D.g(D.path('M0 -34 C-14 -58 -8 -70 -18 -80 M2 -34 L2 -84 M4 -34 C16 -56 12 -68 24 -78', 'none', { stroke: C.leaf, sw: 7 }) + D.path('M-21 -26 Q0 -44 21 -26 C20 14 8 48 0 66 C-8 48 -20 14 -21 -26Z', C.orange) + D.path('M-17 -4 h13 M6 14 h9 M-11 26 h9', 'none', { stroke: '#C96A1F', sw: 4 }), { x, y, rot: 62, s: 0.95 });
  const asp = (x, y) => [-26, 0, 26].map((d, i) => D.path(`M${x + d} ${y + 48} L${x + d} ${y - 26}`, 'none', { stroke: '#7FB34D', sw: 15 }) + D.path(`M${x + d - 10} ${y - 22} Q${x + d - 10} ${y - 48} ${x + d} ${y - 62} Q${x + d + 10} ${y - 48} ${x + d + 10} ${y - 22}Z`, '#4E7F3C') + [6, 26].map((q) => D.path(`M${x + d - 6} ${y + q} l6 -10 l6 10`, 'none', { stroke: '#4E7F3C', sw: 3 })).join('')).join('');
  const cards = [
    card(24, 24, 'Flower', 'broccoli', brocc(202, 126), [452, 96], '#B9770A'),
    card(24, 214, 'Leaf', 'lettuce', lettuce(192, 338), [406, 296], C.leafDark),
    card(24, 404, 'Root', 'carrot', carrot(172, 524), [430, 470], '#B8551A'),
    card(684, 24, 'Seed', 'peas', peaPod(822, 142, 0.86), [572, 134], '#7A4B22'),
    card(684, 214, 'Stem', 'asparagus', asp(880, 324), [482, 384], '#4D8A2B'),
    card(684, 404, 'Stem + leaves', 'microgreens', D.bunch(862, 566, { h: 66, n: 5 }), [598, 402], C.pink),
  ];
  return D.scene({ title: 'Which plant part do we eat?', desc: 'A whole plant in the middle with lines to foods. Flower: broccoli. Leaf: lettuce. Root: carrot. Seed: peas. Stem: asparagus. Stem and leaves: microgreens.', topic: 'food' }, o, cards.map((c) => c.l), cards.map((c) => c.c));
})();

scenes['k2-20'] = (() => {
  const v = [['Radish', 6, C.pink], ['Pea', 9, C.leaf], ['Broccoli', 5, '#2C7C8C']], rh = 38, base = 470;
  let o = D.panel(24, 24, 424, 552) + D.panel(512, 24, 424, 552);
  o += T(236, 68, 'Picture graph', { size: 29 }) + T(724, 68, 'Bar graph', { size: 29 });
  const icon = (x, y, c) => D.g(D.rect(-19, -17, 38, 34, c, { r: 8 }) + D.path('M0 12 L0 -1', 'none', { stroke: '#fff', sw: 4 }) + D.ellipse(-7, -4, 8, 5, '#fff', { rot: 25 }) + D.ellipse(7, -4, 8, 5, '#fff', { rot: -25 }), { x, y });
  const ax = D.axes(568, base - rh * 10, 348, rh * 10, { xr: [0, 3], yr: [0, 10], yTicks: Array.from({ length: 11 }, (_, i) => i), size: 20 });
  o += ax.svg + D.line(48, base, 428, base, C.ink, 3);
  v.forEach(([n, k, c], i) => {
    const px = 112 + i * 124, bx = ax.X(i + 0.5);
    for (let j = 0; j < k; j++) o += icon(px, base - 19 - j * rh, c);
    o += D.rect(bx - 34, base - k * rh, 68, k * rh, c) + Array.from({ length: k - 1 }, (_, j) => D.line(bx - 34, base - (j + 1) * rh, bx + 34, base - (j + 1) * rh, '#fff', 1.5, { op: 0.6 })).join('');
    o += T(px, base + 32, n, { size: 24 }) + T(bx, base + 32, n, { size: 24 });
  });
  o += D.text(236, 546, '1 picture = 1 vote', { size: 23 }) + D.text(724, 546, 'Read the top of the bar', { size: 23 });
  o += D.arrow(454, 290, 508, 290, { w: 9, head: 28 }) + D.exampleTag(852, 100);
  return D.scene({ title: 'The same votes in two graphs', desc: 'Example data. A picture graph and a bar graph show the same votes: radish 6, pea 9, broccoli 5.', topic: 'food' }, o);
})();

const burr = (x, y, r = 13, c = '#8A6A3A') => Array.from({ length: 12 }, (_, i) => { const a = i * 0.5236; return D.path(`M${x + Math.cos(a) * r * 0.8} ${y + Math.sin(a) * r * 0.8} L${x + Math.cos(a) * r * 1.5} ${y + Math.sin(a) * r * 1.5} l${Math.cos(a + 1.9) * r * 0.32} ${Math.sin(a + 1.9) * r * 0.32}`, 'none', { stroke: '#5F4522', sw: r * 0.17 }); }).join('') + D.circle(x, y, r, c);
scenes['k2-21'] = (() => {
  const W = 288, P = (i, bg, t, inner) => { const x = 24 + i * 312; return clip(`<rect x="${x}" y="24" width="${W}" height="552" rx="18"/>`, D.g(D.rect(0, 0, W, 552, bg) + inner, { x, y: 24 })) + D.rect(x, 24, W, 74, '#fff', { r: 18 }) + D.rect(x, 74, W, 24, '#fff') + T(x + W / 2, 74, t, { size: 32 }); };
  const para = (x, y, s, r) => D.g(D.line(0, 0, 0, 52, '#7B6B55', 3) + Array.from({ length: 11 }, (_, i) => { const a = Math.PI + (i / 10) * Math.PI; return D.line(0, 0, Math.cos(a) * 34, Math.sin(a) * 26 - 6, '#FFFFFF', 3) + D.circle(Math.cos(a) * 34, Math.sin(a) * 26 - 6, 2.6, '#FFFFFF'); }).join('') + D.ellipse(0, 60, 5, 13, '#7A4B22'), { x, y, s, rot: r });
  const wind = D.path('M0 552 L0 470 Q140 430 288 474 L288 552Z', '#7DB653') + D.line(52, 466, 52, 322, '#5B8F3A', 7)
    + D.circle(52, 306, 13, '#8A7A55') + Array.from({ length: 9 }, (_, i) => { const a = 1.9 + i * 0.42; return D.line(52, 306, 52 + Math.cos(a) * 42, 306 + Math.sin(a) * 42, '#fff', 3) + D.circle(52 + Math.cos(a) * 42, 306 + Math.sin(a) * 42, 4, '#fff'); }).join('')
    + para(128, 268, 0.9, 16) + para(196, 184, 1.05, 22) + para(238, 322, 0.85, 14)
    + [[20, 150, 90], [120, 392, 90]].map(([x, y, w]) => D.path(`M${x} ${y} q${w * 0.35} -16 ${w * 0.6} 0 t${w * 0.6} -4`, 'none', { stroke: '#4E9BC8', sw: 6 })).join('');
  const water = D.path('M0 238 Q36 218 72 238 T144 238 T216 238 T288 238 L288 552 L0 552Z', '#5BB0DE') + D.path('M0 330 q36 -18 72 0 t72 0 t72 0 t72 0 M0 430 q36 -18 72 0 t72 0 t72 0 t72 0', 'none', { stroke: '#A9D8F2', sw: 6 })
    + D.path('M288 552 L288 452 Q180 440 104 552Z', '#E5C889');
  const coco = (x, y, s, r) => D.g(D.path('M-50 6 C-52 -34 -12 -44 14 -40 C46 -36 58 -10 50 10 C40 40 -46 42 -50 6Z', '#8A5A33', { stroke: '#5F3B1E', sw: 4 }) + D.path('M-36 -8 q30 -20 68 -10 M-38 8 q34 -16 78 -4 M-28 22 q28 -10 58 0', 'none', { stroke: '#B98A5B', sw: 4 }), { x, y, s, rot: r });
  const water2 = coco(98, 232, 1.15, -8) + D.path('M24 256 Q60 240 96 254 T172 252', 'none', { stroke: '#D6EFFB', sw: 8 }) + D.arrow(176, 200, 254, 200, { color: C.ink, w: 7, head: 24 }) + D.path('M214 420 Q204 370 176 346 Q216 356 222 416Z M216 420 Q212 350 226 310 Q240 356 226 420Z M224 420 Q234 372 264 354 Q250 384 232 424Z', C.leaf, { stroke: C.leafDark, sw: 2 }) + coco(216, 442, 0.8, 10);
  const fur = '#C98F54', dog = D.path('M0 552 L0 440 Q150 408 288 446 L288 552Z', '#7DB653')
    + D.path('M58 300 Q28 268 34 226', 'none', { stroke: fur, sw: 18 }) + [[74, 360], [106, 366], [186, 360], [214, 366]].map(([x, y], i) => D.rect(x, y, 20, 98, i % 2 ? fur : '#A97440', { r: 9 })).join('')
    + D.rect(48, 280, 192, 104, fur, { r: 48 }) + D.path('M196 306 L214 236 L262 262 L236 340Z', fur) + D.path('M206 180 Q256 166 262 206 L280 218 Q284 244 256 246 L214 252 Q190 218 206 180Z', fur) + D.path('M212 182 Q188 188 190 234 Q212 238 222 200Z', '#8A5A2E') + D.circle(242, 204, 5, C.ink) + D.ellipse(277, 222, 8, 6, C.ink)
    + [[92, 306], [128, 338], [166, 300], [196, 344], [84, 352]].map(([x, y]) => burr(x, y, 11)).join('') + D.arrow(140, 142, 162, 280, { w: 5, head: 18 });
  let o = P(0, '#BFE3F5', 'Wind', wind) + P(1, '#D8F0FA', 'Water', water + water2) + P(2, '#E9F3DD', 'Animals', dog);
  const cap = (i, s) => D.rect(24 + i * 312 + 24, 520, 240, 42, '#fff', { r: 21 }) + T(24 + i * 312 + 144, 549, s, { size: 23 });
  o += cap(0, 'light and fluffy') + cap(1, 'floats') + cap(2, 'hooks onto fur') + T(782, 154, 'seeds with hooks', { size: 23 });
  return D.scene({ title: 'Three ways seeds travel', desc: 'Wind carries light, fluffy seeds from a dandelion. Water carries a floating coconut to a beach, where one has sprouted. A dog carries hooked seeds stuck to its fur.', topic: 'seeds' }, o);
})();

scenes['k2-21-b'] = (() => {
  const P = (i, t, inner, n) => D.panel(24 + i * 312, 24, 288, 472) + T(168 + i * 312, 68, t, { size: 28 }) + D.g(inner, { x: 168 + i * 312, y: 0 }) + T(168 + i * 312, 470, n, { size: 23, weight: 400 });
  const pea = (y) => D.seed(0, y, 'pea', 1.15);
  const a = D.path('M-104 200 Q0 66 104 200 Q78 182 52 200 Q26 182 0 200 Q-26 182 -52 200 Q-78 182 -104 200Z', '#F9D3DF', { stroke: C.pink, sw: 4 }) + [-104, -52, 52, 104].map((x) => D.line(x, 200, 0, 336, C.soft, 3)).join('') + D.rect(-30, 334, 60, 48, C.waterLight, { r: 8, stroke: C.water, sw: 3 }) + pea(358);
  const b = D.path('M-144 330 L144 330 L144 426 L-144 426Z', '#BFE0F2') + D.path('M-144 330 q24 -14 48 0 t48 0 t48 0 t48 0 t48 0 t48 0', 'none', { stroke: C.water, sw: 5 }) + D.path('M-92 298 L92 298 L72 350 L-72 350Z', '#F2EEE4', { stroke: C.soft, sw: 4 }) + pea(280) + D.path('M-34 300 Q0 236 34 300', 'none', { stroke: C.water, sw: 7, op: 0.6 });
  const c = D.path('M-66 110 L34 110 L34 262 Q36 290 70 306 L104 324 Q122 340 108 366 L92 372 Q10 376 -44 326 Q-66 304 -66 272Z', '#8E9BC9', { stroke: '#5B6B9E', sw: 5 }) + D.rect(-72, 104, 112, 34, '#C9D1EC', { r: 8, stroke: '#5B6B9E', sw: 4 }) + [[-34, 178], [4, 206], [-30, 248], [-6, 294], [40, 330]].map(([x, y]) => D.path(`M${x} ${y} q8 -10 16 0`, 'none', { stroke: '#B9C3E6', sw: 4 })).join('') + burr(-16, 224, 0.1) + Array.from({ length: 10 }, (_, i) => { const q = i * 0.628; return D.path(`M${-12 + Math.cos(q) * 22} ${232 + Math.sin(q) * 22} L${-12 + Math.cos(q) * 48} ${232 + Math.sin(q) * 48} l${Math.cos(q + 2) * 13} ${Math.sin(q + 2) * 13}`, 'none', { stroke: C.orange, sw: 6 }); }).join('') + D.seed(-12, 232, 'pea', 1.3);
  return D.scene({ title: 'Three traveling seeds built around a pea', desc: 'A pea hangs from a tissue paper parachute. A pea is taped to a foam tray boat on water. A pea with bent pipe cleaner hooks sticks to a fuzzy sock.', topic: 'seeds', h: 520 }, P(0, 'Tissue parachute', a, 'try it at the fan'), P(1, 'Foam boat', b, 'try it in the tub'), P(2, 'Pipe cleaner hooks', c, 'try it on the sock'));
})();

scenes['k2-22'] = (() => {
  const X = [246, 444, 641, 838], names = ['Root mat', 'Paper', 'Foil', 'Plastic'];
  let o = X.map((x, i) => T(x, 60, names[i], { size: 28 })).join('');
  const soilRow = (y, h) => D.rect(148, y, 788, h, C.soil, { r: 16 }) + speck(156, y + 8, 770, h - 20, 110, (a, b, i) => D.circle(a, b, 2.5 + (i % 3), i % 2 ? '#6D5140' : '#2F2119'));
  o += soilRow(84, 194) + soilRow(306, 194);
  const mat = (x, y) => D.rect(x - 68, y - 52, 136, 104, C.coir, { r: 8 }) + speck(x - 62, y - 46, 108, 88, 24, (a, b, i) => D.path(`M${a} ${b} q8 ${i % 2 ? -7 : 7} 16 0`, 'none', { stroke: i % 2 ? '#C29766' : '#5F3B1E', sw: 2.4 })) + [-46, -20, 6, 32, 54].map((d, i) => D.path(`M${x + d} ${y - 48} q${i % 2 ? 12 : -12} 28 0 48 t${i % 2 ? 6 : -6} 44`, 'none', { stroke: C.root, sw: 5 })).join('');
  const paper = (x, y) => D.rect(x - 64, y - 54, 128, 108, '#FFFFFF', { r: 3 }) + [-30, -10, 10, 30].map((d) => D.line(x - 46, y + d, x + 46, y + d, '#B9D2E8', 3)).join('');
  const foil = (x, y) => D.path(`M${x - 62} ${y - 50} L${x + 60} ${y - 54} L${x + 66} ${y + 48} L${x - 58} ${y + 54}Z`, '#C3CCCB', { stroke: '#8E9C99', sw: 3 }) + D.path(`M${x - 40} ${y - 46} L${x - 14} ${y + 6} L${x - 46} ${y + 40} M${x - 14} ${y + 6} L${x + 38} ${y - 28} M${x - 14} ${y + 6} L${x + 30} ${y + 44}`, 'none', { stroke: '#F4F8F7', sw: 5 });
  const plas = (x, y) => D.path(`M${x - 64} ${y - 50} Q${x} ${y - 62} ${x + 64} ${y - 50} L${x + 60} ${y + 50} Q${x} ${y + 60} ${x - 60} ${y + 50}Z`, '#8CCBEA', { stroke: '#D9F0FB', sw: 5, op: 0.92 }) + D.path(`M${x - 38} ${y - 34} L${x - 46} ${y + 28} M${x - 14} ${y - 38} L${x - 18} ${y + 4}`, 'none', { stroke: '#fff', sw: 6, op: 0.85 });
  o += mat(X[0], 181) + paper(X[1], 181) + foil(X[2], 181) + plas(X[3], 181);
  // after four weeks
  const y = 403;
  o += speck(X[0] - 72, y - 56, 140, 108, 46, (a, b, i) => i % 3 ? D.circle(a, b, 3 + (i % 5) * 1.4, i % 2 ? '#8A5A33' : '#A5713F') : D.path(`M${a} ${b} q8 ${i % 2 ? -9 : 9} 17 1`, 'none', { stroke: i % 2 ? '#C29766' : '#E9DFC2', sw: 3.4 }));
  o += D.path(`M${X[1] - 58} ${y - 44} L${X[1] - 30} ${y - 52} L${X[1] - 20} ${y - 34} L${X[1] + 6} ${y - 46} L${X[1] + 16} ${y - 20} L${X[1] - 6} ${y - 4} L${X[1] - 26} ${y + 12} L${X[1] - 52} ${y + 4}Z`, '#D8CBA9') + D.path(`M${X[1] + 24} ${y - 40} L${X[1] + 58} ${y - 48} L${X[1] + 54} ${y - 8} L${X[1] + 34} ${y - 14}Z`, '#CDBD95') + D.path(`M${X[1] - 40} ${y + 30} L${X[1] - 8} ${y + 20} L${X[1] + 10} ${y + 36} L${X[1] - 14} ${y + 52}Z`, '#CDBD95') + D.path(`M${X[1] + 26} ${y + 12} L${X[1] + 58} ${y + 16} L${X[1] + 46} ${y + 46} L${X[1] + 28} ${y + 40}Z`, '#D8CBA9') + [[-30, -22], [-10, -28], [44, -28], [40, 28], [-18, 36]].map(([a, b]) => D.circle(X[1] + a, y + b, 5, '#9C8A62')).join('');
  o += foil(X[2], y) + plas(X[3], y) + speck(X[2] - 40, y - 30, 80, 60, 5, (a, b) => D.circle(a, b, 4, '#5F4536')) + speck(X[3] - 40, y - 30, 80, 60, 5, (a, b) => D.circle(a, b, 4, '#5F4536'));
  o += T(80, 172, 'Day 1', { size: 28 }) + T(80, 388, 'After', { size: 28 }) + T(80, 420, '4 weeks', { size: 28 });
  o += D.arrow(80, 206, 80, 342, { w: 9, head: 28 });
  ['breaking up', 'soft and torn', 'the same', 'the same'].forEach((s, i) => { o += D.rect(X[i] - 86, 520, 172, 50, i < 2 ? C.leafDark : C.soft, { r: 25 }) + T(X[i], 553, s, { size: 23, fill: '#fff' }); });
  return D.scene({ title: 'Buried for four weeks', desc: 'Top row, day 1: a root mat, paper, foil and plastic buried in soil. Bottom row, after 4 weeks: the root mat is breaking up, the paper is soft and torn, and the foil and plastic look the same.', topic: 'earth' }, o);
})();

export default scenes;
