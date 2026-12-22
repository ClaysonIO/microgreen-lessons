import * as D from '../draw.mjs';
const { C, g, rect, circle, ellipse, line, path, text, pill, badge, arrow, label, panel, seed, sprout, root, drop } = D;
const scenes = {};

/* ---------- helpers for this file ---------- */
// folded damp towel seen from above
const towel = (x, y, w, h, fill = '#F4FAFD') => rect(x, y, w, h, fill, { r: 8, stroke: '#C6DCE8', sw: 2 }) + line(x + 8, y + h / 2, x + w - 8, y + h / 2, '#DCEAF2', 2);
// sprouted seed on a flat surface: root curls down from it
const sprouted = (x, y, sp, len, k = 1, bend = 5) => root(x + 2, y + 4 * k, len, { w: 4.5 * k, bend, hairs: len > 24 }) + seed(x, y, sp, k);
// slimmer stems for seedlings stretched in the dark
const thin = (s) => s.replaceAll('stroke-width="11.5"', 'stroke-width="8"').replaceAll('stroke-width="9"', 'stroke-width="5.5"');

/* 35-01 Fair test: three horizontal lanes, tags on the right */
scenes['35-01'] = (() => {
  const lanes = [['0 h', 'no soak', 0], ['4 h', 'soaking', 1], ['12 h', 'soaking', 1]];
  let o = '';
  lanes.forEach(([n, sub, wet], i) => {
    const y = 28 + i * 184, k = [0.52, 0.62, 0.72][i];
    o += rect(28, y, 600, 172, C.paper, { r: 18 }) + text(92, y + 88, n, { size: 46, weight: 700, fill: C.water }) + text(92, y + 120, sub, { size: 22, fill: C.soft });
    const px = 172, py = y + 28, peas = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4 - r; c++) peas.push(seed(px + 23 + c * 24.5 + r * 12.2, py + 98 - r * 22, 'pea', k));
    o += D.jar(px, py, { w: 120, h: 118, liquid: C.waterLight, level: wet ? 0.66 : 0, inside: peas.join('') });
    o += arrow(306, y + 90, 352, y + 90, { w: 7, head: 20 });
    const bx = 366, bw = 244, bh = 144; let ins = towel(bx + 12, y + 46, bw - 24, bh - 44);
    for (let j = 0; j < 10; j++) ins += seed(bx + 38 + (j % 5) * 42, y + 74 + Math.floor(j / 5) * 44, 'pea', k * 0.92);
    o += D.zipBag(bx, y + 14, bw, bh, ins);
  });
  const tags = [[C.pink, 'CHANGE', ['soak time']], [C.water, 'MEASURE', ['peas with roots,', 'days 1 to 4']], [C.leafDark, 'KEEP THE SAME', ['10 peas in each bag', '15 mL of water', 'same dark shelf']]];
  let y = 28; const x = 648, W = 284, cx = x + W / 2;
  tags.forEach(([col, h, ls], i) => {
    const H = [146, 176, 198][i];
    o += rect(x, y, W, H, C.paper, { r: 16 }) + path(`M${x} ${y + 52} L${x} ${y + 16} Q${x} ${y} ${x + 16} ${y} L${x + W - 16} ${y} Q${x + W} ${y} ${x + W} ${y + 16} L${x + W} ${y + 52}Z`, col) + text(cx, y + 35, h, { size: 25, weight: 700, fill: '#fff' });
    const mid = y + 52 + (H - 52) / 2; ls.forEach((l, j) => { o += text(cx, mid + 9 + (j - (ls.length - 1) / 2) * 38, l, { size: 25, weight: 700 }); });
    y += H + 10;
  });
  return D.scene({ title: 'A fair test of soaking pea seeds', desc: 'Peas soak for 0, 4 or 12 hours, then ten from each soak go in a bag with a damp towel. Only the soak time changes.', topic: 'seeds' }, o);
})();

/* 35-02 Growing media: cups drip into jugs; split bars */
scenes['35-02'] = (() => {
  const kinds = [['Coir', 72], ['Potting mix', 55], ['Hemp mat', 18]], xs = [36, 338, 640], W = 284;
  let o = '';
  kinds.forEach(([n, held], i) => {
    const x = xs[i], cx = x + W / 2, d = 150 - held;
    o += rect(x, 28, W, 544, C.paper, { r: 18 }) + text(cx, 66, n, { size: 28, weight: 700 });
    const w = 150, h = 130, cy = 84, fillH = [84, 84, 16][i], yb = cy + h, ym = yb - 6 - fillH, px = cx - w / 2;
    // medium texture first (behind the cup walls)
    let tex = '';
    if (i === 0) for (let k = 0; k < 46; k++) { const X = cx - 52 + ((k * 37) % 100), Y = ym + 10 + ((k * 23) % 66); tex += line(X, Y, X + 10 + (k % 5) * 2, Y + ((k * 7) % 13) - 6, k % 2 ? C.coirLight : C.coirDark, 2.4); }
    if (i === 1) for (let k = 0; k < 40; k++) { const X = cx - 52 + (k % 8) * 14 + ((k * 7) % 9) + (k >> 3) % 2 * 5, Y = ym + 9 + (k >> 3) * 15 + ((k * 5) % 11); tex += circle(X, Y, 2 + (k % 4), k % 5 === 0 ? '#F2F0E8' : k % 2 ? '#6D5140' : '#2F2119'); }
    if (i === 2) for (let k = 0; k < 26; k++) { const X = cx - 54 + ((k * 41) % 98); tex += line(X, ym + 3 + (k % 4) * 3, X + 12, ym + 5 + ((k * 3) % 9), k % 2 ? '#B8A878' : '#F0E6C4', 2); }
    o += D.cup(px, cy, { w, h, medium: [C.coir, C.soil, '#D8C99A'][i], fillH }) + tex;
    o += [0.32, 0.5, 0.68].map((f, k) => drop(px + w * f, yb + 24 + (k % 2) * 10, 0.5)).join('');
    // catching jug
    const jy = 262, jh = 118, jw = 130, lvl = (d / 150) * 88;
    o += rect(cx - jw / 2 + 4, jy + jh - 4 - lvl, jw - 8, lvl, C.water, { op: 0.75, r: 4 }) + path(`M${cx - jw / 2} ${jy} L${cx - jw / 2} ${jy + jh - 8} Q${cx - jw / 2} ${jy + jh} ${cx - jw / 2 + 8} ${jy + jh} L${cx + jw / 2 - 8} ${jy + jh} Q${cx + jw / 2} ${jy + jh} ${cx + jw / 2} ${jy + jh - 8} L${cx + jw / 2} ${jy}`, 'none', { stroke: C.soft, sw: 4 });
    for (const m of [50, 100, 150]) o += line(cx + jw / 2 - 22, jy + jh - 4 - (m / 150) * 88, cx + jw / 2 - 4, jy + jh - 4 - (m / 150) * 88, C.ink, 2.5);
    o += text(cx - 14, jy + jh - 14, `${d} mL`, { size: 24, weight: 700, fill: d > 60 ? '#fff' : C.ink });
    // split bar of 150 mL
    const bx = x + 22, bw = W - 44, hw = (held / 150) * bw, by = 434;
    o += rect(bx, by, bw, 46, '#CFE0E8', { r: 6 }) + rect(bx, by, hw, 46, C.leafDark, { r: 6 });
    if (held > 40) o += text(bx + hw / 2, by + 32, held, { size: 26, weight: 700, fill: '#fff' }); else o += text(bx + hw / 2, by + 31, held, { size: 22, weight: 700, fill: '#fff' });
    o += text(bx + hw + (bw - hw) / 2, by + 32, d, { size: 26, weight: 700 });
    o += text(bx, by - 13, '150 mL', { size: 22, anchor: 'start', fill: C.soft });
    o += text(bx, by + 82, `Held ${held} mL`, { size: 28, weight: 700, anchor: 'start', fill: C.leafDark }) + text(bx, by + 114, `150 − ${d} = ${held}`, { size: 22, anchor: 'start' });
  });
  o += D.exampleTag(832, 408);
  return D.scene({ title: 'How much water does each medium hold?', desc: 'Out of 150 mL poured, coir holds 72, potting mix 55 and a hemp mat 18. Example data.', topic: 'water' }, o);
})();

