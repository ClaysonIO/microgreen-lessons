import * as D from '../draw.mjs';
const { C } = D;
const scenes = {};
const SKIN = ['#8A5636', '#C58A5C', '#EFC49C'], SKIN_LINE = ['#6A3F25', '#A06B41', '#CC9A6E'];
const cap = (x, y, s, o = {}) => D.text(x, y, s, { size: 34, weight: 700, ...o });

/* ---------- helpers for this band ---------- */
/** Repeatable scatter: a number from 0 to 1 for each i. */
const rnd = (i, k = 1) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
/** Fingertip pointing up, pad side to the viewer. (x,y) = top centre. */
const finger = (x, y, w, h, k = 1) => D.path(`M${x - w / 2} ${y + h} L${x - w / 2} ${y + w * 0.5} Q${x - w / 2} ${y} ${x} ${y} Q${x + w / 2} ${y} ${x + w / 2} ${y + w * 0.5} L${x + w / 2} ${y + h}Z`, SKIN[k])
  + [0, 9].map((d) => D.path(`M${x - w * 0.36} ${y + h - 34 + d} Q${x} ${y + h - 27 + d} ${x + w * 0.36} ${y + h - 34 + d}`, 'none', { stroke: SKIN_LINE[k], sw: 3 })).join('');
/** Hand reaching down, fingertips together, with sleeve. (x,y) = fingertips. */
const handDown = (x, y, { s = 1, k = 1, sleeve = C.purple, rot = 0, len = 78 } = {}) => D.g([
  D.rect(-34, -112 - len, 68, len, sleeve, { r: 10 }), D.rect(-25, -124, 50, 40, SKIN[k]),
  D.path('M-40 -88 Q-40 -112 0 -112 Q40 -112 40 -86 L34 -44 L-34 -44Z', SKIN[k]),
  D.line(38, -78, 24, -14, SKIN[k], 20), ...[-24, -8, 8].map((d) => D.line(d, -52, d * 0.55, -8 - Math.abs(d + 8) * 0.3, SKIN[k], 17)),
  ...[-16, 0].map((d) => D.line(d, -46, d * 0.6, -14, SKIN_LINE[k], 2.5)),
], { x, y, s, rot });
/** Pitcher; pours to the right when rotated. Origin = middle of the body. */
const pitcher = (x, y, { s = 1, rot = 0 } = {}) => D.g([
  D.path('M-58 -36 Q-104 -40 -100 6 Q-96 46 -54 40', 'none', { stroke: C.pink, sw: 15 }),
  D.path('M-62 -72 L58 -72 L86 -84 L64 -40 L56 70 Q55 80 45 80 L-45 80 Q-55 80 -56 70Z', C.pinkLight, { stroke: C.pink, sw: 5 }),
], { x, y, s, rot });
/** Clear plastic tub, open top. */
const tub = (x, y, w, h, inside = '') => D.rect(x + 3, y, w - 6, h, C.glass, { r: 12, op: 0.7 }) + inside + D.path(`M${x} ${y} L${x} ${y + h - 14} Q${x} ${y + h} ${x + 14} ${y + h} L${x + w - 14} ${y + h} Q${x + w} ${y + h} ${x + w} ${y + h - 14} L${x + w} ${y}`, 'none', { stroke: C.soft, sw: 6 }) + D.line(x - 8, y, x + 8, y, C.soft, 8) + D.line(x + w - 8, y, x + w + 8, y, C.soft, 8);
/** Loose crumbly coir filling a box shape with a lumpy top. */
const crumbs = (x, y, w, h, { fill = C.coirDark, bump = 14 } = {}) => {
  const n = Math.max(3, Math.round(w / 48)), st = w / n; let d = `M${x} ${y + h} L${x} ${y + 8}`;
  for (let i = 0; i < n; i++) d += ` q${st / 2} ${-bump - (i % 3) * 5} ${st} 0`;
  return D.path(d + ` L${x + w} ${y + h}Z`, fill) + Array.from({ length: Math.round((w * h) / 900) }, (_, i) => { const px = x + 10 + rnd(i) * (w - 32), py = y + 12 + rnd(i, 2) * Math.max(4, h - 20); return D.line(px, py, px + 6 + (i % 4) * 2, py - 4 + (i % 3) * 4, i % 3 ? C.coir : C.coirLight, 3.5); }).join('');
};

/* ---------- pk-01 ---------- */
scenes['pk-01'] = (() => {
  const items = [['sunflower', 'sunflower', 3.7, 1.68, 1], ['pea', 'pea', 4, 1.4, 0], ['radish', 'radish', 5.2, 0.85, 2]];
  return D.scene({ title: 'Three seeds up close and on a fingertip', desc: 'A striped pointed sunflower seed, a round green pea and a tiny round brown radish seed, each shown large in a hand lens and at true scale on a fingertip.', topic: 'seeds' },
    items.map(([sp, name, big, small, k], i) => { const x = 24 + i * 308, cx = x + 148; return D.rect(x, 24, 296, 552, C.paper, { r: 22 }) + D.lens(cx - 18, 156, 110, D.seed(0, sp === 'sunflower' ? 6 : 0, sp, big, sp === 'sunflower' ? 12 : 0), { handle: 48, fill: '#EEF6F8' }) + cap(cx, 338, name, { size: 36 }) + finger(cx, 398, 100, 178, k) + D.seed(cx, 398 + 52, sp, small); }));
})();

