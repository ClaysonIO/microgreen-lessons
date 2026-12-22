import * as D from '../draw.mjs';
const { C } = D;
const scenes = {};

/* ---------- helpers for this file ---------- */
/** Pea with a young root curling out of it. */
const sproutedPea = (x, y, s = 1, rot = 0) => D.g(D.path('M10 14 C26 24 24 40 14 50', 'none', { stroke: C.rootLine, sw: 10 }) + D.path('M10 14 C26 24 24 40 14 50', 'none', { stroke: C.root, sw: 7 }) + D.seed(0, 0, 'pea', 1), { x, y, s, rot });
/** Dry, wrinkled pea. */
const dryPea = (x, y, s = 1, rot = 0) => D.g(D.circle(0, 0, 20, '#C9BE7A') + D.path('M-11 -8 Q-2 -3 8 -11 M-13 4 Q-2 0 2 9 M6 2 Q12 0 14 -4', 'none', { stroke: '#9A8D4B', sw: 2.6 }), { x, y, s, rot });
/** Boiled pea: dull, split coat. */
const boiledPea = (x, y, s = 1, rot = 0) => D.g(D.circle(0, 0, 21, '#C6C29A') + D.path('M-12 -12 Q0 -4 12 -13', 'none', { stroke: '#8F8B63', sw: 3 }), { x, y, s, rot });
const BTB = { yellow: '#F2CE1B', green: '#5FAE4E', blue: '#2B78C5' };

scenes['68-01'] = (() => {
  const kinds = [['No peas', 'control', BTB.blue, null], ['Dry peas', 'resting', BTB.blue, dryPea], ['Boiled peas', 'dead', BTB.blue, boiledPea], ['Sprouting peas', 'alive, growing', BTB.yellow, sproutedPea]];
  const pos = [[26, 240], [65, 243], [104, 240], [45, 207], [85, 208], [65, 175]];
  let o = '';
  kinds.forEach(([name, sub, liq, draw], i) => {
    const x = 40 + i * 227, y = 104, w = 200, h = 258;
    o += D.text(x + w / 2, 54, name, { size: 27, weight: 700 }) + D.text(x + w / 2, 83, sub, { size: 21, fill: C.soft });
    o += D.rect(x, y + 12, w, h, C.glass, { r: 20 });
    // vial of indicator
    const vx = x + 128, vy = y + 122;
    if (draw) pos.forEach(([a, b], k) => { o += draw(x + a, y + b, 0.93, draw === sproutedPea ? [200, 235, 160, 190, 170, 215][k] : k * 50); });
    o += D.rect(vx + 1, vy + 40, 56, 99, liq, { r: 9 }) + D.rect(vx, vy, 58, 140, 'none', { r: 10, stroke: C.ink, sw: 3.5 });
    if (draw === sproutedPea) {
      [[22, 112, 10], [44, 90, 13], [112, 84, 13], [140, 96, 10], [158, 116, 8]].forEach(([a, b, r]) => { o += D.circle(x + a, y + b, r, C.paper, { stroke: C.soft, sw: 2.5 }); });
      o += D.text(x + 96, y + 66, 'CO₂', { size: 24, weight: 700 }) + D.arrow(x + 157, y + 130, x + 157, y + 158, { w: 4, head: 13 });
    }
    // jar outline, film, band
    o += D.rect(x, y + 12, w, h, 'none', { r: 20, stroke: C.soft, sw: 5 });
    o += D.path(`M${x - 6} ${y + 34} Q${x - 2} ${y + 6} ${x + 18} ${y + 6} L${x + w - 18} ${y + 6} Q${x + w + 2} ${y + 6} ${x + w + 6} ${y + 34}`, '#EAF6FA', { stroke: C.metal, sw: 3, op: 0.9 }) + D.rect(x - 5, y + 25, w + 10, 9, C.pink, { r: 4 });
  });
  // colour key
  o += D.panel(40, 398, 880, 176) + D.text(480, 432, 'What the indicator color means', { size: 25, weight: 700 });
  const kx = 92, kw = 776, seg = [[BTB.yellow, 'Yellow', 'below about pH 6', C.ink], [BTB.green, 'Green', 'near neutral, pH 7', '#fff'], [BTB.blue, 'Blue', 'above about pH 7.6', '#fff']];
  seg.forEach(([c, n, t, tc], i) => { const x = kx + (i * kw) / 3; o += D.rect(x, 450, kw / 3, 44, c) + D.text(x + kw / 6, 481, n, { size: 25, weight: 700, fill: tc }) + D.text(x + kw / 6, 522, t, { size: 21 }); });
  o += D.arrow(770, 550, 190, 550, { w: 4, head: 14 }) + D.rect(312, 536, 336, 28, C.paper) + D.text(480, 557, 'more carbon dioxide dissolved', { size: 21, weight: 700 });
  return D.scene({ title: 'Which jar changes the indicator?', desc: 'Four covered jars, each with a small vial of indicator. The indicator is blue with no peas, dry peas and boiled peas. It is yellow with sprouting peas.', topic: 'seeds' }, o);
})();

scenes['68-02'] = (() => {
  const ax = D.axes(116, 66, 480, 400, { xr: [0, 24], yr: [0, 120], xTicks: [0, 4, 8, 12, 16, 20, 24], yTicks: [0, 20, 40, 60, 80, 100, 120].map((v) => [v, v + '%']), xLabel: 'Hours in water', yLabel: 'Gain in mass' });
  let o = D.rect(20, 24, 600, 552, C.paper, { r: 18 }) + ax.svg;
  const live = [[0, 0], [0.5, 12], [1, 22], [2, 40], [4, 64], [24, 102]], dead = [[0, 0], [0.5, 15], [2, 46], [24, 96]];
  const curve = (pts, tau) => { const top = pts.at(-1)[1]; const P = []; for (let t = 0; t <= 24; t += 0.25) P.push([t, top * (1 - Math.exp(-Math.pow(t / tau, 0.82)))]); return P; };
  o += D.series(ax, curve(dead, 3.0), { color: C.coir, w: 4, dots: 0, dash: '10 9' }) + D.series(ax, curve(live, 4.0), { color: C.leaf, w: 5, dots: 0 });
  o += D.points(ax, dead, { color: C.coir, r: 9 }) + D.points(ax, live, { color: C.leaf, r: 9 });
  o += D.text(ax.X(23.4), ax.Y(109), 'live peas', { size: 23, weight: 700, fill: C.leafDark, anchor: 'end' }) + D.text(ax.X(23.4), ax.Y(80), 'heat-killed peas', { size: 23, weight: 700, fill: C.coirDark, anchor: 'end' });
  o += D.exampleTag(500, 432);
  // right panel
  o += D.panel(640, 24, 296, 330, '20 live peas');
  o += dryPea(722, 150, 1.75) + D.g(D.seed(0, 0, 'pea', 1.75 * 1.264), { x: 856, y: 150 });
  o += D.arrow(766, 150, 798, 150, { color: C.water, w: 5, head: 15 });
  o += D.text(722, 232, '0 h', { size: 22 }) + D.text(856, 232, '24 h', { size: 22 }) + D.text(722, 268, '5.0 g', { size: 30, weight: 700 }) + D.text(856, 268, '10.1 g', { size: 30, weight: 700 });
  o += D.drop(700, 318, 0.75) + D.text(724, 328, '5.1 g of water in', { size: 22, weight: 700, anchor: 'start' });
  o += D.panel(640, 374, 296, 202, 'Percent gain') + D.text(788, 456, 'mass gained', { size: 23 }) + D.line(704, 468, 872, 468, C.ink, 3) + D.text(788, 494, 'starting mass', { size: 23 });
  o += D.text(788, 545, '5.1 ÷ 5.0 = 102%', { size: 26, weight: 700, fill: C.leafDark });
  return D.scene({ title: 'Peas soak up water quickly, then slowly', desc: 'A graph of percent gain in mass over 24 hours for live and heat-killed peas. Both rise fast and level off near 100 percent.', topic: 'seeds' }, o);
})();