/* 35-03 Germination rate: packet, 5 x 10 grid, number chain */
scenes['35-03'] = (() => {
  const S = [['Radish', 'radish', 46, C.pink, [12, 27, 33, 48], 0.62], ['Broccoli', 'broccoli', 43, C.leafDark, [4, 11, 19, 26, 35, 38, 47], 0.62], ['Pea', 'pea', 40, '#6F8A2A', [2, 8, 15, 17, 21, 29, 34, 36, 43, 49], 0.4]];
  const xs = [30, 334, 638], W = 292; let o = '';
  S.forEach(([n, sp, k, col, miss, s], i) => {
    const x = xs[i], cx = x + W / 2, m = new Set(miss), c = 27, gx = cx - 5 * c, gy = 150;
    if (miss.length !== 50 - k) throw new Error('35-03 count ' + n);
    o += rect(x, 28, W, 548, C.paper, { r: 18 });
    // packet header
    o += rect(x + 22, 44, 62, 82, col, { r: 6 }) + rect(x + 22, 44, 62, 14, C.ink, { r: 4, op: 0.35 }) + circle(x + 53, 92, 22, '#fff') + seed(x + 53, 92, sp, 0.8);
    o += text(x + 100, 82, n, { size: 30, weight: 700, anchor: 'start' }) + text(x + 100, 112, '50 seeds', { size: 22, anchor: 'start', fill: C.soft });
    for (let j = 0; j < 50; j++) { const X = gx + (j % 10) * c, Y = gy + Math.floor(j / 10) * c, up = !m.has(j); o += rect(X + 1, Y + 1, c - 2, c - 2, up ? '#CBE6B8' : '#EDF0EE', { r: 4 }) + (up ? path(`M${X + 13} ${Y + 10} q6 6 3 14`, 'none', { stroke: '#8F9C7A', sw: 5.5 }) + path(`M${X + 13} ${Y + 10} q6 6 3 14`, 'none', { stroke: '#fff', sw: 3.2 }) : '') + seed(X + 13, Y + (up ? 9 : 13), sp, s * (up ? 0.86 : 1)); }
    o += text(cx, 324, `${k} sprouted`, { size: 26, weight: 700, fill: C.leafDark });
    // fraction chain
    const frac = (X, a, b) => text(X, 372, a, { size: 32, weight: 700 }) + line(X - 28, 383, X + 28, 383, C.ink, 4) + text(X, 415, b, { size: 32, weight: 700 });
    o += frac(cx - 72, k, 50) + text(cx, 394, '=', { size: 34, weight: 700 }) + frac(cx + 72, k * 2, 100);
    o += line(x + 24, 438, x + W - 24, 438, C.line, 3);
    o += text(cx, 474, `0.${k * 2}`, { size: 36, weight: 700 }) + text(cx, 528, `${k * 2}%`, { size: 50, weight: 700, fill: col });
  });
  o += D.exampleTag(480, 556) ;
  return D.scene({ title: 'Three germination rates', desc: 'Radish 46 of 50 or 92 percent, broccoli 43 of 50 or 86 percent, pea 40 of 50 or 80 percent. Example data.', topic: 'seeds' }, o);
})();

/* 35-04 Cold, room, warm + rescue strip */
scenes['35-04'] = (() => {
  const P = [['Fridge', '4 °C', 0.14, C.water, 0], ['Room', '21 °C', 0.55, '#C4650A', 26], ['Warm spot', '28 °C', 0.74, C.red, 46]], xs = [36, 338, 640], W = 284; let o = '';
  P.forEach(([n, t, f, col, len], i) => {
    const x = xs[i];
    o += rect(x, 28, W, 326, C.paper, { r: 18 }) + text(x + W / 2, 66, n, { size: 28, weight: 700 });
    o += D.thermometer(x + 44, 86, f, { h: 156, color: col }) + text(x + 48, 324, t, { size: 26, weight: 700, fill: col });
    let ins = '';
    for (let k = 0; k < 6; k++) { const X = x + 148 + (k % 3) * 40, Y = 148 + Math.floor(k / 3) * 70; ins += len ? sprouted(X, Y, 'radish', len - (k % 3) * 4, 0.78, k % 2 ? 5 : -5) : seed(X, Y + 12, 'radish', 0.78, k * 30); }
    o += D.box(x + 92, 84, 178, 198, towel(x + 112, 112, 138, 154) + ins) + text(x + 181, 324, ['no roots yet', 'short roots', 'longer roots'][i], { size: 22, weight: 700 });
  });
  o += pill(480, 372, 'Day 3, all in the dark', { size: 22 });
  // rescue strip
  o += rect(36, 398, 888, 174, C.paper, { r: 18 });
  const bag = (x, y, len, col) => { let s = towel(x + 10, y + 26, 160, 74); for (let k = 0; k < 4; k++) { const X = x + 36 + k * 37; s += len ? sprouted(X, y + 50, 'radish', len, 0.68, k % 2 ? 4 : -4) : seed(X, y + 64, 'radish', 0.68, k * 30); } return D.zipBag(x, y, 180, 108, s); };
  o += bag(70, 444, 0) + text(160, 432, 'Day 4: fridge', { size: 23, weight: 700, fill: C.water });
  o += arrow(268, 498, 422, 498, { w: 8, head: 22, color: C.orange }) + text(345, 476, 'move to', { size: 22, weight: 700 }) + text(345, 536, 'the room', { size: 22, weight: 700 });
  o += bag(440, 444, 28) + text(530, 432, 'Day 7: room', { size: 23, weight: 700, fill: '#B85C00' });
  o += text(780, 480, 'Cold seeds', { size: 26, weight: 700 }) + text(780, 512, 'were waiting,', { size: 26, weight: 700 }) + text(780, 544, 'not dead', { size: 26, weight: 700 });
  return D.scene({ title: 'Radish seeds at three temperatures', desc: 'Seeds in a fridge do not root by day 3, but do after moving to the room. Warmer seeds root sooner.', topic: 'seeds' }, o);
})();