/* ---------- pk-02 ---------- */
scenes['pk-02'] = (() => {
  const Y = 226, H = 230, W = 250, mark = Y + H - 62;
  const brick = (x, w = 128, h = 56) => D.rect(x, Y + H - h - 6, w, h, C.coir, { r: 5 }) + Array.from({ length: 12 }, (_, i) => D.line(x + 10 + ((i * 37) % (w - 26)), Y + H - h + 4 + ((i * 17) % (h - 18)), x + 20 + ((i * 37) % (w - 26)), Y + H - h + 6 + ((i * 17) % (h - 18)), C.coirLight, 3)).join('');
  const tape = (x) => D.rect(x - 12, mark - 5, 24, 11, C.pink, { r: 2 });
  const xs = [34, 355, 676];
  const hand = (x, y, k, sl) => handDown(x, y, { s: 0.95, k, sleeve: sl, len: y / 0.95 - 100 });
  let o = tub(xs[0], Y, W, H, brick(xs[0] + 61)) + hand(xs[0] + W / 2, Y + H - 62, 2, C.purple) + tape(xs[0]);
  o += tub(xs[1], Y, W, H, D.rect(xs[1] + 4, Y + H - 52, W - 8, 48, C.waterLight, { r: 8 }) + crumbs(xs[1] + 50, Y + H - 96, 150, 90, { fill: C.coir, bump: 8 }) + D.rect(xs[1] + 4, Y + H - 40, W - 8, 36, C.water, { op: 0.3, r: 8 })) + tape(xs[1]);
  o += D.path(`M${xs[1] + 140} 96 Q${xs[1] + 158} 130 ${xs[1] + 156} ${Y + H - 98}`, 'none', { stroke: C.water, sw: 17 }) + pitcher(xs[1] + 46, 100, { s: 0.82, rot: 38 });
  o += tub(xs[2], Y, W, H, crumbs(xs[2] + 4, Y + 42, W - 8, H - 46, { bump: 18 })) + hand(xs[2] + W / 2, Y + 54, 0, C.sunDeep) + tape(xs[2]);
  o += D.arrow(xs[0] + W + 14, Y + 120, xs[1] - 14, Y + 120, { w: 9, head: 26 }) + D.arrow(xs[1] + W + 14, Y + 120, xs[2] - 14, Y + 120, { w: 9, head: 26 });
  o += cap(xs[0] + W / 2, 524, 'small') + cap(xs[0] + W / 2, 564, 'dry') + cap(xs[1] + W / 2, 544, 'add water', { fill: '#1C6FA8' }) + cap(xs[2] + W / 2, 524, 'BIG', { size: 44 }) + cap(xs[2] + W / 2, 564, 'wet and soft');
  o += xs.map((x, i) => D.badge(x + W - 26, 66, i + 1, { r: 32 })).join('');
  return D.scene({ title: 'A coir brick before and after water', desc: 'The same tub three times: a small dry brick, water being poured on, and the tub nearly full of soft wet coir, far above the pink tape mark.', topic: 'water' }, o);
})();

/* ---------- pk-03 ---------- */
const bigCup = (x, y, w, h, { puddle = 0, holes = false } = {}) => {
  const t = w * 0.09, yb = y + h, at = (yy) => t * ((yy - y) / h), poly = (a, b, c, op = 1) => D.path(`M${x + at(a)} ${a} L${x + w - at(a)} ${a} L${x + w - at(b)} ${b} L${x + at(b)} ${b}Z`, c, { op });
  const top = y + 74, specks = Array.from({ length: 34 }, (_, i) => { const px = x + t + 10 + rnd(i) * (w - 2 * t - 32), py = top + 14 + rnd(i, 2) * (h - 74 - puddle - 30); return D.line(px, py, px + 10, py + (i % 3) * 3 - 3, i % 2 ? C.coirLight : C.coirDark, 4); }).join('');
  return D.path(`M${x} ${y} L${x + w} ${y} L${x + w - t} ${yb} L${x + t} ${yb}Z`, C.glass, { op: 0.6 }) + poly(top, yb, C.coir) + specks + (puddle ? poly(yb - puddle, yb, C.water, 0.88) + D.path(`M${x + t + 30} ${yb - puddle + 22} q14 -9 28 0 t28 0 M${x + w - t - 100} ${yb - puddle + 40} q14 -9 28 0 t28 0`, 'none', { stroke: '#fff', sw: 4 }) : '')
    + D.path(`M${x} ${y} L${x + t} ${yb} L${x + w - t} ${yb} L${x + w} ${y}`, 'none', { stroke: C.soft, sw: 7 }) + D.rect(x - 8, y - 6, w + 16, 13, C.soft, { r: 6 })
    + (holes ? [0.28, 0.5, 0.72].map((f) => D.rect(x + w * f - 11, yb - 5, 22, 11, TINT_E)).join('') : '');
};
const TINT_E = D.TINT.engineering;
scenes['pk-03'] = (() => {
  let o = D.rect(24, 24, 446, 552, C.paper, { r: 22 }) + D.rect(490, 24, 446, 552, C.paper, { r: 22 });
  o += D.g(D.cloud(0, 0, 0.9, '#D5E4EA'), { x: 247, y: 80 }) + [-40, 0, 40].map((d, i) => D.drop(247 + d, 130 + (i % 2) * 12, 0.8)).join('') + D.g(D.cloud(0, 0, 0.9, '#D5E4EA'), { x: 713, y: 80 }) + [-40, 0, 40].map((d, i) => D.drop(713 + d, 130 + (i % 2) * 12, 0.8)).join('');
  o += bigCup(122, 166, 250, 274, { puddle: 84 }) + bigCup(588, 166, 250, 274, { holes: true }).replaceAll(TINT_E, '#fff');
  o += D.path('M560 490 L866 490 L854 510 L572 510Z', C.water) + D.path('M548 472 L878 472 L862 516 L564 516Z', 'none', { stroke: C.tray, sw: 9 });
  o += [0.28, 0.5, 0.72].map((f, i) => D.drop(588 + 250 * f, 468, 0.62)).join('');
  o += cap(247, 558, 'no holes: stuck') + cap(713, 558, 'holes: drips out');
  return D.scene({ title: 'A cup with no holes and a cup with holes', desc: 'In the cup with no holes, water collects in a puddle at the bottom. In the cup with holes, water drips into a tray.', topic: 'engineering' }, o);
})();
scenes['pk-03-b'] = (() => {
  const X = 60, W = 560; let o = '';
  const flat = (y, h, c) => D.path(`M${X} ${y} L${X + W} ${y} L${X + W - 28} ${y + h} L${X + 28} ${y + h}Z`, c);
  o += D.path(`M${X + 28} 118 q60 -30 126 -6 t126 -4 t126 2 t126 8 L${X + W - 28} 186 L${X + 28} 186Z`, C.coir) + Array.from({ length: 40 }, (_, i) => D.line(X + 40 + rnd(i) * 460, 128 + rnd(i, 2) * 42, X + 54 + rnd(i) * 460, 124 + rnd(i, 3) * 8 + rnd(i, 2) * 42, i % 2 ? C.coirLight : C.coirDark, 4)).join('');
  o += flat(262, 76, C.trayLight) + D.rect(X - 10, 252, W + 20, 16, C.tray, { r: 7 }) + [0.14, 0.32, 0.5, 0.68, 0.86].map((f) => D.rect(X + W * f - 15, 330, 30, 12, D.TINT.engineering) + D.drop(X + W * f, 372, 0.62)).join('');
  o += flat(440, 90, C.tray) + D.rect(X - 10, 430, W + 20, 16, C.ink, { r: 7 }) + D.path(`M${X + 30} 500 L${X + W - 30} 500 L${X + W - 38} 522 L${X + 38} 522Z`, C.water);
  [['seed bed', 158, 1], ['tray with holes', 306, 2], ['drip tray', 494, 3]].forEach(([s, y, n]) => { o += D.badge(686, y - 12, n, { r: 27 }) + D.text(726, y, s, { size: 28, weight: 700, anchor: 'start' }); });
  return D.scene({ title: 'Three parts of a seed bed', desc: 'Damp coir goes in a tray with holes, which sits inside a drip tray that catches water.', topic: 'engineering' }, o);
})();