scenes['68-03'] = (() => {
  const xs = [138, 366, 594, 822], doses = [[0, 8], [2, 6], [4, 4], [8, 0]], len = [62, 50, 30, 12], sprouted = [10, 9, 7, 4];
  const ext = '#8C8A2E';
  let o = '';
  const p10 = [[-52, -46], [0, -58], [52, -46], [-66, 2], [-22, -8], [22, -8], [64, 2], [-40, 44], [4, 40], [44, 46]];
  xs.forEach((cx, i) => {
    o += D.text(cx, 50, ['0%', '25%', '50%', '100%'][i], { size: 36, weight: 700 }) + D.text(cx, 78, i ? 'extract' : 'water only: control', { size: 21, fill: C.soft });
    o += D.circle(cx, 196, 104, C.glass, { stroke: C.metal, sw: 5 }) + D.circle(cx, 196, 95, ['#FAFBF6', '#F3F1DC', '#EAE7C4', '#DBD69E'][i]);
    p10.forEach(([a, b], k) => {
      const x = cx + a, y = 192 + b, L = len[i] * (0.8 + ((k * 7) % 5) * 0.09) * 0.72, sw = (k % 2 ? 1 : -1) * 8;
      if (k < sprouted[i]) { const d = `M${x} ${y} q${sw} ${L * 0.5} ${-sw * 0.4} ${L}`; o += D.path(d, 'none', { stroke: '#B7A97C', sw: 6.5 }) + D.path(d, 'none', { stroke: '#fff', sw: 4 }); }
      o += D.seed(x, y, 'radish', 0.62, k * 33);
    });
  });
  // mixing tubes
  o += D.rect(24, 326, 912, 250, C.paper, { r: 18 }) + D.text(480, 362, 'Mix 8 mL for each dish', { size: 25, weight: 700 });
  xs.forEach((cx, i) => {
    const [e, w] = doses[i], u = 16.5, bot = 538, tw = 56, x = cx - 74;
    o += D.rect(x, bot - w * u - e * u, tw, w * u + (e ? 0 : 9), C.waterLight) + (e ? D.rect(x, bot - e * u, tw, e * u + 9, ext, { r: 0 }) : '');
    for (let k = 1; k < 8; k++) o += D.line(x + tw - 14, bot - k * u, x + tw, bot - k * u, C.ink, 1.5);
    o += D.path(`M${x} ${bot - 8 * u - 18} L${x} ${bot} Q${x} ${bot + 10} ${x + 10} ${bot + 10} L${x + tw - 10} ${bot + 10} Q${x + tw} ${bot + 10} ${x + tw} ${bot} L${x + tw} ${bot - 8 * u - 18}`, 'none', { stroke: C.soft, sw: 4 });
    if (w) o += D.text(x + tw + 14, e ? bot - e * u - w * u * 0.5 + 8 : bot - 4 * u + 8, `${w} mL`, { size: 22, weight: 700, anchor: 'start', fill: '#1F6FA5' }) + D.text(x + tw + 14, (e ? bot - e * u - w * u * 0.5 : bot - 4 * u) + 30, 'water', { size: 20, anchor: 'start' });
    if (e) o += D.text(x + tw + 14, bot - e * u * 0.5 + (e === 2 ? 2 : 8), `${e} mL`, { size: 22, weight: 700, anchor: 'start', fill: '#66641A' }) + D.text(x + tw + 14, bot - e * u * 0.5 + (e === 2 ? 24 : 30), 'extract', { size: 20, anchor: 'start' });
  });
  o += D.exampleTag(846, 354);
  return D.scene({ title: 'A dilution series tests a sunflower extract', desc: 'Four dishes of radish seed in 0, 25, 50 and 100 percent sunflower extract. In this example roots are shorter and fewer seeds sprout as the extract gets stronger. Tubes show how each 8 milliliter mix is made.', topic: 'seeds' }, o);
})();

scenes['68-04'] = (() => {
  let o = '';
  o += D.text(40, 130, 'Same\nseeding rate,\nbigger area', { size: 23, weight: 700, anchor: 'start', fill: C.leafDark, lh: 1.3 });
  const cx = 264;
  o += D.circle(cx, 176, 46, C.trayLight) + D.circle(cx, 176, 40, C.coir) + Array.from({ length: 40 }, (_, k) => { const a = k * 2.399, d = 34 * Math.sqrt((k + 0.5) / 40); return D.circle(cx + Math.cos(a) * d, 176 + Math.sin(a) * d, 2.5, '#E7A27E'); }).join('');
  o += D.rect(400, 106, 226, 140, C.tray, { r: 10 }) + D.rect(409, 115, 208, 122, C.coir, { r: 4 });
  for (let r = 0; r < 11; r++) for (let c = 0; c < 18; c++) o += D.circle(417 + c * 11.3 + ((r * 5 + c * 3) % 4) - 1, 122 + r * 10.9 + ((c * 7 + r) % 4) - 1, 2.4, '#E7A27E');
  o += D.rect(708, 40, 9, 236, C.metal) + D.rect(919, 40, 9, 236, C.metal);
  for (let s = 0; s < 4; s++) { const y = 98 + s * 56; o += D.rect(708, y, 220, 7, C.metal) + D.rect(728, y - 50, 180, 6, '#FFD23F', { r: 3 }); for (let t = 0; t < 4; t++) { const x = 720 + t * 50; o += Array.from({ length: 6 }, (_, k) => D.sprout(x + 7 + k * 6.6, y - 12, { h: 15, leaf: 7 })).join('') + D.rect(x, y - 12, 45, 12, C.tray, { r: 3 }); } }
  o += D.arrow(322, 176, 390, 176, { color: C.pink, w: 7, head: 20 }) + D.pill(354, 138, '× 25', { fill: C.pink, size: 24, pad: 11 }) + D.arrow(636, 176, 698, 176, { color: C.pink, w: 7, head: 20 }) + D.pill(666, 138, '× 16', { fill: C.pink, size: 24, pad: 10 });
  o += D.rect(24, 300, 912, 276, C.paper, { r: 18 });
  const cols = [cx, 513, 804];
  [['Cup', 'Tray', 'Rack of 16 trays'], ['50 cm²', '1,250 cm²', '20,000 cm²'], ['1.68 g', '42 g', '672 g']].forEach((r, i) => r.forEach((t, k) => { o += D.text(cols[k], [344, 412, 484][i], t, { size: i ? 32 : 26, weight: 700, fill: i === 2 ? C.pink : C.ink }); }));
  o += D.text(50, 410, 'Area', { size: 25, weight: 700, anchor: 'start' }) + D.text(50, 482, 'Radish seed', { size: 25, weight: 700, anchor: 'start' });
  o += [364, 434, 508].map((y) => D.line(50, y, 910, y, C.line, 2)).join('');
  o += D.text(480, 552, 'seed ÷ area is always 0.0336 g per cm²', { size: 27, weight: 700, fill: C.leafDark });
  return D.scene({ title: 'One seeding rate, three sizes', desc: 'A cup of 50 square centimeters needs 1.68 grams of radish seed. A tray is 25 times larger and needs 42 grams. A rack of 16 trays needs 672 grams.', topic: 'data' }, o);
})();