/* 35-05 Crowding: seeds from above, plants from the side */
scenes['35-05'] = (() => {
  const N = [25, 50, 100, 200], xs = [147, 369, 591, 813]; let o = rect(28, 28, 904, 290, C.paper, { r: 18 }) + rect(28, 330, 904, 242, C.paper, { r: 18 });
  o += pill(142, 54, 'Day 0, from above', { size: 20, pad: 14 }) + pill(154, 356, 'Day 9, from the side', { size: 20, pad: 14 });
  N.forEach((n, i) => {
    const cx = xs[i], cy = 214, R = 84;
    o += circle(cx, cy, R + 9, C.glass, { stroke: C.soft, sw: 4 }) + circle(cx, cy, R, '#A9784C');
    for (let k = 0; k < n; k++) { const a = k * 2.39996 + i, d = (R - 7) * Math.sqrt((k + 0.5) / n), j = ((k * 7) % 5) - 2, q = n < 60 ? 2 : 0.7; o += ellipse(cx + Math.cos(a) * d + j * q, cy + Math.sin(a) * d + (((k * 3) % 5) - 2) * q, 4.6, 3.9, '#5A1F10', { stroke: '#F0C9A8', sw: 1.1, rot: (k * 40) % 180 }); }
    o += text(cx, cy - 106, `${n} seeds`, { size: 26, weight: 700 });
    // side view
    const w = 176, h = 92, y = 470, P = [[4, 84, 34, 0.2], [7, 84, 25, 0.2], [13, 86, 17, 0.25], [24, 90, 10, 0.4]][i];
    const pl = Array.from({ length: P[0] }, (_, k) => { const jt = ((k * 37) % 11) / 11 - 0.5; return sprout(cx - w / 2 + 20 + ((w - 40) * (k + 0.5)) / P[0], y + 28, { h: P[1] * (1 + jt * P[3]), leaf: P[2], lean: jt * 10 }); }).join('');
    o += pl + D.cup(cx - w / 2, y, { w, h, fillH: 60 });
  });
  return D.scene({ title: 'Sowing 25, 50, 100 and 200 seeds', desc: 'Seeds from above on day 0, and plants from the side on day 9. Crowded plants are thinner with smaller leaves.', topic: 'data' }, o);
})();

scenes['35-05-b'] = (() => {
  const d = [['25', 2.8, 0.122], ['50', 5.3, 0.115], ['100', 8.9, 0.1], ['200', 11.2, 0.07]]; let o = rect(24, 24, 450, 492, C.paper, { r: 18 }) + rect(486, 24, 450, 492, C.paper, { r: 18 });
  o += text(249, 66, 'Whole cup goes up', { size: 26, weight: 700, fill: C.leafDark }) + text(711, 66, 'Each plant goes down', { size: 26, weight: 700, fill: C.pink });
  const T = [1, 2, 3, 4].map((v, i) => [v, d[i][0]]);
  const A = D.axes(112, 104, 340, 314, { xr: [0.4, 4.6], yr: [0, 12], xTicks: T, yTicks: [0, 3, 6, 9, 12], xLabel: 'Seeds sown', yLabel: 'Mass of all plants (g)' });
  const B = D.axes(588, 104, 326, 314, { xr: [0.4, 4.6], yr: [0, 0.15], xTicks: T, yTicks: [[0, '0'], [0.05, '0.05'], [0.1, '0.10'], [0.15, '0.15']], xLabel: 'Seeds sown', yLabel: 'Mass of one plant (g)' });
  o += A.svg + D.bars(A, d.map((r, i) => ({ x: i + 1, v: r[1] })), { w: 56 }) + B.svg + D.bars(B, d.map((r, i) => ({ x: i + 1, v: r[2], color: C.pink, label: r[2].toFixed(3) })), { w: 56 });
  o += D.exampleTag(480, 516 + 22);
  return D.scene({ title: 'Whole crop against one plant', desc: 'Whole-cup mass rises from 2.8 to 11.2 g while the average plant falls from 0.12 to 0.07 g. Example data.', topic: 'data', h: 560 }, o);
})();

/* 35-06 Seed spacers with 12-square counts */
scenes['35-06'] = (() => {
  const G = [['Stencil', [5, 5, 4, 5, 5, 6, 5, 5, 4, 5, 6, 5], 4], ['Shaker', [4, 6, 5, 3, 7, 5, 6, 4, 5, 8, 4, 3], 14], ['Folded card', [3, 8, 2, 6, 5, 9, 4, 3, 7, 2, 6, 5], 22]], xs = [32, 334, 636], W = 292; let o = '';
  const sd = (x, y, s = 0.42, r = 0) => seed(x, y, 'radish', s, r);
  G.forEach(([n, c, sc], i) => {
    if (c.reduce((a, b) => a + b) !== 60 || c.reduce((a, b) => a + Math.abs(b - 5), 0) !== sc) throw new Error('35-06 ' + n);
    const x = xs[i], cx = x + W / 2;
    o += rect(x, 28, W, 214, C.paper, { r: 18 }) + text(cx, 64, n, { size: 28, weight: 700 });
    if (i === 0) { // card with holes, seeds dropping through
      o += path(`M${cx - 92} 88 L${cx + 116} 88 L${cx + 92} 168 L${cx - 116} 168Z`, C.card, { stroke: C.cardDark, sw: 3 }) + path(`M${cx - 116} 168 L${cx + 92} 168 L${cx + 92} 175 L${cx - 116} 175Z`, C.cardDark);
      for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const X = cx - 74 + k * 33 - r * 8 , Y = 104 + r * 25; o += ellipse(X, Y, 7.5, 5, '#5F4320') + ((r + k) % 4 === 0 ? sd(X, Y - 3) : ''); }
      for (let k = 0; k < 6; k++) o += line(cx - 92 + k * 33, 182, cx - 92 + k * 33, 194, C.grey, 2) + sd(cx - 92 + k * 33, 208, 0.45);
    } else if (i === 1) { // jar upside down, holes in lid
      o += g([rect(-44, -62, 88, 84, C.glass, { r: 12, stroke: C.soft, sw: 4 }), ...Array.from({ length: 17 }, (_, k) => sd(-32 + (k % 6) * 13 + (k > 11 ? 5 : 0), 10 - Math.floor(k / 6) * 12, 0.45, k * 50)), rect(-50, 22, 100, 20, C.pink, { r: 5 }), ...[-32, -16, 0, 16, 32].map((d) => rect(d - 4, 36, 8, 7, C.ink))], { x: cx, y: 144, rot: 0 });
      o += [[-38, 204], [-22, 212], [-8, 198], [2, 216], [12, 206], [26, 214], [40, 201], [-30, 222], [16, 221]].map(([a, b]) => sd(cx + a, b, 0.45)).join('');
      for (const sg of [-1, 1]) o += path(`M${cx + sg * 66} 104 q${sg * 12} 22 0 44 M${cx + sg * 82} 98 q${sg * 16} 28 0 56`, 'none', { stroke: C.grey, sw: 4 });
    } else { // V-folded card tilted down to the left, seeds running along the fold
      o += path(`M${cx + 104} 84 L${cx + 122} 128 L${cx - 62} 188 L${cx - 84} 148Z`, C.card, { stroke: C.cardDark, sw: 3 }) + path(`M${cx + 122} 128 L${cx + 104} 156 L${cx - 72} 214 L${cx - 62} 188Z`, C.cardDark, { stroke: '#97703F', sw: 2 });
      for (let k = 0; k < 11; k++) { const t = k / 11; o += sd(cx - 52 + t * 158, 178 - t * 51 - (k % 3) * 5, 0.45, k * 30); }
      o += [[-78, 198], [-88, 208], [-80, 220], [-96, 220], [-66, 221], [-104, 212]].map(([a, b]) => sd(cx + a, b, 0.45)).join('');
    }
    // grid of counts
    o += rect(x, 254, W, 318, C.paper, { r: 18 }); const q = 62, gx = cx - 2 * q, gy = 272;
    c.forEach((v, k) => { const X = gx + (k % 4) * q, Y = gy + Math.floor(k / 4) * q, df = Math.abs(v - 5), f = ['#CBE6B8', '#FFF3CF', '#FBD9A6', '#F4B08A', '#EE9076'][df]; o += rect(X + 2, Y + 2, q - 4, q - 4, f, { r: 6 }) + text(X + q / 2, Y + q / 2 + 10, v, { size: 29, weight: 700 }); });
    o += text(cx, 494, 'Unevenness score', { size: 22 }) + text(cx, 548, sc, { size: 52, weight: 700, fill: [C.leafDark, '#B85C00', C.red][i] });
  });
  o += pill(340, 248, 'Target: 5 seeds in every square. Lower score = more even', { size: 20, pad: 16 });
  o += D.exampleTag(782, 248);
  return D.scene({ title: 'Three seed spacers and their scores', desc: 'Seed counts in 12 squares. Stencil scores 4, shaker 14, folded card 22. Lower is more even. Example data.', topic: 'engineering' }, o);
})();