/* ---------- pk-04 ---------- */
scenes['pk-04'] = (() => {
  const P = [[24, 24], [490, 24], [24, 306], [490, 306]], W = 446, H = 270; let o = '';
  const words = ['Fill', 'Sprinkle', 'Mist', 'Cover'];
  P.forEach(([x, y], i) => { o += D.rect(x, y, W, H, C.paper, { r: 20 }) + D.badge(x + 42, y + 42, i + 1, { r: 27 }) + cap(x + 82, y + 54, words[i], { anchor: 'start', size: 36 }); });
  const seedsOn = (x, y, w, n) => Array.from({ length: n }, (_, i) => D.seed(x + 14 + ((w - 28) * i) / (n - 1), y - (i % 3) * 2, 'radish', 0.5, i * 50)).join('');
  const T = (i, seeds, half) => { const x = P[i][0] + 55, y = P[i][1] + 186; return D.tray(x, y, 336, { h: 60 }) + (half ? '' : '') + (seeds ? seedsOn(x + 14, y + 2, 308, 19) : ''); };
  // 1 fill: scoop pouring coir
  { const x = P[0][0], y = P[0][1]; o += T(0) + D.g([D.path('M-62 -30 L46 -30 Q60 0 40 26 L-50 26 Q-72 0 -62 -30Z', C.water), D.rect(44, -12, 104, 20, C.water, { r: 9 }), D.path('M-58 -28 Q-34 -56 -6 -42 T42 -28Z', C.coir)], { x: x + 252, y: y + 92, rot: -24 }) + Array.from({ length: 16 }, (_, i) => D.rect(x + 166 + ((i * 29) % 52) - (i > 10 ? 6 : 0), y + 122 + ((i * 13) % 58), 9, 7, i % 2 ? C.coir : C.coirDark, { r: 2 })).join(''); }
  // 2 sprinkle
  { const x = P[1][0], y = P[1][1]; o += handDown(x + 300, y + 128, { s: 0.62, k: 2, rot: 50 }) + T(1, true) + Array.from({ length: 9 }, (_, i) => D.seed(x + 246 + ((i * 31) % 84), y + 134 + ((i * 11) % 42), 'radish', 0.5, i * 40)).join(''); }
  // 3 mist
  { const x = P[2][0], y = P[2][1]; o += T(2, true) + D.g(D.spray(0, 0, { s: 0.8, mist: false }), { x: x + 322, y: y + 44, rot: -10 }) + Array.from({ length: 46 }, (_, i) => { const t = 0.06 + 0.94 * Math.sqrt(rnd(i)); return D.circle(x + 312 - t * 226, y + 50 + t * 84 + (rnd(i, 2) - 0.5) * 100 * t, 4.4, C.water, { op: 0.85 }); }).join(''); }
  // 4 cover
  { const x = P[3][0], y = P[3][1]; o += T(3, true) + D.path(`M${x + 62} ${y + 112} L${x + 76} ${y + 80} L${x + 370} ${y + 80} L${x + 384} ${y + 112}Z`, C.trayLight) + D.rect(x + 52, y + 108, 342, 14, C.tray, { r: 6 }) + [100, 346].map((d) => D.arrow(x + d, y + 130, x + d, y + 172, { w: 7, head: 20 })).join(''); }
  return D.scene({ title: 'Four steps to plant a tray', desc: 'Fill the tray with coir, an adult sprinkles seeds, mist with water, and cover.', topic: 'seeds' }, o);
})();
scenes['pk-04-b'] = (() => {
  const P = [[24, 24], [490, 24], [24, 306], [490, 306]], W = 446, H = 270; let o = '';
  const S = [['Day 1', { seeds: 14 }], ['Day 3', { n: 12, stage: 2, plantH: 34, pale: false }], ['Day 5', { n: 12, stage: 3, plantH: 60 }], ['Day 10', { n: 13, stage: 3, plantH: 104 }]];
  P.forEach(([x, y], i) => { o += D.rect(x, y, W, H, C.paper, { r: 20 }) + D.tray(x + 45, y + 200, 356, { h: 54, jitter: 0.16, ...S[i][1] }) + D.pill(x + 78, y + 38, S[i][0], { size: 27, fill: C.leafDark }); });
  return D.scene({ title: 'What the tray may look like on four days', desc: 'Seeds on day 1, little hooks on day 3, open leaves on day 6 and tall green plants on day 10.', topic: 'seeds' }, o);
})();

/* ---------- pk-05 ---------- */
/** One pea in a bag. st: 0 plump, 1 root tip, 2 long root, 3 root and shoot. */
const peaStage = (x, y, st) => {
  let o = '';
  if (st >= 3) o += D.path(`M${x + 24} ${y + 14} C${x + 58} ${y + 10} ${x + 46} ${y - 50} ${x + 46} ${y - 96}`, 'none', { stroke: '#7DB653', sw: 11 }) + [[-34, 206], [34, -26]].map(([, r]) => D.g(D.path('M0 0 C8 -17 32 -17 40 0 C32 17 8 17 0 0Z', C.leaf), { x: x + 46, y: y - 94, rot: r })).join('') + D.g(D.path('M0 0 C6 -12 24 -12 30 0 C24 12 6 12 0 0Z', C.leafLight), { x: x + 46, y: y - 96, rot: -90 });
  if (st >= 1) o += D.root(x + 14, y + 26, [0, 46, 128, 138][st], { w: [0, 11, 10, 10][st], bend: 9, hairs: st > 1, branches: st > 2 ? 4 : 0 });
  return o + D.seed(x, y, 'pea', 1.75);
};
scenes['pk-05'] = (() => {
  let o = '';
  const st = ['Day 1', 'Day 3', 'Day 5', 'Day 7'];
  st.forEach((d, i) => { const x = 28 + i * 231, w = 211; o += D.zipBag(x, 96, w, 372, D.rect(x + 12, 146, w - 24, 306, '#FFFFFF', { r: 6 }) + Array.from({ length: 5 }, (_, k) => D.line(x + 24, 180 + k * 60, x + w - 24, 180 + k * 60, '#E8EFEF', 3, { dash: '4 9' })).join('') + D.rect(x + 14, 334, w - 28, 20, '#F5D876', { op: 0.55 }) + [0.14, 0.32, 0.5, 0.68, 0.86].map((f) => D.line(x + w * f - 9, 344, x + w * f + 9, 344, C.grey, 4)).join('') + peaStage(x + w / 2 - (i === 3 ? 18 : 6), 298, i)) + D.rect(x + w / 2 - 44, 76, 88, 32, '#F5D876', { op: 0.92 }) + cap(x + w / 2, 536, d); });
  o += D.arrow(60, 568, 900, 568, { w: 7, head: 24, color: C.soft });
  return D.scene({ title: 'A pea wakes up in a clear bag', desc: 'Day 1 a plump pea, day 3 a short white root, day 5 a long root, day 7 a root going down and a green shoot going up.', topic: 'seeds' }, D.rect(0, 0, 960, 484, '#CFE6F1') + D.rect(0, 484, 960, 12, C.cardDark), o);
})();