scenes['68-04-b'] = (() => {
  const ax = D.axes(140, 60, 540, 420, { xr: [0, 1250], yr: [0, 160], xTicks: [0, 250, 500, 750, [1000, '1,000'], [1250, '1,250']], yTicks: [0, 40, 80, 120, 160], xLabel: 'Growing area (cm²)', yLabel: 'Seed needed (g)' });
  let o = D.rect(24, 24, 912, 552, C.paper, { r: 18 }) + ax.svg;
  const S = [['pea', 150, C.leaf, C.leafDark], ['sunflower', 48, C.sunDeep, '#9A5600'], ['radish', 42, C.pink, C.pink]];
  S.forEach(([n, m, c]) => { o += D.series(ax, [[0, 0], [1250, m]], { color: c, w: 5, dots: 0 }) + D.points(ax, [[1250, m]], { color: c, r: 10 }); });
  o += D.line(ax.X(625), ax.Y(0), ax.X(625), ax.Y(75), C.soft, 3, { dash: '8 8' }) + D.line(ax.X(0), ax.Y(75), ax.X(625), ax.Y(75), C.soft, 3, { dash: '8 8' }) + D.points(ax, [[625, 75]], { color: C.leafDark, r: 9 });
  o += D.text(ax.X(300), ax.Y(97), 'half a tray of pea: 75 g', { size: 22, weight: 700, fill: C.leafDark });
  o += D.seed(724, ax.Y(150), 'pea', 0.9) + D.text(754, ax.Y(150) + 8, 'pea 150 g', { size: 24, weight: 700, anchor: 'start', fill: C.leafDark });
  o += D.seed(724, ax.Y(48) - 14, 'sunflower', 0.75) + D.text(744, ax.Y(48) - 8, 'sunflower 48 g', { size: 22, weight: 700, anchor: 'start', fill: '#9A5600' });
  o += D.seed(724, ax.Y(42) + 24, 'radish', 0.9) + D.text(744, ax.Y(42) + 32, 'radish 42 g', { size: 22, weight: 700, anchor: 'start', fill: C.pink });
  return D.scene({ title: 'Seed needed is proportional to area', desc: 'Straight lines from zero for pea, sunflower and radish. At 1,250 square centimeters the values are 150, 48 and 42 grams.', topic: 'data' }, o);
})();

/* 68-05: one invented patch, 20 x 20 cm, as 100 squares of 2 x 2 cm. Total 466 plants. */
const PATCH = [[6, 4, 3, 5, 2, 1, 7, 7, 2, 4], [5, 4, 4, 2, 4, 3, 6, 5, 3, 2], [7, 4, 7, 2, 5, 3, 5, 2, 2, 1], [6, 4, 5, 9, 6, 9, 3, 6, 2, 3], [8, 8, 4, 6, 2, 4, 2, 3, 7, 2], [4, 9, 9, 9, 5, 4, 3, 7, 4, 4], [6, 5, 6, 6, 7, 3, 4, 4, 3, 2], [9, 6, 6, 3, 8, 2, 4, 5, 5, 2], [6, 2, 9, 8, 2, 9, 5, 4, 2, 5], [6, 4, 4, 5, 2, 2, 4, 7, 7, 3]];
/** Tiny brassica seedling from above. */
const topView = (x, y, s = 1, rot = 0) => D.g(D.path('M0 0 C-3 -7 -11 -8 -11 -2 Q-12 0 -11 2 C-11 8 -3 7 0 0Z M0 0 C3 -7 11 -8 11 -2 Q12 0 11 2 C11 8 3 7 0 0Z', C.leaf) + D.circle(0, 0, 1.8, '#D7F0B8'), { x, y, s, rot });
const patchCell = (x, y, c, n, seed) => { const order = [4, 0, 8, 2, 6, 1, 7, 3, 5]; let o = ''; for (let k = 0; k < n; k++) { const q = order[(k + (n > 5 ? 0 : seed % 2)) % 9], jx = ((seed * 7 + k * 5) % 5) - 2, jy = ((seed * 3 + k * 7) % 5) - 2; o += topView(x + c * (0.22 + 0.28 * (q % 3)) + jx * c * 0.018, y + c * (0.22 + 0.28 * Math.floor(q / 3)) + jy * c * 0.018, c / 78, ((seed * 47 + k * 71) % 180) - 90); } return o; };

scenes['68-05'] = (() => {
  const x0 = 66, y0 = 62, c = 50, pick = [[3, 5], [0, 4], [9, 2], [5, 8], [9, 9]];
  const isP = (r, k) => pick.some(([a, b]) => a === r && b === k);
  let o = D.rect(x0 - 10, y0 - 10, c * 10 + 20, c * 10 + 20, C.tray, { r: 12 }) + D.rect(x0, y0, c * 10, c * 10, '#D8BE9E');
  PATCH.forEach((row, r) => row.forEach((n, k) => { const x = x0 + k * c, y = y0 + r * c; if (isP(r, k)) o += D.rect(x, y, c, c, '#FFF6D6'); o += patchCell(x, y, c, n, r * 10 + k); }));
  for (let i = 1; i < 10; i++) o += D.line(x0 + i * c, y0, x0 + i * c, y0 + 10 * c, '#8A6B4A', 1.2) + D.line(x0, y0 + i * c, x0 + 10 * c, y0 + i * c, '#8A6B4A', 1.2);
  pick.forEach(([r, k]) => { o += D.rect(x0 + k * c, y0 + r * c, c, c, 'none', { stroke: C.pink, sw: 5, r: 3 }); });
  for (let i = 0; i < 10; i++) o += D.text(x0 + (i + 0.5) * c, 40, i, { size: 20, weight: 700 }) + D.text(38, y0 + (i + 0.5) * c + 7, i, { size: 20, weight: 700 });
  // right side
  const X = 776;
  o += D.panel(604, 40, 332, 252) + D.text(X, 78, '5 random squares', { size: 26, weight: 700, fill: C.pink });
  pick.forEach(([r, k], i) => { const x = 620 + i * 61; o += D.rect(x, 98, 54, 54, '#FFF6D6', { stroke: C.pink, sw: 4, r: 4 }) + D.text(x + 27, 135, PATCH[r][k], { size: 28, weight: 700 }); });
  o += D.text(X, 194, '22 plants ÷ 5 squares', { size: 24 }) + D.text(X, 226, '= 4.4 in each square', { size: 24 }) + D.text(X, 268, '4.4 × 100 squares = 440', { size: 25, weight: 700 });
  o += D.panel(604, 312, 332, 118) + D.text(X, 354, 'Every plant counted', { size: 25, weight: 700, fill: C.leafDark }) + D.text(X, 406, '466', { size: 46, weight: 700 });
  o += D.panel(604, 450, 332, 122) + D.text(X, 490, 'Estimate is 26 too low', { size: 25, weight: 700 }) + D.text(X, 526, '26 ÷ 466 = 5.6%', { size: 25 }) + D.text(X, 556, 'example patch', { size: 20, fill: C.soft });
  return D.scene({ title: 'Estimating a crowd from five random squares', desc: 'A patch of seedlings seen from above, divided into 100 squares. Five random squares hold 9, 2, 4, 4 and 3 plants, giving an estimate of 440. The full count is 466.', topic: 'data' }, o);
})();