/* 35-07 Root hairs: dish plus zoom */
scenes['35-07'] = (() => {
  let o = '';
  const dx = 140, dy = 164, R = 112;
  o += circle(dx, dy, R, C.glass, { stroke: C.metal, sw: 5 }) + circle(dx, dy, R - 10, '#1E2624');
  [[-58, 62], [-20, 92], [20, 80], [58, 60]].forEach(([a, l], k) => { o += sprout(dx + a, dy - 30, { h: 34, leaf: 17, stage: 3, lean: 0 }) + root(dx + a, dy - 32, l, { w: 4, bend: k % 2 ? 5 : -5 }) + seed(dx + a - 5, dy - 30, 'radish', 0.42); });
  o += rect(dx + 2, dy - 4, 38, 40, 'none', { stroke: C.sun, sw: 4, r: 4 });
  o += text(130, 334, 'Black cloth makes white roots easy to see', { size: 22, weight: 700, max: 200 });
  // zoom circle
  const cx = 512, cy = 300, r = 244;
  o += line(dx + 40, dy - 4, cx - 200, cy - 160, C.sun, 4) + line(dx + 40, dy + 36, cx - 250, cy + 60, C.sun, 4);
  let z = rect(-r, -r, r * 2, r * 2, '#1E2624');
  const bx = (y) => 10 * Math.sin((y + 256) / 95), hw = 24; // root centre line and half width
  // hairs: none near the tip, short then full length, thinning on older root
  for (let i = 0; i < 74; i++) { const y = -222 + i * 4.15, t = (y + 222) / 307, L = 118 * Math.min(1, (1 - t) * 3.4 + 0.06) * (t < 0.2 ? 0.35 + t * 3.2 : 1) * (0.82 + ((i * 7) % 5) * 0.07); if (t < 0.2 && i % 3) continue; for (const sg of [-1, 1]) { const w = ((i * 11 + (sg > 0 ? 3 : 0)) % 9) - 4; z += path(`M${bx(y) + sg * (hw - 4)} ${y} q${sg * L * 0.5} ${w + 2} ${sg * L} ${w * 2.2 - 3}`, 'none', { stroke: '#F4F1E4', sw: 2.4, op: 0.92 }); } }
  let l = '', rr = ''; for (let y = -262; y <= 178; y += y > 110 ? 2 : 8) { const n = y > 120 ? Math.sqrt(Math.max(0, 1 - ((y - 120) / 58) ** 2)) : 1; l += `${l ? 'L' : 'M'}${bx(y) - hw * n} ${y} `; rr = `L${bx(y) + hw * n} ${y} ` + rr; }
  z += path(l + rr + 'Z', C.root, { stroke: C.rootLine, sw: 3 });
  for (let y = -250; y < 150; y += 26) z += path(`M${bx(y) - 18} ${y} q18 6 36 0`, 'none', { stroke: '#E6DEC6', sw: 2 });
  o += `<clipPath id="rz"><circle cx="0" cy="0" r="${r - 5}"/></clipPath><g transform="translate(${cx} ${cy})"><g clip-path="url(#rz)">${z}</g></g>` + circle(cx, cy, r, 'none', { stroke: C.sun, sw: 8 });
  const L = (ty, title, sub, to) => { o += line(766, ty - 8, to[0], to[1], C.paper, 6) + line(766, ty - 8, to[0], to[1], C.pink, 3) + circle(to[0], to[1], 6, C.pink) + text(776, ty, title, { size: 24, weight: 700, anchor: 'start' }) + (sub ? text(776, ty + 27, sub, { size: 20, anchor: 'start', fill: C.soft, max: 160 }) : ''); };
  L(110, 'Older root', 'hairs dying off', [cx + bx(-205) + 12, cy - 205]);
  L(256, 'Root hairs', 'each is part of one cell', [cx + 92, cy - 42]);
  L(424, 'New growth', 'no hairs yet', [cx + bx(108) + 14, cy + 108]);
  L(520, 'Root tip', 'pushes ahead', [cx + bx(166) + 4, cy + 166]);
  o += rect(28, 404, 206, 168, C.paper, { r: 16 }) + text(131, 442, 'Measure', { size: 24, weight: 700 }) + text(131, 476, 'the bare tip', { size: 22 }) + text(131, 506, 'and the hairy', { size: 22 }) + text(131, 536, 'band in mm', { size: 22 });
  return D.scene({ title: 'Where root hairs grow', desc: 'An enlarged radish root. Long white hairs grow in a band behind the smooth root tip.', topic: 'structure' }, o);
})();