/** Child figure standing on (x,y). pose: curl, down, up, open. */
const kid = (x, y, pose, { s = 1, k = 1, shirt = C.water, pants = '#3E5A78', hair = '#2B1D17', long = false } = {}) => {
  const sk = SKIN[k], limb = (d, c, w = 17) => D.path(d, 'none', { stroke: c, sw: w });
  const shoe = (px, py, dir = 0) => D.ellipse(px + dir * 5, py - 5, 16, 8, C.ink);
  const head = (hx, hy, closed) => (long ? D.path(`M${hx - 36} ${hy} Q${hx - 42} ${hy + 44} ${hx - 26} ${hy + 46} L${hx + 26} ${hy + 46} Q${hx + 42} ${hy + 44} ${hx + 36} ${hy}Z`, hair) : '') + D.circle(hx, hy, 34, sk) + D.path(`M${hx - 36} ${hy + 2} Q${hx - 38} ${hy - 38} ${hx} ${hy - 38} Q${hx + 38} ${hy - 38} ${hx + 36} ${hy + 2} Q${hx + 24} ${hy - 20} ${hx} ${hy - 17} Q${hx - 24} ${hy - 20} ${hx - 36} ${hy + 2}Z`, hair)
    + (closed ? D.path(`M${hx - 18} ${hy + 4} q6 5 12 0 M${hx + 6} ${hy + 4} q6 5 12 0`, 'none', { stroke: C.ink, sw: 3.5 }) : D.circle(hx - 12, hy + 3, 4, C.ink) + D.circle(hx + 12, hy + 3, 4, C.ink)) + D.path(`M${hx - 10} ${hy + 15} q10 9 20 0`, 'none', { stroke: C.ink, sw: 3.5 });
  let o = '';
  if (pose === 'curl') o = D.ellipse(0, -46, 56, 46, shirt) + D.path('M-50 -26 Q-46 -4 -20 -4 L20 -4 Q46 -4 50 -26 Q28 -62 0 -40 Q-28 -62 -50 -26Z', pants) + shoe(-20, 0) + shoe(20, 0) + limb('M-50 -52 Q-44 -22 -4 -30', shirt, 18) + limb('M50 -52 Q44 -22 4 -30', shirt, 18) + D.circle(-6, -30, 10, sk) + D.circle(8, -30, 10, sk) + head(0, -102, true);
  if (pose === 'down') o = limb('M-16 -58 L-50 -42 L-46 -10', pants, 22) + limb('M16 -58 L50 -42 L46 -10', pants, 22) + shoe(-48, 0, -1) + shoe(48, 0, 1) + D.rect(-30, -122, 60, 74, shirt, { r: 18 }) + limb('M-28 -106 L-22 -40', shirt, 18) + limb('M28 -106 L22 -40', shirt, 18) + limb('M-22 -40 L-14 -12', sk, 14) + limb('M22 -40 L14 -12', sk, 14) + head(0, -152);
  if (pose === 'up') o = limb('M-13 -62 L-13 -12', pants, 22) + limb('M13 -62 L13 -12', pants, 22) + shoe(-14, 0) + shoe(14, 0) + limb('M-24 -120 L-48 -176', shirt, 18) + limb('M24 -120 L48 -176', shirt, 18) + limb('M-48 -176 L-16 -236', sk, 14) + limb('M48 -176 L16 -236', sk, 14) + D.rect(-30, -134, 60, 80, shirt, { r: 18 }) + head(0, -166);
  if (pose === 'open') o = limb('M-15 -62 L-26 -12', pants, 22) + limb('M15 -62 L26 -12', pants, 22) + shoe(-28, 0, -1) + shoe(28, 0, 1) + limb('M-24 -118 L-62 -140', shirt, 18) + limb('M24 -118 L62 -140', shirt, 18) + limb('M-62 -140 L-94 -176', sk, 14) + limb('M62 -140 L94 -176', sk, 14) + D.rect(-30, -134, 60, 80, shirt, { r: 18 }) + head(0, -166);
  return D.g(o, { x, y, s });
};
/** Toy brick, one stud row on top. (x,y) = bottom left. */
const brick = (x, y, w, h, c) => D.rect(x, y - h, w, h, c, { r: 5 }) + [0.27, 0.73].map((f) => D.rect(x + w * f - w * 0.14, y - h - h * 0.14, w * 0.28, h * 0.16, c, { r: 3 })).join('') + D.rect(x, y - 7, w, 7, '#000', { op: 0.16, r: 3 }) + D.rect(x + 7, y - h + 8, w - 14, 6, '#fff', { op: 0.35, r: 3 });