scenes['68-05-b'] = (() => {
  const S = [['3 squares', [233, 233, 267, 300, 300, 300, 333, 367, 367, 367, 433, 433, 433, 533, 533, 567, 567, 600, 667, 733], C.sunDeep], ['10 squares', [330, 330, 350, 390, 430, 450, 460, 460, 470, 470, 480, 490, 490, 490, 490, 540, 570, 590, 640, 670], C.water], ['25 squares', [364, 416, 416, 420, 428, 436, 452, 452, 452, 460, 464, 476, 476, 484, 488, 492, 496, 496, 508, 536], C.leaf]];
  const X = (v) => 236 + ((v - 200) / 600) * 660; let o = D.rect(24, 24, 912, 552, C.paper, { r: 18 });
  o += D.text(480, 64, '20 groups, each sampling the same patch', { size: 25, weight: 700 });
  o += D.line(X(466), 112, X(466), 494, C.ink, 3, { dash: '9 8' }) + D.text(X(466), 100, 'true count 466', { size: 21, weight: 700 });
  S.forEach(([n, v, c], i) => {
    const y = 226 + i * 134; o += D.line(236, y, 896, y, C.line, 3) + D.text(52, y - 30, n, { size: 24, weight: 700, anchor: 'start' }) + D.text(52, y - 2, 'per group', { size: 20, anchor: 'start', fill: C.soft });
    const bin = {}; v.forEach((e) => { const b = Math.round(e / 25) * 25; bin[b] = (bin[b] || 0) + 1; o += D.circle(X(b), y - 14 - (bin[b] - 1) * 19, 9, c); });
  });
  for (let v = 200; v <= 800; v += 100) o += D.line(X(v), 494, X(v), 502, C.ink, 2) + D.text(X(v), 526, v, { size: 20 });
  o += D.line(236, 494, 896, 494, C.ink, 3) + D.text(566, 560, 'estimated number of plants', { size: 22, weight: 700 }) + D.pill(136, 548, 'Simulated', { fill: C.soft, size: 18, pad: 12 });
  return D.scene({ title: 'Bigger samples give estimates that agree more closely', desc: 'Dot plots of 20 simulated estimates. With 3 squares they spread from 233 to 733, with 10 squares from 330 to 670, and with 25 squares from 364 to 536. The true count is 466.', topic: 'data' }, o);
})();

/** Circular microscope field: art drawn around (0,0), clipped to radius r. */
let fid = 0;
const field = (x, y, r, inside, fill = '#FFFBEF') => { const id = 'f68a' + ++fid; return `<clipPath id="${id}"><circle cx="0" cy="0" r="${r}"/></clipPath>` + D.circle(x, y, r + 16, '#1D2624') + D.circle(x, y, r, fill) + `<g transform="translate(${x} ${y})"><g clip-path="url(#${id})">${inside}</g></g>`; };
/** Staggered long cells like onion skin. Returns svg; len/wid in px. */
const brick = (R, len, wid, { fill, wall, nuc, nr = 6 }) => { let o = ''; const rows = Math.ceil(R / wid) + 1; for (let r = -rows; r <= rows; r++) { const off = ((r * 37) % len + len) % len; for (let k = -6; k <= 6; k++) { const x = k * len + off - len / 2, y = r * wid; if (Math.hypot(x + len / 2, y) > R + len) continue; const v = (Math.abs(r * 7 + k * 13) % 5); const sl = r % 2 ? 6 : -5; o += D.path(`M${x + sl} ${y} L${x + len + sl} ${y} L${x + len - sl} ${y + wid} L${x - sl} ${y + wid}Z`, fill[v % fill.length], { stroke: wall, sw: 3 }); if (nuc) { const nx = x + len * (0.2 + v * 0.14), ny = y + wid * (v % 2 ? 0.33 : 0.66); o += D.ellipse(nx, ny, nr * 1.25, nr, nuc) + D.circle(nx + nr * 0.25, ny, nr * 0.32, '#5A2C0C'); } } } return o; };

scenes['68-06'] = (() => {
  const cx = 292, cy = 280, R = 228, len = (2 * R) / 6;
  let o = field(cx, cy, R, brick(R, len, 34, { fill: ['#F7DFA0', '#F5D88F', '#F9E5B2'], wall: '#A9762B', nuc: '#9A4A12', nr: 6.5 }));
  // six cells end to end along one row (row r = 0): offset 0 -> cells start at -len/2 + k len
  o += D.rect(cx - R, cy + 0, 2 * R, 34, 'none');
  o += D.arrow(cx, 550, cx - R, 550, { w: 4, head: 14 }) + D.arrow(cx, 550, cx + R, 550, { w: 4, head: 14 }) + D.rect(cx - 172, 534, 344, 32, D.TINT.structure) + D.text(cx, 558, '1.8 mm ÷ 6 cells = 0.3 mm each', { size: 22, weight: 700 });
  // labels
  const lx = 566;
  o += D.text(lx, 62, 'Onion skin + iodine', { size: 27, weight: 700, anchor: 'start' }) + D.text(lx, 92, '100× total magnification', { size: 21, anchor: 'start', fill: C.soft });
  o += D.label(lx, 150, 'nucleus', [462, 200]) + D.label(lx, 206, 'cell wall', [488, 246]) + D.label(lx, 262, 'cytoplasm', [466, 264]);
  // radish panel
  o += D.panel(560, 306, 376, 270) + D.text(748, 340, 'Radish stem skin, no stain', { size: 24, weight: 700 });
  o += D.sprout(642, 560, { species: 'radish', h: 150, leaf: 44 }) + D.rect(622, 462, 40, 62, 'none', { stroke: C.ink, sw: 3, dash: '7 6', r: 6 });
  o += D.line(662, 464, 760, 410, C.ink, 2) + D.line(662, 522, 760, 540, C.ink, 2);
  o += field(826, 460, 84, brick(84, 92, 25, { fill: ['#F0A9C0', '#E88BAA', '#F8DCE4', '#F4BBCD'], wall: '#A34A6B' }), '#FFF5F8');
  return D.scene({ title: 'What plant cells look like after staining', desc: 'A microscope field of long brick-shaped onion cells stained with iodine, with the cell wall, nucleus and cytoplasm labeled. Six cells span the 1.8 millimeter field. A radish stem peel shows pink cells without stain.', topic: 'structure' }, o);
})();