scenes['35-07-b'] = (() => {
  let o = rect(28, 28, 300, 484, C.paper, { r: 18 }) + rect(344, 28, 588, 484, C.paper, { r: 18 });
  const strip = (x, y) => rect(x, y, 78, 260, '#F1E3C4', { stroke: '#C9AE78', sw: 3, r: 3 });
  o += text(178, 70, 'No hairs', { size: 28, weight: 700 }) + strip(139, 104) + text(226, 242, '10 cm', { size: 22, anchor: 'start', weight: 700 }) + text(178, 390, '3 cm', { size: 22, weight: 700 }) + text(178, 440, '10 × 3 = 30', { size: 24 }) + text(178, 484, '30 square cm', { size: 28, weight: 700, fill: C.pink });
  o += text(638, 70, '20 paper hairs', { size: 28, weight: 700 });
  for (let i = 0; i < 10; i++) for (const sg of [-1, 1]) o += rect(sg < 0 ? 599 - 120 : 677 - 10, 106 + i * 26, 130, 21, i % 2 ? '#CFE8F6' : '#BFE0F2', { stroke: C.water, sw: 2, r: 3 });
  o += strip(599, 104) + text(863, 214, 'each hair', { size: 22, weight: 700 }) + text(863, 243, '5 × 1 = 5', { size: 22 });
  o += text(638, 440, '30 + (20 × 5) = 30 + 100', { size: 24 }) + text(638, 484, '130 square cm', { size: 28, weight: 700, fill: C.leafDark });
  return D.scene({ title: 'Paper model of root hairs', desc: 'A strip of 30 square centimeters becomes 130 square centimeters when 20 paper hairs are added.', topic: 'structure', h: 540 }, o);
})();

/* 35-08 Light home and dark home, heights to one scale */
scenes['35-08'] = (() => {
  const base = 446, px = 33; let o = rect(0, 0, 480, 600, '#FFF7DC') + rect(480, 0, 480, 600, '#2B3432');
  const cups = (cx, h, opt) => { const w = 190; return (opt.pale ? thin : String)(Array.from({ length: 7 }, (_, k) => { const j = ((k * 37) % 11) / 11 - 0.5; return sprout(cx - 66 + k * 22, base, { h: h * (1 + j * 0.14), lean: j * (opt.pale ? 26 : 8), ...opt }); }).join('')) + D.cup(cx - w / 2, base - 26, { w, h: 104, fillH: 74 }); };
  o += D.lamp(250, 92, { w: 280, beam: 332, spread: 34, op: 0.55 }) + cups(262, 4 * px, { leaf: 44 });
  o += cups(666, 9 * px, { pale: true, leaf: 24 });
  o += D.ruler(70, base, 10, { px, w: 48, side: 'left' }) + `<g>${rect(828, base - 10 * px - 48, 62, 28, '#2B3432')}</g>` + D.ruler(836, base, 10, { px, w: 48, side: 'right', unit: '' }) + text(860, base - 10 * px - 24, 'cm', { size: 18, weight: 700, fill: '#fff' });
  o += line(118, base - 4 * px, 176, base - 4 * px, C.pink, 4, { dash: '7 7' }) + line(836, base - 9 * px, 742, base - 9 * px, C.pinkLight, 4, { dash: '7 7' });
  // packet between them
  o += arrow(428, 292, 372, 344, { w: 7, head: 20, color: C.pink, curve: 0 }) + arrow(532, 292, 584, 344, { w: 7, head: 20, color: C.pinkLight, curve: 0 });
  o += rect(424, 152, 112, 144, C.paper, { r: 8, stroke: C.ink, sw: 3 }) + path('M424 180 L424 160 Q424 152 432 152 L528 152 Q536 152 536 160 L536 180Z', C.pink) + seed(462, 214, 'radish', 1) + seed(496, 214, 'radish', 1) + text(480, 258, 'one', { size: 22, weight: 700 }) + text(480, 283, 'packet', { size: 22, weight: 700 });
  o += pill(240, 564, 'Light home: short and green', { fill: C.leafDark, size: 22 }) + pill(720, 564, 'Dark home: tall and yellow', { fill: '#F2E58F', color: C.ink, size: 22 });
  return D.scene({ title: 'Same seeds in two homes', desc: 'Radish from one packet. In light it is about 4 cm tall and green. In the dark it is about 9 cm tall and yellow.', topic: 'structure' }, o);
})();

scenes['35-08-b'] = (() => {
  const P = [['Day 5', 'just out of the box', C.pale, 7.2], ['Day 6', 'one day of light', '#C5D96A', 7.3], ['Day 8', 'three days of light', C.leaf, 7.4]], xs = [28, 334, 640], W = 292, base = 388, px = 33; let o = '';
  P.forEach(([d, s, col, h], i) => {
    const x = xs[i], cx = x + W / 2;
    o += rect(x, 28, W, 484, C.paper, { r: 18 }) + text(cx, 68, d, { size: 30, weight: 700 }) + text(cx, 98, s, { size: 22, fill: C.soft }) + line(x + 14, base - 7.35 * px, x + W - 14, base - 7.35 * px, C.pink, 3, { dash: '9 9' });
    o += thin(Array.from({ length: 5 }, (_, k) => { const j = ((k * 37) % 11) / 11 - 0.5; return sprout(cx - 44 + k * 22, base, { h: h * px * (1 + j * 0.12), lean: j * 26, pale: true, leaf: 34 }); }).join('')).replaceAll(C.pale, col).replaceAll('#FFF9D6', i === 2 ? '#CFE8B4' : '#FFF9D6') + D.cup(cx - 76, base - 24, { w: 152, h: 92, fillH: 64 });
    o += rect(cx - 90, 468, 180, 32, col, { r: 16 }) + text(cx, 491, 'leaf color', { size: 20, weight: 700 });
  });
  return D.scene({ title: 'Cup C moved into the light', desc: 'Leaves change from yellow to pale green to green over three days. The stems stay about the same height.', topic: 'structure', h: 540 }, o);
})();