/* ---------- pk-06 ---------- */
scenes['pk-06'] = (() => {
  const W = 446, bed = (x, crater) => {
    const y = 420, l = x + 42, r = x + W - 42;
    const top = crater ? `L${l + 14} 408 Q${l + 70} 402 ${l + 96} 424 Q${l + 130} 470 ${l + 176} 452 Q${l + 230} 412 ${l + 290} 398 L${r - 14} 392` : `L${l + 14} ${y - 6} Q${(l + r) / 2} ${y - 14} ${r - 14} ${y - 6}`;
    return D.path(`M${l + 14} 500 ${top} L${r - 14} 500Z`, C.coir) + Array.from({ length: 30 }, (_, i) => { const px = l + 26 + rnd(i) * (r - l - 66), py = 466 + rnd(i, 2) * 26; return D.line(px, py, px + 11, py - 3 + rnd(i, 3) * 6, i % 2 ? C.coirLight : C.coirDark, 4); }).join('') + (crater ? D.path(`M${l + 86} 432 Q${l + 130} 474 ${l + 182} 446 Q${l + 134} 436 ${l + 86} 432Z`, C.waterLight) : '')
      + D.path(`M${l} 404 L${l + 14} 506 L${r - 14} 506 L${r} 404`, 'none', { stroke: C.tray, sw: 10 });
  };
  let o = D.rect(24, 24, W, 552, C.paper, { r: 22 }) + D.rect(490, 24, W, 552, C.paper, { r: 22 });
  // left: mist
  o += bed(24, false) + Array.from({ length: 11 }, (_, i) => D.seed(96 + i * 30.5, 404 - Math.sin((i / 10) * Math.PI) * 4, 'radish', 0.78, i * 40)).join('');
  o += D.spray(338, 118, { s: 1.2, mist: false }) + Array.from({ length: 90 }, (_, i) => { const t = 0.05 + 0.95 * Math.sqrt(rnd(i, 5.3)); return D.circle(322 - t * (rnd(i, 2.9) * 240 - 14), 126 + t * 248, 5, C.water, { op: 0.8 }); }).join('');
  // right: pour
  o += bed(490, true) + D.path('M690 120 Q706 150 704 220 L700 444 L652 440 Q668 300 660 200 Q658 150 676 122Z', C.water) + D.path('M672 190 Q680 300 670 420', 'none', { stroke: '#fff', sw: 5, op: 0.6 });
  o += pitcher(618, 136, { s: 1, rot: 36 });
  o += [[622, 392, 0.9], [596, 352, 0.7], [738, 380, 0.9], [766, 334, 0.7]].map(([x, y, s]) => D.drop(x, y, s)).join('');
  o += Array.from({ length: 13 }, (_, i) => D.seed(876 - (i % 5) * 19 - Math.floor(i / 5) * 5, 384 - Math.floor(i / 5) * 16 + (i % 5) * 3, 'radish', 0.78, i * 40)).join('') + D.arrow(748, 292, 838, 334, { w: 8, head: 24, curve: 24 });
  o += cap(247, 556, 'soft mist') + cap(713, 556, 'big splash');
  return D.scene({ title: 'Soft mist and a big splash', desc: 'Under soft mist the seeds stay spread out. A hard pour digs a hole in the coir and washes the seeds into one corner.', topic: 'water' }, o);
})();

/* ---------- pk-07 ---------- */
scenes['pk-07'] = (() => {
  let o = D.rect(0, 0, 960, 600, '#E9F4EE') + D.rect(24, 24, 912, 380, '#CBE7F5', { r: 6 }) + D.sun(480, 96, 40) + D.rect(24, 24, 912, 380, 'none', { r: 6, stroke: '#fff', sw: 18 }) + D.rect(0, 462, 960, 26, C.cardDark) + D.rect(0, 488, 960, 112, C.paper);
  o += D.cup(130, 296, { w: 230, h: 168, fillH: 112, medium: C.coirDark, n: 4, plants: { species: 'radish', stage: 3, h: 150, jitter: 0.16 } });
  o += D.cup(600, 296, { w: 230, h: 168, fillH: 104, medium: C.coirLight, n: 4, plants: { species: 'radish', stage: 3, h: 150, jitter: 0.16, wilt: true } });
  o += D.g(D.drop(0, 0, 1.5), { x: 122, y: 544 }) + cap(160, 556, 'water', { anchor: 'start' }) + D.g(D.drop(0, 0, 1.5, '#B8C6C9'), { x: 584, y: 544 }) + D.line(556, 572, 612, 516, C.red, 8) + cap(630, 556, 'no water', { anchor: 'start' });
  return D.scene({ title: 'Two cups of sprouts, one with water and one without', desc: 'On the same windowsill, the watered sprouts stand up and the sprouts without water flop over.', topic: 'water' }, o);
})();

/* ---------- pk-08 ---------- */
scenes['pk-08'] = (() => {
  let o = D.rect(0, 486, 960, 114, '#E7C48F') + D.rect(0, 480, 960, 10, C.cardDark);
  o += D.windowPane(70, 48, 330, 340);
  o += D.cup(146, 330, { w: 180, h: 152, fillH: 96, n: 6, plants: { species: 'radish', stage: 3, h: 86, jitter: 0.12 } });
  // lifted, tilted box
  o += D.g(D.rect(-160, -150, 320, 260, C.card, { r: 4 }) + D.rect(-160, -150, 320, 260, 'none', { r: 4, stroke: C.cardDark, sw: 5 }) + D.path('M-160 -100 L160 -100', 'none', { stroke: C.cardDark, sw: 3 }) + D.rect(-30, -150, 60, 260, '#C89A60', { op: 0.6 }) + D.rect(-160, 92, 320, 18, '#3A3F3D'), { x: 716, y: 122, rot: 8, s: 0.56 });
  o += D.arrow(886, 250, 886, 130, { w: 9, head: 26 });
  o += D.cup(622, 330, { w: 180, h: 152, fillH: 96, n: 6, plants: { species: 'radish', stage: 3, h: 142, jitter: 0.12, pale: true } });
  o += D.sun(110, 543, 21) + cap(162, 556, 'in the light', { anchor: 'start' }) + D.moon(600, 543, 25) + cap(642, 556, 'in the dark', { anchor: 'start' });
  return D.scene({ title: 'Sprouts in the light and sprouts in the dark', desc: 'Sprouts by the window are short and green. Sprouts from under the box are tall and yellow.', topic: 'light' }, o);
})();
scenes['pk-08-b'] = (() => {
  let o = ''; const mix = [['#F2E58F', '#FBF6D3', '#FFF9D6', '#F2E58F'], ['#C9DA6A', '#F3E3C6', '#F4F6D0', '#D5E27E'], [C.leaf, '#F0B7C6', '#CFE8B4', C.leafLight]];
  ['box off', '1 day later', '2 days later'].forEach((t, i) => {
    const x = 24 + i * 308; let c = D.cup(x + 58, 330, { w: 180, h: 150, fillH: 96, n: 6, plants: { species: 'radish', stage: 3, h: 170, jitter: 0.12, pale: true } });
    if (i) c = c.replaceAll('#F2E58F', mix[i][0]).replaceAll('#FBF6D3', mix[i][1]).replaceAll('#FFF9D6', mix[i][2]);
    o += D.rect(x, 24, 296, 552, C.paper, { r: 22 }) + D.sun(x + 148, 92, 34) + c + cap(x + 148, 550, t);
  });
  for (const x of [326, 634]) o += D.circle(x, 400, 30, C.ink) + D.arrow(x - 17, 400, x + 18, 400, { color: '#fff', w: 6, head: 18 });
  return D.scene({ title: 'Yellow sprouts turning green', desc: 'When the box comes off, the sprouts are yellow. After about two days of light they are green, and still tall.', topic: 'light' }, o);
})();