scenes['68-06-b'] = (() => {
  const P = [[24, 24], [492, 24], [24, 312], [492, 312]], T = ['Peel one thin, clear layer', 'Lay it flat in one drop', 'Lower the slip at an angle', 'Pull stain under the slip'];
  const slide = (x, y, w = 360) => D.rect(x, y, w, 14, '#BFDDE6', { r: 3, stroke: '#7FA5B0', sw: 2 });
  let o = '';
  P.forEach(([x, y], i) => { o += D.rect(x, y, 444, 264, C.paper, { r: 18 }) + D.badge(x + 36, y + 36, i + 1) + D.text(x + 70, y + 45, T[i], { size: 25, weight: 700, anchor: 'start' }); });
  const tweezers = (x, y, rot) => D.g(D.path('M0 0 L-120 -16 L-128 -4 L0 0 L-120 18 L-128 6', C.metal, { stroke: C.soft, sw: 3 }), { x, y, rot });
  // 1 onion scale with peel
  { const [x, y] = P[0]; o += D.path(`M${x + 60} ${y + 216} Q${x + 190} ${y + 70} ${x + 350} ${y + 216} L${x + 322} ${y + 216} Q${x + 190} ${y + 118} ${x + 92} ${y + 216}Z`, '#F1E6F2', { stroke: '#B79BBD', sw: 4 });
    o += D.path(`M${x + 226} ${y + 146} Q${x + 270} ${y + 150} ${x + 296} ${y + 176} Q${x + 312} ${y + 126} ${x + 352} ${y + 112} Q${x + 300} ${y + 96} ${x + 226} ${y + 146}Z`, '#DCEBF2', { stroke: '#7FA5B0', sw: 3, op: 0.9 }) + D.g(tweezers(0, 0, 160), { x: x + 350, y: y + 112, s: 0.62 }) + D.label(x + 56, y + 108, 'onion layer', [x + 136, y + 160], { size: 21, weight: 400 }); }
  // 2 drop
  { const [x, y] = P[1]; o += slide(x + 42, y + 204) + D.path(`M${x + 142} ${y + 204} Q${x + 222} ${y + 158} ${x + 302} ${y + 204}Z`, C.waterLight, { stroke: C.water, sw: 3 }) + D.path(`M${x + 166} ${y + 198} L${x + 278} ${y + 198}`, 'none', { stroke: '#A9762B', sw: 6 }) + D.drop(x + 222, y + 118, 1) + D.label(x + 322, y + 156, 'peel', [x + 274, y + 197], { size: 21, weight: 400 }) + D.label(x + 56, y + 156, 'water', [x + 164, y + 188], { size: 21, weight: 400 }); }
  // 3 lower slip
  { const [x, y] = P[2]; o += slide(x + 42, y + 212) + D.path(`M${x + 142} ${y + 212} Q${x + 222} ${y + 172} ${x + 302} ${y + 212}Z`, C.waterLight, { stroke: C.water, sw: 3 }) + D.path(`M${x + 166} ${y + 207} L${x + 278} ${y + 207}`, 'none', { stroke: '#A9762B', sw: 6 });
    o += D.line(x + 126, y + 208, x + 286, y + 108, '#6E9AA8', 7) + D.arrow(x + 318, y + 104, x + 338, y + 186, { color: C.pink, curve: 24, w: 5 }) + D.label(x + 60, y + 124, 'cover slip', [x + 194, y + 166], { size: 21, weight: 400 }); }
  // 4 stain
  { const [x, y] = P[3]; o += slide(x + 42, y + 212) + D.rect(x + 130, y + 200, 186, 12, '#F0C97A') + D.rect(x + 130, y + 200, 74, 12, '#B5651D') + D.path(`M${x + 146} ${y + 207} L${x + 296} ${y + 207}`, 'none', { stroke: '#8A5A20', sw: 4 }) + D.rect(x + 126, y + 192, 194, 7, '#9CC3D0', { r: 2 });
    o += D.path(`M${x + 94} ${y + 212} Q${x + 100} ${y + 188} ${x + 130} ${y + 198} L${x + 130} ${y + 212}Z`, '#B5651D') + D.drop(x + 106, y + 152, 0.95, '#B5651D') + D.text(x + 106, y + 112, 'stain', { size: 21 });
    o += D.path(`M${x + 318} ${y + 211} L${x + 390} ${y + 211} L${x + 404} ${y + 128} L${x + 390} ${y + 128} L${x + 376} ${y + 198} L${x + 318} ${y + 203}Z`, '#fff', { stroke: C.metal, sw: 3 }) + D.text(x + 366, y + 112, 'paper towel', { size: 21 }) + D.arrow(x + 176, y + 168, x + 288, y + 168, { color: C.pink, w: 5 }); }
  return D.scene({ title: 'Making and staining a wet mount', desc: 'Four steps: peel a thin layer, lay it flat in a drop of water, lower the cover slip at an angle, and pull stain under the slip with a paper towel.', topic: 'structure' }, o);
})();

/** Surface-view stoma: two guard cells. open = pore width 0..1 */
const stoma = (x, y, s = 1, rot = 0, open = 0.5, { col = '#8CC36B', line = '#2F6B3A', chl = false } = {}) => { const p = open * 13; const half = (k) => D.path(`M0 -40 C${k * 34} -40 ${k * 38} 40 0 40 C${k * p * 1.3} 22 ${k * p * 1.3} -22 0 -40Z`, col, { stroke: line, sw: 3.5 }); return D.g((open ? D.path(`M0 -39 C${p * 1.5} -20 ${p * 1.5} 20 0 39 C${-p * 1.5} 20 ${-p * 1.5} -20 0 -39Z`, '#1D2624') : '') + half(1) + half(-1) + (open ? '' : D.line(0, -34, 0, 34, line, 4)) + (chl ? [[-17, -14], [-20, 4], [-15, 20], [17, -14], [20, 4], [15, 20]].map(([a, b]) => D.circle(a + (a > 0 ? 1 : -1) * open * 1, b, 4, C.leafDark)).join('') : ''), { x, y, s, rot }); };