/* 35-09 Pea maze, cut-away boxes */
// a pea stem along points, with leaf pairs at the given fractions and a tendril at the tip
const vine = (P, leaves, { w = 7, stem = '#A9CF6E', leaf = '#7DB653' } = {}) => {
  const at = (u) => { const n = P.length - 1, i = Math.min(n - 1, Math.floor(u * n)), t = u * n - i, q = (k) => P[Math.max(0, Math.min(n, k))]; const c = (d) => { const [a, b, e, f] = [q(i - 1)[d], q(i)[d], q(i + 1)[d], q(i + 2)[d]]; return 0.5 * (2 * b + (e - a) * t + (2 * a - 5 * b + 4 * e - f) * t * t + (3 * b - a - 3 * e + f) * t ** 3); }; return [c(0), c(1)]; };
  let d = ''; for (let i = 0; i <= 80; i++) { const [a, b] = at(i / 80); d += `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)} `; }
  const one = (rot, k) => g(path('M0 0 C5 -13 26 -14 32 0 C26 14 5 13 0 0Z', leaf) + line(4, 0, 24, 0, '#DDF0C4', 1.8), { rot, s: k });
  const pair = (u, k) => { const [a, b] = at(u), [c, e] = at(Math.max(0, u - 0.03)), r = (Math.atan2(b - e, a - c) * 180) / Math.PI; return g(one(62, k) + one(-62, k), { x: a, y: b, rot: r }); };
  const [tx, ty] = at(1), [px, py] = at(0.97), r = (Math.atan2(ty - py, tx - px) * 180) / Math.PI;
  return path(d, 'none', { stroke: '#4F7A2C', sw: w + 2.5 }) + path(d, 'none', { stroke: stem, sw: w }) + leaves.map((u) => pair(u, 0.95)).join('') + g(one(34, 0.85) + one(-34, 0.85) + path('M0 0 q22 -4 30 6 q4 9 -5 9', 'none', { stroke: stem, sw: 3 }), { x: tx, y: ty, rot: r });
};
scenes['35-09'] = (() => {
  const W = 300, H = 478, y = 94; let o = '';
  const shoebox = (x, inside) => rect(x, y, W, H, C.card, { r: 4 }) + rect(x + 14, y + 14, W - 28, H - 28, '#4A423A') + inside + rect(x, y, W, H, 'none', { r: 4, stroke: C.cardDark, sw: 4 }) + rect(x + W - 84, y - 3, 52, 20, '#FFF1B8') ;
  const cup = (x) => D.cup(x - 48, 458, { w: 96, h: 98, fillH: 62 });
  const X1 = 36, X2 = 624, hole = (x) => x + W - 58;
  // light: strong wedge from the hole, then dimmer pools at each gap
  const L = '#FFE48A';
  const maze = path(`M${X1 + W - 84} 108 L${X1 + W - 32} 108 L${X1 + W - 14} 126 L${X1 + W - 14} 248 L${X1 + 14} 248 L${X1 + 14} 190Z`, L, { op: 0.6 }) + path(`M${X1 + 14} 248 L${X1 + 96} 248 L${X1 + W - 14} 330 L${X1 + W - 14} 372 L${X1 + 14} 372Z`, L, { op: 0.3 }) + path(`M${X1 + W - 96} 372 L${X1 + W - 14} 372 L${X1 + W - 14} 500 L${X1 + 60} 500Z`, L, { op: 0.15 })
    + rect(X1 + 96, 248, W - 110, 13, C.card, { stroke: C.cardDark, sw: 2 }) + rect(X1 + 14, 372, W - 110, 13, C.card, { stroke: C.cardDark, sw: 2 });
  const open = path(`M${X2 + W - 84} 108 L${X2 + W - 32} 108 L${X2 + W - 14} 126 L${X2 + W - 14} 558 L${X2 + 14} 558 L${X2 + 14} 420Z`, L, { op: 0.45 });
  const v1 = [[X1 + 118, 500], [X1 + 126, 452], [X1 + 170, 420], [X1 + 226, 398], [X1 + 240, 352], [X1 + 196, 318], [X1 + 116, 296], [X1 + 62, 262], [X1 + 74, 210], [X1 + 140, 182], [X1 + 208, 156], [X1 + 240, 124]];
  const v2 = [[X2 + 118, 500], [X2 + 122, 420], [X2 + 138, 340], [X2 + 166, 260], [X2 + 202, 184], [X2 + 238, 126]];
  o += shoebox(X1, maze + vine(v1, [0.1, 0.24, 0.42, 0.56, 0.74, 0.88]) + cup(X1 + 118)) + shoebox(X2, open + vine(v2, [0.22, 0.42, 0.6, 0.78]) + cup(X2 + 118));
  for (const x of [X1, X2]) o += arrow(hole(x) + 38, 34, hole(x) + 6, 84, { color: C.sunDeep, w: 7, head: 20 });
  o += text(X1 + 96, 66, 'Maze', { size: 32, weight: 700 }) + text(X2 + 96, 66, 'No walls', { size: 32, weight: 700 });
  // middle labels
  const lab = (ty, s, t) => line(480 - D.textW(s, 24, 700) / 2 - 8, ty - 8, t[0], t[1], C.ink, 2.5) + circle(t[0], t[1], 5, C.ink) + text(480, ty, s, { size: 24, weight: 700 });
  o += text(480, 66, 'Light only', { size: 24, weight: 700 }) + text(480, 95, 'gets in here', { size: 24, weight: 700 }) + arrow(400, 66, 318, 88, { w: 4, head: 14 }) ;
  o += lab(262, 'Card wall 2', [X1 + W - 40, 254]) + lab(386, 'Card wall 1', [X1 + 190, 378]);
  o += rect(364, 424, 232, 132, C.paper, { r: 16 }) + text(480, 462, 'The tip bends', { size: 24, weight: 700, fill: C.leafDark }) + text(480, 494, 'toward the', { size: 24, weight: 700, fill: C.leafDark }) + text(480, 526, 'brightest light', { size: 24, weight: 700, fill: C.leafDark });
  return D.scene({ title: 'A pea shoot grows through a maze to the light', desc: 'In a cut-away shoebox a pea winds around two card walls to a hole. In a box with no walls it grows in a smooth curve.', topic: 'light' }, o);
})();

/* 35-10 Light patch spreading */
scenes['35-10'] = (() => {
  const x0 = 72, y0 = 206, k = 17.4, q = 38; let o = '';
  const st = [[10, 2, '#FFC933'], [20, 4, '#FFE27A'], [40, 8, '#FFF4C7']];
  const X4 = x0 + 40 * k;
  o += path(`M${x0 + 10} ${y0} L${X4} ${y0 - 4 * q} L${X4} ${y0 + 4 * q}Z`, '#FFD95A', { op: 0.55 });
  st.forEach(([d, n, f]) => {
    const cx = x0 + d * k, s = n * q, a = cx - s / 2, b = y0 - s / 2;
    let p = rect(a, b, s, s, f); for (let i = 0; i <= n; i++) p += line(a + i * q, b, a + i * q, b + s, '#A98A2E', 2) + line(a, b + i * q, a + s, b + i * q, '#A98A2E', 2);
    o += p + rect(a, b, s, s, 'none', { stroke: C.ink, sw: 3.5 });
  });
  // phone with its light
  o += rect(28, y0 - 70, 40, 140, C.ink, { r: 9 }) + rect(66, y0 - 13, 10, 26, '#FFF3B0', { r: 4, stroke: C.sunDeep, sw: 3 }) + text(52, y0 - 86, 'light', { size: 22, weight: 700 });
  // distance rail
  const ry = 398; o += line(x0, ry, X4, ry, C.ink, 4) + line(x0, ry - 10, x0, ry + 10, C.ink, 4) + text(x0, ry + 36, '0', { size: 24, weight: 700 });
  st.forEach(([d, n]) => { const cx = x0 + d * k; o += line(cx, ry - 10, cx, ry + 10, C.ink, 4) + text(cx, ry + 36, `${d} cm`, { size: 24, weight: 700 }) + text(cx, ry + 76, `${n * n} squares`, { size: 27, weight: 700, fill: '#A34E00' }); });
  o += rect(130, 508, 700, 60, C.paper, { r: 30 }) + text(480, 548, 'Twice as far: 4 times the squares to light up', { size: 28, weight: 700 });
  return D.scene({ title: 'A patch of light spreads with distance', desc: 'The same light covers 4 squares at 10 cm, 16 at 20 cm and 64 at 40 cm, so each square gets less.', topic: 'light' }, o);
})();