/* ---------- pk-09 ---------- */
scenes['pk-09'] = (() => {
  const G = 150; let o = D.rect(0, 0, 960, G, '#DDF0F7') + D.rect(0, G, 960, 122, C.soil) + Array.from({ length: 60 }, (_, i) => D.circle(rnd(i) * 960, G + 16 + rnd(i, 2) * 98, 3 + rnd(i, 3) * 3, i % 2 ? '#6D5140' : '#2F2119')).join('') + D.rect(0, 272, 960, 328, C.paper);
  const xs = [128, 362, 596, 830];
  o += D.seed(xs[0], G + 44, 'radish', 1.9);
  o += D.root(xs[1] + 6, G + 44, 66, { w: 8, bend: 7 }) + D.seed(xs[1], G + 38, 'radish', 1.9);
  o += D.path(`M${xs[2]} ${G + 40} L${xs[2]} ${G + 6}`, 'none', { stroke: C.pink, sw: 8 }) + D.root(xs[2], G + 34, 80, { w: 6, bend: 7, branches: 2 }) + D.sprout(xs[2], G + 8, { stage: 2, h: 92 });
  o += D.path(`M${xs[3]} ${G + 40} L${xs[3]} ${G + 4}`, 'none', { stroke: C.pink, sw: 8 }) + D.root(xs[3], G + 34, 80, { w: 6, bend: 7, branches: 4 }) + D.sprout(xs[3], G + 8, { stage: 3, h: 96, leaf: 60 });
  const P = [['curl', 'Curl', 2, C.purple, '#8B4A2B', true], ['down', 'Reach down', 0, C.sunDeep, '#1D1512', false], ['up', 'Stretch up', 1, C.water, '#1D1512', true], ['open', 'Open', 0, C.leaf, '#1D1512', false]];
  P.forEach(([pose, word, k, shirt, hair, long], i) => { o += kid(xs[i], 528, pose, { s: 0.98, k, shirt, hair, long }) + cap(xs[i], 574, word, { size: 32 }) + (i ? D.line(xs[i] - 117, 296, xs[i] - 117, 576, '#E0E8E4', 3) : ''); });
  return D.scene({ title: 'Move like a sprout', desc: 'A seed and a curled-up child; a root and a child reaching down; a stem and a child stretching up; open leaves and a child with arms wide.', topic: 'structure' }, o);
})();

/* ---------- pk-10 ---------- */
const BR = [C.red, C.sun, C.water];
scenes['pk-10'] = (() => {
  const Y = 468, B = 112; let o = D.rect(0, Y, 960, 132, C.paper) + D.rect(0, Y, 960, 12, C.coir);
  const xs = [44, 326, 640], hs = [1, 2, 3];
  hs.forEach((n, i) => { const x = xs[i]; for (let j = 0; j < n; j++) o += brick(x, Y - j * B, 104, B - 4, BR[j]);
    o += D.sprout(x + 184 + n * 6, Y + 2, n === 1 ? { stage: 2, h: B - 2 } : { stage: 3, h: n * B - 10 - n * 4, leaf: 50 + n * 7 });
    o += D.line(x - 14, Y - n * B, x + 196 + n * 6, Y - n * B, C.ink, 3, { dash: '4 9' }) + cap(x + 112, 546, ['Day 4', 'Day 6', 'Day 8'][i]); });
  return D.scene({ title: 'Sprouts beside towers of toy bricks', desc: 'On day 4 the sprout is one brick tall, on day 6 two bricks and on day 8 three bricks.', topic: 'data' }, o, D.exampleTag(104, 52));
})();
scenes['pk-10-b'] = (() => {
  let o = D.rect(24, 24, 380, 552, C.paper, { r: 22 }) + D.rect(424, 24, 512, 552, C.paper, { r: 22 });
  const Y = 440, H = 270;
  o += D.path(`M70 ${Y} L358 ${Y} L340 540 L88 540Z`, C.coir) + D.path(`M58 ${Y - 14} L84 548 L344 548 L370 ${Y - 14}`, 'none', { stroke: C.soft, sw: 7 });
  o += D.sprout(276, Y + 2, { stage: 3, h: H - 32, leaf: 66 }) + D.rect(116, Y - H, 46, H, '#FFE08A', { r: 2, stroke: '#C9A33A', sw: 3 });
  o += D.rect(116, 66, 46, Y - H - 66 - 4, '#FFE08A', { r: 2, op: 0.45 }) + D.g(D.scissors(0, 0, { s: 0.8 }), { x: 122, y: 0 }).replace('translate(122 0)', `translate(112 ${Y - H - 2}) rotate(180)`);
  o += D.badge(64, 64, 1, { r: 26 }) + D.badge(464, 64, 2, { r: 26 });
  const x0 = 474, bw = 137; o += D.rect(x0, 134, bw * 3, 66, '#FFE08A', { r: 2, stroke: '#C9A33A', sw: 3 });
  for (let i = 0; i < 3; i++) o += D.rect(x0 + i * bw + 2, 232, bw - 4, 150, BR[i], { r: 6 }) + D.rect(x0 + i * bw + 2, 232 + 150 - 10, bw - 4, 10, '#000', { op: 0.16, r: 4 }) + D.text(x0 + (i + 0.5) * bw, 486, i + 1, { size: 84, weight: 700 });
  return D.scene({ title: 'How to measure a sprout with a paper strip', desc: 'Step 1: stand a paper strip beside the sprout and cut it level with the top. Step 2: lay the strip down and line up three toy bricks beside it.', topic: 'data' }, o);
})();