scenes['68-07'] = (() => {
  const cx = 276, cy = 268, R = 232, p = 74;
  // jittered hex mesh with wavy edges, like epidermis cells
  const jit = (a, b, k) => ((Math.sin(a * 12.99 + b * 78.23 + k * 37.7) * 43758.5) % 1) * 12;
  const V = new Map(), E = new Map(), key = (a, b) => `${Math.round(a)},${Math.round(b)}`;
  for (let r = -5; r <= 5; r++) for (let q = -5; q <= 5; q++) { const hx = (q + (r & 1 ? 0.5 : 0)) * p, hy = r * p * 0.866; const pts = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + (i * Math.PI) / 3; const vx = hx + Math.cos(a) * p * 0.577, vy = hy + Math.sin(a) * p * 0.577, k = key(vx, vy); if (!V.has(k)) V.set(k, [vx + jit(vx, vy, 1), vy + jit(vx, vy, 2)]); return k; }); pts.forEach((a, i) => { const b = pts[(i + 1) % 6], e = [a, b].sort().join('|'); E.set(e, [V.get(a), V.get(b)]); }); }
  let mesh = '';
  for (const [[x1, y1], [x2, y2]] of E.values()) { if (Math.hypot(x1, y1) > R + 60) continue; const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L; let d = `M${x1.toFixed(1)} ${y1.toFixed(1)}`; for (let i = 0; i < 4; i++) { const t = (i + 0.5) / 4, u = (i + 1) / 4, a = (i % 2 ? 1 : -1) * 10; d += ` Q${(x1 + (x2 - x1) * t + nx * a).toFixed(1)} ${(y1 + (y2 - y1) * t + ny * a).toFixed(1)} ${(x1 + (x2 - x1) * u).toFixed(1)} ${(y1 + (y2 - y1) * u).toFixed(1)}`; } mesh += D.path(d, 'none', { stroke: '#8FA8A0', sw: 3.2 }); }
  const st = [[-130, -140, 20], [-40, -178, 100], [66, -150, 60], [150, -96, 10], [-186, -40, 80], [-84, -56, 140], [16, -72, 30], [100, -14, 100], [186, 18, 50], [-140, 56, 110], [-34, 36, 0], [46, 98, 70], [-82, 146, 40], [132, 128, 130]];
  const S = st.map(([x, y, a], i) => stoma(x, y, 0.62, a, i % 4 === 3 ? 0 : 0.55)).join('');
  let o = field(cx, cy, R, mesh + S, '#EEF4F0');
  o += D.text(cx, 556, '14 stomata ÷ 0.16 mm² = 88 per mm²', { size: 25, weight: 700 });
  o += D.panel(552, 24, 384, 286, 'Open: gases move') + D.panel(552, 330, 384, 246, 'Closed: water is saved');
  o += stoma(736, 190, 2.1, 0, 1, { chl: true }) + D.arrow(580, 140, 734, 172, { color: C.sunDeep, w: 6, head: 18, curve: -14 }) + D.text(576, 116, 'CO₂ in', { size: 24, weight: 700, anchor: 'start' }) + D.arrow(744, 200, 896, 206, { color: C.water, w: 6, head: 18, curve: 10 }) + D.text(868, 246, 'water\nvapor out', { size: 23, weight: 700, fill: '#1F6FA5' });
  o += stoma(736, 476, 1.9, 0, 0, { chl: true }) + D.label(570, 482, 'guard cell', [704, 474], { size: 22 }) + D.label(818, 482, 'pore shut', [739, 474], { size: 22 });
  return D.scene({ title: 'Counting leaf pores', desc: 'A microscope field shows 14 stomata among wavy skin cells, which works out to 88 per square millimeter. Close-ups show an open stoma letting carbon dioxide in and water vapor out, and a closed stoma.', topic: 'structure' }, o);
})();

/** Tall beaker of water with leaf disks. float/sunk = counts; bubbles on floating disks. */
const diskCup = (x, y, w, h, { float = 0, sunk = 0, bubbles = false } = {}) => {
  const top = y + 30, bot = y + h - 8; let o = D.path(`M${x + 6} ${top} L${x + w - 6} ${top} L${x + w - 14} ${bot} L${x + 14} ${bot}Z`, '#CFE9F6');
  const disk = (a, b) => D.ellipse(a, b, 15, 5.5, C.leaf) + D.ellipse(a, b - 2, 15, 5, C.leafLight);
  for (let i = 0; i < sunk; i++) o += disk(x + 32 + (i % 5) * ((w - 64) / 4), bot - 8 - Math.floor(i / 5) * 13);
  for (let i = 0; i < float; i++) { const a = x + 28 + (i % 5) * ((w - 56) / 4) + (i > 4 ? 8 : 0), b = top + 5 + Math.floor(i / 5) * 13; o += disk(a, b); if (bubbles) o += D.circle(a - 7, b + 9, 3.6, '#fff', { stroke: C.water, sw: 1.6 }) + D.circle(a + 5, b + 11, 2.8, '#fff', { stroke: C.water, sw: 1.6 }); }
  if (bubbles) for (const [a, b] of [[0.3, 0.55], [0.55, 0.42], [0.7, 0.66], [0.45, 0.72]]) o += D.circle(x + w * a, y + h * b, 4, '#fff', { stroke: C.water, sw: 1.8 });
  return o + D.path(`M${x} ${y} L${x + 9} ${y + h - 6} Q${x + 10} ${y + h} ${x + 18} ${y + h} L${x + w - 18} ${y + h} Q${x + w - 10} ${y + h} ${x + w - 9} ${y + h - 6} L${x + w} ${y}`, 'none', { stroke: C.soft, sw: 5 });
};

scenes['68-08'] = (() => {
  let o = ''; const T = [['Light + CO₂ source', 'most float'], ['Light, plain water', 'few or none float'], ['Dark + CO₂ source', 'none float']];
  T.forEach(([t, u], i) => {
    const x = 24 + i * 310, w = 292; o += D.rect(x, 24, w, 318, i === 2 ? '#3A4640' : C.paper, { r: 18 }) + D.text(x + w / 2, 58, t, { size: 25, weight: 700, fill: i === 2 ? '#fff' : C.ink });
    if (i < 2) o += D.lamp(x + w / 2, 104, { w: 170, beam: 176, spread: 14, cord: false, op: 0.45 });
    o += diskCup(x + 66, 134, 160, 158, i === 0 ? { float: 8, sunk: 2, bubbles: true } : { sunk: 10 }).replaceAll(C.soft, i === 2 ? C.metal : C.soft);
    o += D.text(x + w / 2, 326, u, { size: 24, weight: 700, fill: i === 0 ? C.leafDark : i === 2 ? '#fff' : C.soft });
  });
  // leaf disk cross-sections
  o += D.panel(24, 360, 912, 216) + D.text(480, 396, 'Why a disk rises (cut open and enlarged)', { size: 24, weight: 700 });
  const sec = (x, y, fill) => { const gaps = [[-72, 6, 20, 13], [-22, 12, 22, 12], [30, 5, 21, 14], [78, 11, 18, 11]]; let q = D.rect(x - 112, y - 34, 224, 68, '#B9DE94', { r: 12, stroke: C.leafDark, sw: 4 }); for (let k = 0; k < 12; k++) q += D.rect(x - 105 + k * 17.6, y - 30, 14, 25, C.leafLight, { r: 6 }); gaps.forEach(([a, b, rx, ry]) => { q += D.ellipse(x + a, y + b + 4, rx, ry, fill, { stroke: C.leafDark, sw: 2 }); }); return q; };
  const X = [156, 480, 804]; o += sec(X[0], 456, '#FFFFFF') + sec(X[1], 456, '#7DBFE8') + sec(X[2], 456, '#FFFFFF');
  o += [[-72, 10], [-22, 16], [30, 9], [78, 15]].map(([a, b]) => D.text(X[2] + a, 456 + b + 7, 'O₂', { size: 18, weight: 700 })).join('');
  o += D.text(X[0], 524, 'Air in the spaces', { size: 22 }) + D.text(X[1], 524, 'Water pushed in', { size: 22 }) + D.text(X[2], 524, 'Oxygen fills them', { size: 22 });
  o += D.text(X[0], 556, 'floats', { size: 24, weight: 700 }) + D.text(X[1], 556, 'sinks', { size: 24, weight: 700, fill: '#1F6FA5' }) + D.text(X[2], 556, 'floats again', { size: 24, weight: 700, fill: C.leafDark });
  o += D.arrow(284, 456, 354, 456, { w: 5 }) + D.arrow(608, 456, 678, 456, { w: 5 });
  return D.scene({ title: 'Leaf disks float when they make oxygen', desc: 'Three cups of leaf disks. In light with a carbon dioxide source most float. In light with plain water few or none float, and in the dark none float. Cross-sections show air spaces filling with water, then with oxygen.', topic: 'light' }, o);
})();