scenes['35-10-b'] = (() => {
  const L = 96, px = 9.2, SH = 542, xs = [150, 455, 760], D3 = [[10, 38, 26, C.leaf, 9], [20, 54, 24, '#6DB04A', 7], [40, 84, 20, '#B9CF62', 5]]; let o = '';
  o += rect(24, SH, 912, 40, C.coirDark, { r: 6 });
  o += path(`M60 ${L} L900 ${L} L900 542 L60 542Z`, '#FFE27A', { op: 0.4 }) + D.lamp(480, L, { w: 860, beam: 0, cord: false }) + text(480, L - 9, 'LED lamp', { size: 20, weight: 700, fill: '#fff' });
  const books = ['#B5524A', '#3E6E8E', '#C98B2B', '#5B7F4A', '#7A5A92'];
  D3.forEach(([d, h, lf, col, sw], i) => {
    const cx = xs[i], rim = L + d * px, ch = i === 2 ? SH - rim : 78, cb = rim + ch; let n = Math.round((SH - cb) / 26), bh = (SH - cb) / Math.max(1, n);
    if (SH - cb < 8) n = 0;
    for (let k = 0; k < n; k++) o += rect(cx - 74 + (k % 2) * 8, cb + k * bh, 146 - (k % 3) * 6, bh - 1, books[(k + i) % 5], { r: 3 }) + rect(cx - 62 + (k % 2) * 8, cb + k * bh + bh * 0.3, 18, bh * 0.35, '#fff', { op: 0.7 });
    const pl = Array.from({ length: 6 }, (_, k) => { const j = ((k * 37) % 11) / 11 - 0.5; return sprout(cx - 40 + k * 16, rim + 16, { h: (h + 16) * (1 + j * 0.14), leaf: lf, lean: j * (4 + i * 6) }); }).join('').replaceAll(C.leafLight, col).replaceAll(C.leaf, col);
    o += (i === 2 ? pl.replace(/stroke="#D6336C" stroke-width="[\d.]+"/g, 'stroke="#E08FAA" stroke-width="3.5"') : pl) + D.cup(cx - 60, rim, { w: 120, h: ch, fillH: 54 });
    const ax = cx + 108; o += line(cx + 66, rim, ax + 14, rim, C.ink, 3) + arrow(ax, (L + rim) / 2, ax, L + 6, { w: 4, head: 13 }) + arrow(ax, (L + rim) / 2, ax, rim - 2, { w: 4, head: 13 }) + pill(ax, (L + rim) / 2, `${d} cm`, { size: 21, pad: 10 });
  });
  o += text(150, SH + 28, 'shorter, greener', { size: 23, weight: 700, fill: '#fff' }) + text(455, SH + 28, 'in between', { size: 23, weight: 700, fill: '#fff' }) + text(760, SH + 28, 'taller, thinner, paler', { size: 23, weight: 700, fill: '#fff' });
  return D.scene({ title: 'Cups at three distances from one lamp', desc: 'Stacks of books hold cups 10, 20 and 40 cm below a lamp. Near plants are short and green, far plants taller and paler.', topic: 'light' }, o);
})();

/* 35-11 Self-watering cup with particle zoom */
scenes['35-11'] = (() => {
  let o = ''; const cx = 218;
  // plants, inner cup, outer cup
  o += Array.from({ length: 7 }, (_, k) => { const j = ((k * 37) % 11) / 11 - 0.5; return sprout(cx - 78 + k * 26, 212, { h: 104 * (1 + j * 0.2), lean: j * 8, leaf: 38 }); }).join('');
  const trap = (y1, w1, y2, w2, f, op = 1) => path(`M${cx - w1} ${y1} L${cx + w1} ${y1} L${cx + w2} ${y2} L${cx - w2} ${y2}Z`, f, { op });
  o += trap(196, 142, 562, 104, C.glass, 0.6) + trap(446, 116, 558, 104, C.water, 0.8) + path(`M${cx - 142} 196 L${cx - 104} 562 L${cx + 104} 562 L${cx + 142} 196`, 'none', { stroke: C.soft, sw: 5 });
  o += trap(208, 118, 402, 98, C.coir) + path(`M${cx - 122} 176 L${cx - 98} 404 L${cx + 98} 404 L${cx + 122} 176`, 'none', { stroke: C.ink, sw: 5 }) + rect(cx - 150, 172, 300, 10, C.soft, { r: 5 });
  // wick
  const wd = `M${cx - 14} 552 L${cx - 14} 270 Q${cx} 254 ${cx + 14} 270 L${cx + 14} 552Z`;
  o += path(wd, '#FFF8E7', { stroke: '#D8C79C', sw: 3 }) + Array.from({ length: 14 }, (_, k) => path(`M${cx - 10} ${290 + k * 19} q5 -7 10 0 t10 0`, 'none', { stroke: '#D8C79C', sw: 2 })).join('');
  for (const y of [500, 420, 340]) o += arrow(cx, y + 26, cx, y - 26, { color: C.water, w: 7, head: 20 });
  for (const sg of [-1, 1]) o += arrow(cx + sg * 22, 300, cx + sg * 78, 262, { color: C.waterLight, w: 6, head: 17, curve: sg * 10 });
  o += rect(cx - 24, 408, 48, 34, 'none', { stroke: C.pink, sw: 4, r: 4 });
  // zoom
  const zx = 606, zy = 268, R = 214; o += line(cx + 24, 408, zx - 150, zy - 152, C.pink, 3) + line(cx + 24, 442, zx - 128, zy + 171, C.pink, 3);
  let z = rect(-R, -R, 2 * R, 2 * R, '#FBF7EA'); const fib = (x) => path(`M${x - 24} 230 C${x - 40} 110 ${x + 4} 40 ${x - 18} -60 S${x - 4} -200 ${x - 14} -240 L${x + 26} -240 C${x + 40} -170 ${x + 6} -130 ${x + 24} -50 S${x + 6} 110 ${x + 22} 230Z`, '#EBD9AE', { stroke: '#C7AE74', sw: 3 });
  const dot = (x, y) => circle(x, y, 14, C.water, { stroke: '#1E6FA6', sw: 2.5 }) + circle(x - 4, y - 5, 3.5, '#fff', { op: 0.8 });
  z += fib(-130) + fib(0) + fib(130);
  for (const c of [-66, 65]) for (let r = 0; r < 12; r++) { const Y = 200 - r * 25, bow = Math.sin((200 - Y) / 62) * 4; if (Y < -88) break; const n = 3; for (let k = 0; k < n; k++) z += dot(c - 27 + k * 27 + bow + (r % 2 ? 4 : -3), Y + (k === 1 ? 5 : 0)); }
  // creeping front: edges higher than the middle
  for (const c of [-66, 65]) z += dot(c - 31, -102) + dot(c + 32, -104) + dot(c - 35, -128) + dot(c + 33, -130);
  for (const c of [-66, 65]) z += arrow(c, -112, c, -176, { color: C.pink, w: 8, head: 22 });
  o += `<clipPath id="wz"><circle cx="0" cy="0" r="${R - 5}"/></clipPath><g transform="translate(${zx} ${zy})"><g clip-path="url(#wz)">${z}</g></g>` + circle(zx, zy, R, 'none', { stroke: C.pink, sw: 8 });
  // labels
  const la = (ty, a, b, to) => line(836, ty - 8, to[0], to[1], C.ink, 2.5) + circle(to[0], to[1], 5, C.ink) + text(842, ty, a, { size: 23, weight: 700, anchor: 'start' }) + (b ? text(842, ty + 26, b, { size: 20, anchor: 'start', fill: C.soft }) : '');
  o += la(168, 'Fiber', 'of cotton', [zx + 134, zy - 90]) + la(300, 'Water', 'particles', [zx + 92, zy + 26]);
  o += rect(396, 498, 536, 76, C.paper, { r: 16 }) + text(664, 529, 'Water sticks to the fibers and to itself,', { size: 24, weight: 700 }) + text(664, 559, 'so it creeps up the gaps.', { size: 24, weight: 700 });
  o += text(cx - 58, 508, 'water', { size: 23, weight: 700 }) + text(cx + 58, 508, 'store', { size: 23, weight: 700 });
  return D.scene({ title: 'How a wick waters plants', desc: 'A cotton wick carries water up from a store to the coir. The zoom shows water particles clinging between fibers.', topic: 'water' }, o);
})();