/* ---------- pk-11 ---------- */
/** One egg-carton cell seen from the front, rim at y. */
const cell = (x, y, w, h, n = '') => D.path(`M${x} ${y} L${x + w} ${y} L${x + w - w * 0.13} ${y + h - 18} Q${x + w - w * 0.16} ${y + h} ${x + w * 0.72} ${y + h} L${x + w * 0.28} ${y + h} Q${x + w * 0.16} ${y + h} ${x + w * 0.13} ${y + h - 18}Z`, '#B9A58C', { stroke: '#94805F', sw: 4 }) + D.rect(x - 4, y - 9, w + 8, 18, '#CBB99F', { r: 7, stroke: '#94805F', sw: 3 }) + (n ? D.circle(x + w / 2, y + h * 0.52, h * 0.3, C.paper) + D.text(x + w / 2, y + h * 0.52 + h * 0.155, n, { size: h * 0.44, weight: 700 }) : '');
/** Simple pea shoot, easy to count: one stem, one pair of leaves, a tip. */
const peaShoot = (x, y, h, L = 30, lean = 0, w = 8) => { const lf = (len, c) => D.path(`M0 0 C${len * 0.2} ${-len * 0.42} ${len * 0.85} ${-len * 0.42} ${len} 0 C${len * 0.85} ${len * 0.42} ${len * 0.2} ${len * 0.42} 0 0Z`, c); return D.path(`M${x} ${y} Q${x} ${y - h * 0.6} ${x + lean} ${y - h}`, 'none', { stroke: '#7DB653', sw: w }) + D.g([D.g(lf(L, C.leaf), { rot: -42 }), D.g(lf(L, C.leaf), { rot: -138 }), D.g(lf(L * 0.8, C.leafLight), { rot: -90 })], { x: x + lean, y: y - h + 3 }); };
const shoots = (cx, y, n, gap, L) => Array.from({ length: n }, (_, i) => { const k = i - (n - 1) / 2; return peaShoot(cx + k * gap, y, [270, 200, 245, 165, 220][i], L, k * 5); }).join('');
scenes['pk-11'] = (() => {
  const W = 176, Y = 396; let o = D.rect(0, 536, 960, 64, '#D8E0EC');
  for (let i = 0; i < 5; i++) { const x = 31 + i * 180, cx = x + W / 2 + 1; o += shoots(cx, Y + 6, i + 1, [0, 62, 46, 36, 29][i], [52, 44, 38, 33, 29][i]) + cell(x, Y, W + 2, 146, i + 1); }
  o += D.rect(24, Y - 11, 912, 22, '#CBB99F', { r: 9, stroke: '#94805F', sw: 4 }) + [0, 1, 2, 3, 4].map((i) => D.ellipse(31 + i * 180 + W / 2 + 1, Y - 9, W * 0.43, 8, C.coir)).join('');
  for (let i = 0; i < 5; i++) for (let j = 0; j <= i; j++) o += D.seed(32 + i * 180 + W / 2 + (j - i / 2) * 30, 566, 'pea', 0.58);
  return D.scene({ title: 'One to five sprouts in an egg carton', desc: 'Five egg-carton cells numbered 1 to 5 hold one, two, three, four and five pea shoots. The same number of peas is shown below each cell.', topic: 'data' }, o);
})();
scenes['pk-11-b'] = (() => {
  let o = D.rect(24, 24, 440, 552, C.paper, { r: 22 }) + D.rect(496, 24, 440, 552, C.paper, { r: 22 });
  const spots = [-124, -62, 0, 62, 124];
  const bed = (x) => D.path(`M${x + 50} 330 L${x + 390} 330 L${x + 366} 440 L${x + 74} 440Z`, C.coir) + D.path(`M${x + 44} 316 L${x + 70} 446 L${x + 370} 446 L${x + 396} 316`, 'none', { stroke: '#94805F', sw: 10 });
  o += bed(24) + handDown(244 + 124, 326, { k: 1, len: 190 }) + spots.map((d) => D.ellipse(244 + d, 378, 24, 21, C.coirDark) + D.seed(244 + d, 378, 'pea', 0.85)).join('');
  o += bed(496); spots.forEach((d, i) => { const x = 716 + d; if (i !== 3) o += D.path(`M${x} 372 L${x} 326`, 'none', { stroke: '#7DB653', sw: 7 }) + D.sprout(x, 332, { species: 'pea', h: [190, 150, 210, 0, 170][i], leaf: 0.72 }); o += D.seed(x, 378, 'pea', 0.85); });
  o += D.circle(716 + 62, 378, 31, 'none', { stroke: C.pink, sw: 6 });
  o += cap(244, 532, '5 seeds', { size: 44 }) + cap(716, 532, '4 sprouts', { size: 44, fill: C.leafDark }) + D.circle(480, 380, 32, C.ink) + D.arrow(462, 380, 500, 380, { color: '#fff', w: 6, head: 18 });
  return D.scene({ title: 'Five seeds and four sprouts', desc: 'Five peas are planted. Later, four have shoots and one has not sprouted.', topic: 'data' }, o);
})();

/* ---------- pk-12 ---------- */
scenes['pk-12'] = (() => {
  const items = [['green', C.leaf], ['pink', C.pink], ['purple', C.purple], ['yellow', '#F0DC6A'], ['white', '#FFFEFA']]; let o = '';
  items.forEach(([n, c], i) => {
    const w = 170, x = 28 + i * 183.5, cx = x + w / 2;
    o += D.rect(x, 24, w, 552, C.paper, { r: 12 }) + D.path(`M${x} 36 Q${x} 24 ${x + 12} 24 L${x + w - 12} 24 Q${x + w} 24 ${x + w} 36 L${x + w} 206 L${x} 206Z`, c) + (n === 'white' ? D.rect(x, 24, w, 552, 'none', { r: 12, stroke: C.line, sw: 3 }) + D.line(x, 206, x + w, 206, C.line, 3) : '') + cap(cx, 556, n);
    if (n === 'green') o += D.sprout(cx, 372, { h: 60, leaf: 74, tone: 'green' }) + D.sprout(cx, 496, { h: 60, leaf: 74, tone: 'green' });
    if (n === 'pink') o += D.sprout(cx, 490, { h: 200, leaf: 56 });
    if (n === 'purple') o += D.sprout(cx, 490, { h: 170, leaf: 66, tone: 'purple' });
    if (n === 'yellow') o += D.sprout(cx, 490, { h: 210, leaf: 58, pale: true });
    if (n === 'white') o += D.rect(x + 3, 300, w - 6, 206, C.soil) + D.path(`M${cx} 312 L${cx} 268`, 'none', { stroke: C.pink, sw: 9 }) + D.sprout(cx, 302, { h: 48, leaf: 34 }) + D.root(cx, 306, 176, { w: 10, bend: 12, branches: 4 });
  });
  return D.scene({ title: 'Color cards matched to sprout parts', desc: 'Green card with green leaves, pink card with a pink radish stem, purple card with a purple sprout, yellow card with a sprout grown in the dark, white card with a root.', topic: 'chemistry' }, o);
})();