scenes['68-08-b'] = (() => {
  const ax = D.axes(116, 60, 540, 410, { xr: [0, 14], yr: [0, 10], xTicks: [0, 2, 4, 6, 8, 10, 12, 14], yTicks: [0, 2, 4, 5, 6, 8, 10], xLabel: 'Minutes in the light', yLabel: 'Disks floating (of 10)' });
  const n = [0, 0, 0, 0, 0, 1, 1, 2, 4, 6, 7, 8, 9, 10, 10];
  let o = D.rect(24, 24, 912, 552, C.paper, { r: 18 }) + ax.svg;
  o += D.line(ax.X(0), ax.Y(5), ax.X(8.5), ax.Y(5), C.pink, 4, { dash: '10 8' }) + D.arrow(ax.X(8.5), ax.Y(5), ax.X(8.5), ax.Y(0) - 2, { color: C.pink, w: 4, dash: '10 8' });
  o += D.series(ax, n.map((v, i) => [i, v]), { color: C.leaf }) + D.circle(ax.X(8.5), ax.Y(5), 10, C.pink, { stroke: '#fff', sw: 3 });
  o += D.exampleTag(196, 92);
  o += D.text(690, 118, 'Reading the ET50', { size: 26, weight: 700, anchor: 'start', fill: C.pink });
  o += D.text(690, 164, '8 min: 4 floating', { size: 23, anchor: 'start' }) + D.text(690, 198, '9 min: 6 floating', { size: 23, anchor: 'start' });
  o += D.text(690, 250, 'Half of 10 is 5, so', { size: 23, anchor: 'start' }) + D.text(690, 292, 'ET50 = 8.5 min', { size: 28, weight: 700, anchor: 'start' });
  o += D.text(690, 356, 'A smaller ET50\nmeans faster\nphotosynthesis.', { size: 23, anchor: 'start', lh: 1.35 });
  return D.scene({ title: 'Finding the time for half the disks to float', desc: 'A graph of floating disks against minutes. Four float at 8 minutes and six at 9 minutes, so half float at 8.5 minutes.', topic: 'light' }, o);
})();