scenes['35-11-b'] = (() => {
  const wl = 446, px = 25, xs = [340, 535, 730], S = [['Paper towel', 11, '#FDFDF8', '#D5D9D2'], ['Cotton', 7, '#FFF3D6', '#D8C79C'], ['Plastic', 0, '#E4EEF2', '#A7B8BF']]; let o = '';
  o += rect(28, 28, 904, 504, C.paper, { r: 18 });
  o += path(`M250 ${wl} L880 ${wl} L880 502 Q880 514 868 514 L262 514 Q250 514 250 502Z`, C.water, { op: 0.55 }) + path(`M250 410 L250 502 Q250 514 262 514 L868 514 Q880 514 880 502 L880 410`, 'none', { stroke: C.soft, sw: 5 });
  o += rect(230, 74, 670, 14, '#E8B04A', { r: 7 });
  S.forEach(([n, h, f, e], i) => {
    const x = xs[i], w = 62; o += rect(x - w / 2, 80, w, wl + 44 - 80, f, { stroke: e, sw: 3, r: 2 });
    if (h) o += path(`M${x - w / 2 + 2} ${wl + 42} L${x - w / 2 + 2} ${wl - h * px + 6} Q${x} ${wl - h * px - 10} ${x + w / 2 - 2} ${wl - h * px + 6} L${x + w / 2 - 2} ${wl + 42}Z`, C.water, { op: 0.62 });
    o += rect(x - w / 2 - 3, 66, w + 6, 30, C.pink, { r: 5 });
    o += line(x + w / 2 + 6, wl - h * px, x + w / 2 + 24, wl - h * px, C.pink, 4) + text(x + w / 2 + 30, wl - h * px + (h ? 9 : -10), `${h} cm`, { size: 26, weight: 700, anchor: 'start', fill: C.pink });
    o += text(x, 54, n, { size: 25, weight: 700 });
  });
  o += D.ruler(180, wl, 13, { px, w: 48 }) + D.exampleTag(104, 60) + text(104, 250, 'After', { size: 26, weight: 700 }) + text(104, 282, '10', { size: 26, weight: 700 }) + text(104, 314, 'minutes', { size: 26, weight: 700 });
  return D.scene({ title: 'How high water climbed in ten minutes', desc: 'Water climbed 11 cm in paper towel, 7 cm in cotton and 0 cm in plastic. Example data.', topic: 'water', h: 560 }, o);
})();

/* 35-12 Salty seeds: dishes and a roadside */
scenes['35-12'] = (() => {
  const Q = [['No salt', 0, 19], ['1.5 g', 3, 16], ['3 g', 6, 8], ['6 g', 12, 1]], xs = [138, 366, 594, 822]; let o = rect(24, 24, 912, 338, C.paper, { r: 18 });
  Q.forEach(([n, cubes, up], i) => {
    const x = xs[i], cy = 210, s = Array.from({ length: 20 }, (_, k) => ((k * 7 + 3) % 20 < up ? 'sprouted' : 'not'));
    if (s.filter((v) => v === 'sprouted').length !== up) throw new Error('35-12');
    // salt pile beside the amount
    o += text(cubes ? x + 26 : x, 74, n, { size: 28, weight: 700 });
    if (cubes) { let left = cubes, row = 0, per = cubes === 3 ? 2 : cubes === 6 ? 3 : 5; while (left > 0) { const m = Math.min(left, per - row); for (let k = 0; k < m; k++) o += rect(x - 50 - m * 6 + k * 12 + (cubes === 12 ? -4 : 4), 64 - row * 12, 11, 11, '#EAF3F7', { stroke: '#7F9AA6', sw: 2, r: 2 }); left -= m; row++; } }
    o += D.dish(x, cy, 104, { seeds: s, fill: ['#F7FBFD', '#EEF6FA', '#E4EFF5', '#D8E7EF'][i] });
    o += text(x, 346, `${up} of 20`, { size: 27, weight: 700, fill: i < 2 ? C.leafDark : C.red });
  });
  o += D.exampleTag(480, 362);
  // roadside strip
  const y = 384; o += `<clipPath id="rd"><rect x="24" y="${y}" width="912" height="192" rx="18"/></clipPath><g clip-path="url(#rd)">` + rect(24, y, 912, 192, '#D5E6EF') + path(`M24 ${y + 76} L372 ${y + 76} Q420 ${y + 78} 452 ${y + 104} Q520 ${y + 122} 936 ${y + 122} L936 ${y + 200} L24 ${y + 200}Z`, C.coir) + rect(24, y + 70, 336, 34, '#555F63') + rect(24, y + 62, 336, 10, '#fff', { r: 4 });
  for (let k = 0; k < 24; k++) o += rect(36 + k * 13.4, y + 56 + (k % 3) * 3, 6, 6, '#fff', { stroke: '#7F9AA6', sw: 1.5 });
  o += '</g>' + arrow(330, y + 54, 486, y + 104, { color: C.water, w: 8, head: 22, curve: 24 });
  o += [[524, 46, 1], [572, 48, 1], [626, 52, 2], [680, 60, 0], [736, 66, 0], [794, 70, 0], [850, 72, 0], [900, 70, 0]].map(([x, h, b]) => sprout(x, y + 124, { h, species: 'broccoli', wilt: b === 1, brown: b > 0, leaf: b ? 26 : 30 })).join('');
  o += text(192, y + 40, 'Salt on an icy road', { size: 23, weight: 700 }) + text(700, y + 168, 'Plants near the road get the most salt', { size: 23, weight: 700, fill: '#fff' }) + text(196, y + 146, 'Salty water runs off', { size: 23, weight: 700, fill: '#fff' });
  return D.scene({ title: 'More salt, fewer sprouts', desc: 'Of 20 radish seeds, 19 sprout with no salt, then 16, 8 and 1 as salt rises. Below, road salt washes to roadside plants. Example data.', topic: 'water' }, o);
})();

export default scenes;