/* ---------- pk-13 ---------- */
const openHand = (x, y, s, k) => D.g(D.path('M-34 60 L-34 0 Q-34 -14 0 -14 Q34 -14 34 0 L34 60Z', SKIN[k]) + [[-26, -58], [-9, -70], [9, -67], [26, -50]].map(([d, t]) => D.line(d, 0, d * 1.25, t, SKIN[k], 16)).join('') + D.line(28, 34, 58, 2, SKIN[k], 17) + D.path('M-22 14 Q-2 24 20 10 M-18 34 Q0 30 14 40', 'none', { stroke: SKIN_LINE[k], sw: 3 }), { x, y, s });
const eye = (x, y, s) => D.g(D.path('M-62 0 Q0 -56 62 0 Q0 52 -62 0Z', '#FFFFFF', { stroke: C.ink, sw: 6 }) + D.circle(0, -1, 24, '#7A4A21') + D.circle(0, -1, 11, C.ink) + D.circle(7, -9, 5, '#fff') + [[-44, -26, -56, -42], [-17, -38, -22, -58], [17, -38, 22, -58], [44, -26, 56, -42]].map((l) => D.line(...l, C.ink, 5)).join(''), { x, y, s });
const nose = (x, y, s, k) => D.g(D.path('M-12 -64 Q-10 -16 -36 16 Q-50 44 -22 46 Q0 58 22 46 Q50 44 36 16 Q10 -16 12 -64Z', SKIN[k]) + D.path('M-36 16 Q-50 44 -22 46 Q0 58 22 46 Q50 44 36 16', 'none', { stroke: SKIN_LINE[k], sw: 5 }) + D.ellipse(-16, 38, 9, 5.5, SKIN_LINE[k]) + D.ellipse(16, 38, 9, 5.5, SKIN_LINE[k]), { x, y, s });
const ear = (x, y, s, k) => D.g(D.path('M-20 52 C-34 20 -46 -4 -36 -34 C-24 -68 32 -68 42 -26 C48 6 22 18 16 40 C10 66 -14 70 -20 52Z', SKIN[k]) + D.path('M-18 -10 C-24 -42 20 -46 22 -20 C24 2 0 4 2 26 M-6 -4 C-4 -20 8 -18 6 -8', 'none', { stroke: SKIN_LINE[k], sw: 6 }), { x, y, s });
scenes['pk-13'] = (() => {
  const P = [[150, 168, 'look'], [810, 168, 'smell'], [150, 430, 'touch'], [810, 430, 'listen']]; let o = '';
  for (const [x, y] of P) o += D.line(x, y, 480, 290, '#E8A897', 9, { dash: '2 18' });
  o += D.circle(480, 268, 182, C.paper) + D.bunch(480, 396, { h: 184, n: 6 });
  for (const [x, y, t] of P) o += D.circle(x, y, 104, C.paper) + D.pill(x, y + 116, t, { size: 30, fill: C.ink });
  o += eye(150, 166, 1.15) + nose(810, 172, 1.2, 1) + openHand(150, 440, 1.05, 0) + ear(796, 428, 1.12, 2) + [18, 34].map((r) => D.path(`M${862 + r * 0.5} ${428 - r} q${r * 0.55} ${r} 0 ${r * 2}`, 'none', { stroke: C.water, sw: 5 })).join('');
  o += D.g(D.path('M-44 0 Q-22 -26 0 -12 Q22 -26 44 0 Q0 40 -44 0Z', '#D9707A') + D.path('M-40 0 Q0 10 40 0', 'none', { stroke: '#8E2F3C', sw: 4 }) + D.circle(0, 2, 58, 'none', { stroke: C.red, sw: 9 }) + D.line(-41, -39, 41, 43, C.red, 9), { x: 480, y: 514, s: 0.95 });
  return D.scene({ title: 'Four senses for exploring sprouts', desc: 'An eye, a nose, a hand and an ear around a bunch of sprouts. A mouth is crossed out: no tasting.', topic: 'food' }, o);
})();

/* ---------- pk-14 ---------- */
scenes['pk-14'] = (() => {
  const W = 400, H = 380, Y = 96, xs = [36, 524]; let o = '';
  const plastic = (x) => D.spoon(x + 296, Y + 262, { s: 1.25, rot: -72, fill: C.pink });
  const leaf = (x, y, rot, fresh) => D.g(D.path('M0 0 C14 -46 72 -56 88 -20 Q92 -6 76 0 Q92 6 88 20 C72 56 14 46 0 0Z', C.leaf, fresh ? {} : { op: 1 }) + D.path('M-26 0 L60 0', 'none', { stroke: '#CFE8B4', sw: 5 }), { x, y, rot });
  const left = leaf(xs[0] + 96, Y + 178, -28, true) + leaf(xs[0] + 66, Y + 306, 16, true) + plastic(xs[0]);
  const x = xs[1], gone = (px, py, rot) => D.g(D.path('M0 0 C14 -46 72 -56 88 -20 Q92 -6 76 0 Q92 6 88 20 C72 56 14 46 0 0Z', 'none', { stroke: '#D9C7AE', sw: 4, dash: '3 12' }) + [[20, -10], [46, 14], [62, -14], [36, -24], [74, 10]].map(([a, b], i) => D.path(`M${a} ${b} l${9 + i} -4 l4 8 l-8 5Z`, i % 2 ? '#8A6A3E' : '#6F5330')).join(''), { x: px, y: py, rot });
  const right = gone(x + 96, Y + 178, -28) + gone(x + 66, Y + 306, 16) + plastic(x);
  const bits = (bx) => Array.from({ length: 46 }, (_, i) => D.circle(bx + 16 + rnd(i) * (W - 32), Y + 78 + rnd(i, 2) * (H - 96), 3 + rnd(i, 3) * 3, i % 2 ? '#6D5140' : '#2F2119')).join('');
  o += D.soilTub(xs[0], Y, W, H, bits(xs[0]) + left) + D.soilTub(xs[1], Y, W, H, bits(xs[1]) + right);
  o += D.circle(480, 290, 36, C.ink) + D.arrow(459, 290, 503, 290, { color: '#fff', w: 7, head: 20 });
  o += D.pill(xs[0] + W / 2, 54, 'first day', { size: 30, fill: C.leafDark }) + D.pill(xs[1] + W / 2, 54, '3 weeks later', { size: 30, fill: C.leafDark });
  o += cap(236, 542, 'leaf and spoon') + cap(724, 542, 'only the spoon');
  return D.scene({ title: 'A leaf and a plastic spoon in soil', desc: 'On the first day, two green leaves and a plastic spoon are buried in a clear tub of soil. Three weeks later the leaves are brown crumbs and the spoon looks the same.', topic: 'earth' }, o);
})();

export default scenes;