scenes['68-09'] = (() => {
  const T = [['White', '#FFF3B8', 5.6, false, C.ink], ['Red', '#FF7A6B', 7.4, false, '#B22A1C'], ['Blue', '#7FA8F5', 4.2, false, '#2452B0'], ['Dim white', '#EFEBD8', 8.0, true, C.soft]], px = 25, base = 434;
  let o = '';
  T.forEach(([n, col, h, pale, tc], i) => {
    const x = 24 + i * 231, w = 219; o += D.rect(x, 82, w, 408, C.card, { r: 10 }) + D.rect(x + 12, 94, w - 24, 384, '#FFFFFF', { r: 4 }) + D.rect(x + 12, 94, w - 24, 384, col, { r: 4, op: i === 3 ? 0.6 : 0.5 });
    o += D.text(x + w / 2, 60, n, { size: 30, weight: 700, fill: tc });
    o += D.rect(x + 40, 98, w - 80, 20, C.ink, { r: 6 }) + D.rect(x + 50, 116, w - 100, 8, i === 3 ? '#D9D3B4' : col, { r: 4 });
    // plants: 5 seedlings of known mean height; heights measured to seed leaves
    [-0.3, 0.2, 0, 0.3, -0.2].forEach((d, k) => { const thin = (q) => (pale ? q.replace(/stroke-width="9"/g, 'stroke-width="5"') : q.replace(/stroke="#D6336C" stroke-width="[^"]+"/g, 'stroke="#D6336C" stroke-width="8"')); o += thin(D.sprout(x + 70 + k * 26, base + 4, { h: (h + d) * px, leaf: pale ? 17 : 25, pale: false, tone: pale ? 'green' : '', lean: k - 2 })); });
    o += D.tray(x + 42, base - 4, w - 62);
    // height arrow
    o += D.line(x + 28, base + 2, x + 28, base - h * px, C.ink, 3) + D.line(x + 21, base + 2, x + 35, base + 2, C.ink, 3) + D.line(x + 21, base - h * px, x + 35, base - h * px, C.ink, 3);
    o += D.text(x + w / 2, 526, h.toFixed(1) + ' cm', { size: 30, weight: 700 });
  });
  o += D.text(330, 568, 'Mean height after 9 days: same seed, water and hours of light', { size: 21, fill: C.ink }) + D.exampleTag(850, 562);
  return D.scene({ title: 'Seedlings under four kinds of light', desc: 'Four boxes. In this example, mean seedling height is 5.6 centimeters in white light, 7.4 in red, 4.2 in blue and 8.0 in dim white.', topic: 'light' }, o);
})();

scenes['68-09-b'] = (() => {
  const R = '#E23B2A', G = '#35A845', B = '#2F63D8'; let o = '';
  [['Red filter', '#F0776A', 0], ['Blue filter', '#7A9FF0', 2]].forEach(([n, col, pass], i) => {
    const y = 24 + i * 186; o += D.panel(24, y, 520, 170);
    [R, G, B].forEach((c, k) => { const yy = y + 48 + k * 38; o += (k === pass ? D.line(150, yy, 330, yy, c, 9) + D.arrow(320, yy, 440, yy, { color: c, w: 9, head: 24 }) : D.arrow(150, yy, 288, yy, { color: c, w: 9, head: 24 })); });
    o += D.text(92, y + 80, 'white\nlight', { size: 23, weight: 700 }) + D.rect(290, y + 18, 26, 116, col, { r: 4, stroke: C.ink, sw: 2.5 }) + D.text(303, y + 159, `${n} absorbs the other colors`, { size: 21, weight: 700 });
    o += D.text(486, y + 48 + pass * 38 + 8, pass ? 'blue' : 'red', { size: 23, weight: 700, fill: pass ? B : R });
  });
  const ax = D.axes(650, 84, 262, 398, { xr: [0, 4], yr: [0, 108], xTicks: [[0.5, 'clear'], [1.5, 'red'], [2.5, 'blue'], [3.5, 'paper']], yTicks: [0, 25, 50, 75, 100], size: 20 });
  o += D.rect(562, 24, 374, 552, C.paper, { r: 18 }) + D.text(749, 60, 'Light left after each cover', { size: 23, weight: 700 }) + ax.svg + `<g transform="translate(588 287) rotate(-90)">${D.text(0, 6, 'percent of full light', { size: 21, weight: 700 })}</g>`;
  o += D.bars(ax, [{ x: 0.5, v: 100, color: C.sun }, { x: 1.5, v: 30, color: R }, { x: 2.5, v: 20, color: B }, { x: 3.5, v: 25, color: C.grey }], { w: 44 }) + D.exampleTag(749, 548);
  o += D.panel(24, 396, 520, 180) + D.text(284, 440, 'Two things changed at once', { size: 26, weight: 700, fill: '#B22A1C' }) + D.text(284, 480, 'A filter changes the color and cuts', { size: 23 }) + D.text(284, 510, 'the brightness. A tray under plain', { size: 23 }) + D.text(284, 540, 'paper shows what dimming alone does.', { size: 23 });
  return D.scene({ title: 'A color filter also makes light dimmer', desc: 'Red and blue filters let one color through and absorb the rest. In example readings, 100 percent of light arrives under clear wrap, 30 with red, 20 with blue and 25 with white paper.', topic: 'light' }, o);
})();

scenes['68-10'] = (() => {
  let o = ''; const T = [[8, '4.3'], [16, '8.6'], [24, '13.0']], u = 10.4;
  T.forEach(([h, dli], i) => {
    const x = 24 + i * 310, w = 292, cx = x + w / 2, cy = 142, R = 96; o += D.rect(x, 24, w, 552, C.paper, { r: 18 });
    // 24 h dial, midnight at top; light starts at 06:00 so the arc runs clockwise from the right... start at 0.25 turn
    const pt = (f, r) => { const a = f * 6.2832 - 1.5708; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
    o += D.circle(cx, cy, R, h === 24 ? C.sun : '#3E4C77');
    if (h < 24) { const [ax, ay] = pt(0.25, R), [bx, by] = pt(0.25 + h / 24, R); o += D.path(`M${cx} ${cy} L${ax} ${ay} A${R} ${R} 0 ${h > 12 ? 1 : 0} 1 ${bx} ${by}Z`, C.sun); }
    for (let k = 0; k < 24; k++) { const [a, b] = pt(k / 24, R - 4), [c, d] = pt(k / 24, R - (k % 6 ? 11 : 18)); o += D.line(a, b, c, d, '#fff', k % 6 ? 1.5 : 3); }
    o += D.circle(cx, cy, 50, C.paper) + D.text(cx, cy + 4, `${h} h`, { size: 34, weight: 700 }) + D.text(cx, cy + 28, 'light', { size: 20, fill: C.soft });
    // tray under a lamp
    o += D.rect(cx - 90, 262, 180, 12, C.ink, { r: 4 }) + D.rect(cx - 82, 272, 164, 6, C.sun, { r: 3 }) + D.tray(cx - 96, 352, 192, { n: 9, plantH: 45, h: 32 });
    // area model
    o += D.rect(cx - (h * u) / 2, 432, h * u, 62, C.sun, { r: 2, stroke: C.sunDeep, sw: 3 }); for (let k = 1; k < h; k++) o += D.line(cx - (h * u) / 2 + k * u, 434, cx - (h * u) / 2 + k * u, 492, '#fff', 1.2);
    o += D.text(cx, 420, `same rate × ${h} hours`, { size: 22 }) + D.text(cx, 534, dli, { size: 34, weight: 700 }) + D.text(cx, 562, 'mol per m² each day', { size: 20, fill: C.soft });
  });
  return D.scene({ title: 'Same lamp, different hours', desc: 'Three 24-hour dials show 8, 16 and 24 hours of light. The rate is the same, so the daily light total is 4.3, 8.6 and 13.0 moles per square meter.', topic: 'light' }, o);
})();

scenes['68-11'] = (() => {
  const T = [['Bagged', 186.3, 186.1], ['No plants', 171.0, 161.9], ['Still air', 180.0, 165.4], ['Fan', 181.2, 159.9]], cw = 228; let o = D.rect(0, 0, 960, 600, D.TINT.water);
  const vapor = (x, y, n, sp, H = 44) => Array.from({ length: n }, (_, k) => { const a = x + (k - (n - 1) / 2) * sp; return D.path(`M${a} ${y} q-9 ${-H * 0.25} 0 ${-H * 0.5} t0 ${-H * 0.5}`, 'none', { stroke: C.water, sw: 5 }) + D.path(`M${a - 9} ${y - H + 3} L${a + 1} ${y - H - 13} L${a + 9} ${y - H + 5}Z`, C.water); }).join('');
  T.forEach(([n, a, b], i) => {
    const x = 24 + i * cw, cx = x + 114, py = 336; o += D.text(cx, 56, n, { size: 27, weight: 700 });
    o += D.cup(cx - 46, py - 92, { w: 92, h: 92, fillH: 58, n: 6, plants: i === 1 ? null : { h: 62, leaf: 24 } });
    if (i === 0) { o += D.path(`M${cx - 66} ${py - 6} L${cx - 62} ${py - 176} Q${cx - 58} ${py - 208} ${cx - 16} ${py - 212} L${cx + 16} ${py - 212} Q${cx + 58} ${py - 208} ${cx + 62} ${py - 176} L${cx + 66} ${py - 6} Q${cx} ${py + 2} ${cx - 66} ${py - 6}Z`, '#EAF6FC', { stroke: C.soft, sw: 3.5, op: 0.55 }) + [[-46, -168], [-22, -190], [8, -196], [36, -182], [50, -150], [-53, -128], [54, -108], [-55, -82]].map(([p, q]) => D.drop(cx + p, py + q, 0.42)).join('') + D.rect(cx - 18, py - 226, 36, 12, C.pink, { r: 5 }) + D.text(cx, 88, 'water stays inside', { size: 20, fill: C.soft }); }
    if (i === 1) o += vapor(cx, py - 100, 2, 34, 40) + D.text(cx, 88, 'damp medium only', { size: 20, fill: C.soft });
    if (i === 2) o += vapor(cx, py - 184, 3, 32, 33) + D.text(cx, 88, 'plants + medium', { size: 20, fill: C.soft });
    if (i === 3) o += vapor(cx + 8, py - 184, 4, 27, 33) + D.g(D.fan(0, 0, { wind: false }), { x: cx - 78, y: 180, s: 0.42 }) + [0, 24].map((d) => D.path(`M${cx - 48} ${172 + d} q9 -8 18 0`, 'none', { stroke: C.soft, sw: 4 })).join('') + D.text(cx, 88, 'plants + moving air', { size: 20, fill: C.soft });
    o += D.scale(cx - 84, py, `${b.toFixed(1)} g`, { w: 168 });
    const loss = +(a - b).toFixed(1), H = loss * 4.1; o += D.rect(cx - 40, 536 - H, 80, Math.max(3, H), C.water, { r: 3 }) + D.text(cx, 526 - H, `−${loss.toFixed(1)} g`, { size: 26, weight: 700 });
  });
  o += D.line(24, 537, 936, 537, C.ink, 3) + D.text(480, 575, 'Mass lost in 24 hours', { size: 24, weight: 700 }) + D.exampleTag(860, 568);
  return D.scene({ title: 'Where does the missing mass go?', desc: 'Four cups on scales after 24 hours. In this example the bagged cup lost 0.2 grams, damp medium alone 9.1, plants in still air 14.6 and plants with a fan 21.3.', topic: 'water' }, o);
})();

export default scenes;
