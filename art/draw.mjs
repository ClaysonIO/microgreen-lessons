// Drawing kit for lesson illustrations. Every function returns an SVG string.
// Coordinates are pixels on a 960 x 600 canvas unless scene() is given other sizes.
export const C = {
  ink: '#16302B', soft: '#4B635D', paper: '#FFFFFF', line: '#B9C9C2',
  leaf: '#3F9B3A', leafLight: '#86C64A', leafDark: '#1F6B33',
  pink: '#D6336C', pinkLight: '#F4A3BF', pale: '#F2E58F', paleStem: '#FBF6D3',
  purple: '#6B3FA0', purpleLight: '#C3A6E0', tray: '#26312F', trayLight: '#475653',
  coir: '#8A5A33', coirDark: '#6B4324', coirLight: '#B98A5B', soil: '#4A3426',
  water: '#2F8FCE', waterLight: '#A9D8F2', sun: '#FFC22E', sunDeep: '#F08C00',
  red: '#D9402B', orange: '#F08C3A', glass: '#DCEEF3', metal: '#A7B4B0', card: '#D9B07A', cardDark: '#B98D55',
  root: '#FFFDF5', rootLine: '#D9CFB4', grey: '#8B9995',
};
export const TINT = {
  seeds: '#F6EBD9', structure: '#E6F2DF', light: '#FFF3CF', water: '#DFF0F8', chemistry: '#F1E6F7',
  data: '#E7EDF6', engineering: '#ECEFEA', food: '#FBE6E1', earth: '#E4EEE0',
};
const FONT = "Arial, 'Liberation Sans', Helvetica, sans-serif";
const r1 = (n) => Math.round(n * 10) / 10;
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
let uid = 0;

/* ---------- basics ---------- */
export const g = (inner, { x = 0, y = 0, s = 1, rot = 0, op = 1 } = {}) =>
  `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${s !== 1 ? ` scale(${s})` : ''}"${op !== 1 ? ` opacity="${op}"` : ''}>${[].concat(inner).join('')}</g>`;
export const rect = (x, y, w, h, fill = C.paper, { r = 0, stroke = 'none', sw = 0, op = 1, dash = '' } = {}) =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r}" fill="${fill}"${sw ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}${op !== 1 ? ` opacity="${op}"` : ''}/>`;
export const circle = (x, y, r, fill = C.paper, { stroke = 'none', sw = 0, op = 1, dash = '' } = {}) =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${sw ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}${op !== 1 ? ` opacity="${op}"` : ''}/>`;
export const ellipse = (x, y, rx, ry, fill = C.paper, { stroke = 'none', sw = 0, op = 1, rot = 0 } = {}) =>
  `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${sw ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${op !== 1 ? ` opacity="${op}"` : ''}${rot ? ` transform="rotate(${rot} ${r1(x)} ${r1(y)})"` : ''}/>`;
export const line = (x1, y1, x2, y2, stroke = C.ink, w = 3, { dash = '', op = 1 } = {}) =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}${op !== 1 ? ` opacity="${op}"` : ''}/>`;
export const path = (d, fill = 'none', { stroke = 'none', sw = 0, op = 1, dash = '' } = {}) =>
  `<path d="${d}" fill="${fill}"${sw ? ` stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}${op !== 1 ? ` opacity="${op}"` : ''}/>`;

/** Approximate rendered width of a string (Arial). */
export const textW = (s, size = 24, weight = 400) =>
  [...String(s)].reduce((a, c) => a + (/[ilj.,'|:;!]/.test(c) ? 0.27 : /[ftrI() ]/.test(c) ? 0.33 : /[mwMW%]/.test(c) ? 0.86 : /[A-Z]/.test(c) ? 0.69 : 0.555), 0) * size * (weight >= 600 ? 1.06 : 1);
/** Text. `max` wraps to that pixel width. y is the baseline of the first line. */
export const text = (x, y, s, { size = 24, weight = 400, anchor = 'middle', fill = C.ink, max = 0, lh = 1.22, italic = false } = {}) => {
  let lines = String(s).split('\n');
  if (max) lines = lines.flatMap((l) => {
    const out = []; let cur = '';
    for (const w of l.split(' ')) { const t = cur ? cur + ' ' + w : w; if (textW(t, size, weight) > max && cur) { out.push(cur); cur = w; } else cur = t; }
    return [...out, cur];
  });
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}"${italic ? ' font-style="italic"' : ''}>${lines.map((l, i) => (i ? `<tspan x="${r1(x)}" dy="${r1(size * lh)}">${esc(l)}</tspan>` : lines.length > 1 ? `<tspan x="${r1(x)}">${esc(l)}</tspan>` : esc(l))).join('')}</text>`;
};
/** Rounded tag with centered text. x,y = center. */
export const pill = (x, y, s, { fill = C.ink, color = '#fff', size = 22, weight = 700, pad = 16 } = {}) => {
  const w = textW(s, size, weight) + pad * 2, h = size * 1.7;
  return rect(x - w / 2, y - h / 2, w, h, fill, { r: h / 2 }) + text(x, y + size * 0.35, s, { size, weight, fill: color });
};
/** Numbered circle for step order. */
export const badge = (x, y, n, { fill = C.ink, r = 22 } = {}) => circle(x, y, r, fill) + text(x, y + r * 0.36, n, { size: r * 1.1, weight: 700, fill: '#fff' });
/** Arrow. curve > 0 bows left of travel, < 0 bows right. */
export const arrow = (x1, y1, x2, y2, { color = C.ink, w = 5, curve = 0, head = 16, dash = '' } = {}) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const cx = mx + (dy / L) * curve, cy = my - (dx / L) * curve;
  const a = Math.atan2(y2 - cy, x2 - cx);
  const bx = x2 - Math.cos(a) * head * 0.8, by = y2 - Math.sin(a) * head * 0.8;
  const p = (o) => `${r1(x2 - Math.cos(a + o) * head)} ${r1(y2 - Math.sin(a + o) * head)}`;
  return path(`M${r1(x1)} ${r1(y1)} Q${r1(cx)} ${r1(cy)} ${r1(bx)} ${r1(by)}`, 'none', { stroke: color, sw: w, dash }) + `<path d="M${r1(x2)} ${r1(y2)} L${p(0.48)} L${p(-0.48)} Z" fill="${color}"/>`;
};
/** Label with a leader line to a point. (x,y) = text baseline; `to` = [x,y] target. */
export const label = (x, y, s, to, { size = 23, weight = 700, anchor = 'start', fill = C.ink, max = 0 } = {}) => {
  let out = '';
  if (to) {
    const first = String(s).split('\n')[0], w = Math.min(max || 1e9, textW(first, size, weight));
    const ex = anchor === 'start' ? (to[0] < x ? x - 8 : x + w + 8) : anchor === 'end' ? (to[0] > x ? x + 8 : x - w - 8) : x;
    const ey = anchor === 'middle' ? (to[1] > y ? y + 10 : y - size) : y - size * 0.34;
    out += line(ex, ey, to[0], to[1], C.ink, 2) + circle(to[0], to[1], 5, C.ink);
  }
  return out + text(x, y, s, { size, weight, anchor, fill, max });
};
/** White rounded panel, optional heading along its top. */
export const panel = (x, y, w, h, title = '', { fill = C.paper, head = C.ink, size = 24 } = {}) =>
  rect(x, y, w, h, fill, { r: 18 }) + (title ? text(x + w / 2, y + 38, title, { size, weight: 700, fill: head, max: w - 24 }) : '');
export const check = (x, y, s = 1, color = C.leaf) => g(path('M-14 0 L-4 11 L15 -12', 'none', { stroke: color, sw: 8 }), { x, y, s });
export const cross = (x, y, s = 1, color = C.red) => g(path('M-11 -11 L11 11 M11 -11 L-11 11', 'none', { stroke: color, sw: 8 }), { x, y, s });

/** Full SVG document. topic sets the background tint. title/desc are for screen readers. */
export const scene = ({ title, desc, topic = 'seeds', w = 960, h = 600, bg }, ...body) => {
  uid++;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d" font-family="${FONT}"><title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>${rect(0, 0, w, h, bg || TINT[topic] || TINT.seeds)}${body.flat(9).join('')}</svg>\n`;
};

/* ---------- plants ---------- */
/** Seeds. species: radish pea sunflower basil broccoli bean. s=1 is an enlarged, easy-to-see size. */
export const seed = (x, y, species = 'radish', s = 1, rot = 0) => {
  const k = {
    radish: () => ellipse(0, 0, 13, 11, '#A4512F') + path('M-8 -3 Q0 -9 8 -3', 'none', { stroke: '#C97B56', sw: 2.5 }),
    broccoli: () => circle(0, 0, 10, '#4C3426') + circle(-3, -3, 2.5, '#83624F'),
    basil: () => ellipse(0, 0, 9, 6, '#222B2A') + ellipse(-2, -2, 3, 1.5, '#5D6A68'),
    pea: () => circle(0, 0, 20, '#A9BF5A') + path('M-12 -6 Q-4 -15 7 -11', 'none', { stroke: '#D4E191', sw: 4 }) + circle(9, 6, 3, '#6E8135'),
    bean: () => path('M-24 0 C-24 -18 -6 -17 0 -11 C8 -18 25 -15 24 2 C22 18 -22 20 -24 0Z', '#F0E2C2', { stroke: '#CDB88C', sw: 2.5 }) + ellipse(0, -8, 5, 2.5, '#A98B57'),
    sunflower: () => path('M0 -27 C14 -14 15 10 0 22 C-15 10 -14 -14 0 -27Z', '#2A2C30') + ['-6 -9 Q-9 4 -5 14', '0 -18 L0 18', '6 -9 Q9 4 5 14'].map((d) => path('M' + d, 'none', { stroke: '#EDEAE0', sw: 2.6 })).join(''),
  };
  return g((k[species] || k.radish)(), { x, y, s, rot });
};
// one notched (heart-shaped) brassica seed leaf, base at 0,0 pointing right
const heart = (L, W, c, vein) => path(`M0 0 C${L * 0.18} ${-W * 0.95} ${L * 0.85} ${-W * 1.05} ${L} ${-W * 0.42} Q${L * 1.04} ${-W * 0.12} ${L * 0.86} 0 Q${L * 1.04} ${W * 0.12} ${L} ${W * 0.42} C${L * 0.85} ${W * 1.05} ${L * 0.18} ${W * 0.95} 0 0Z`, c) + path(`M${L * 0.08} 0 L${L * 0.72} 0`, 'none', { stroke: vein, sw: Math.max(1.2, L * 0.045) });
const oval = (L, W, c, vein) => path(`M0 0 C${L * 0.2} ${-W} ${L * 0.85} ${-W} ${L} 0 C${L * 0.85} ${W} ${L * 0.2} ${W} 0 0Z`, c) + path(`M${L * 0.08} 0 L${L * 0.8} 0`, 'none', { stroke: vein, sw: Math.max(1.2, L * 0.045) });
/** True leaf of a brassica: scalloped edge. */
export const trueLeaf = (x, y, L = 60, rot = -90, c = C.leaf) => g(path(`M0 0 L${L * 0.3} 0 Q${L * 0.28} ${-L * 0.2} ${L * 0.45} ${-L * 0.17} Q${L * 0.5} ${-L * 0.34} ${L * 0.68} ${-L * 0.26} Q${L * 0.82} ${-L * 0.32} ${L * 0.88} ${-L * 0.16} Q${L * 1.04} ${-L * 0.1} ${L} 0 Q${L * 1.04} ${L * 0.1} ${L * 0.88} ${L * 0.16} Q${L * 0.82} ${L * 0.32} ${L * 0.68} ${L * 0.26} Q${L * 0.5} ${L * 0.34} ${L * 0.45} ${L * 0.17} Q${L * 0.28} ${L * 0.2} ${L * 0.3} 0`, c, { stroke: c, sw: 3 }) + path(`M${L * 0.3} 0 L${L * 0.86} 0 M${L * 0.5} 0 L${L * 0.62} ${-L * 0.13} M${L * 0.5} 0 L${L * 0.62} ${L * 0.13}`, 'none', { stroke: '#CFE8B4', sw: Math.max(1.5, L * 0.03) }), { x, y, rot });
/** Root with fine hairs, growing down from (x,y). */
export const root = (x, y, len = 60, { hairs = true, w = 5, bend = 6, branches = 0 } = {}) => {
  const at = (t) => [bend * Math.sin(t * Math.PI * 1.6), len * t];
  let d = 'M0 0'; for (let i = 1; i <= 10; i++) { const [a, b] = at(i / 10); d += ` L${r1(a)} ${r1(b)}`; }
  let o = '';
  if (hairs) for (let i = 0; i < 13; i++) { const [a, b] = at(0.12 + i * 0.05); const l = w * 2.3 * Math.sin((i + 2) / 16 * Math.PI); o += line(a - l, b + 2, a + l, b + 2, C.rootLine, 1.4); }
  for (let i = 0; i < branches; i++) { const [a, b] = at(0.3 + i * 0.16); const sgn = i % 2 ? 1 : -1; o += path(`M${r1(a)} ${r1(b)} q${sgn * len * 0.14} ${len * 0.05} ${sgn * len * 0.24} ${len * 0.18}`, 'none', { stroke: C.rootLine, sw: w * 0.55 }); }
  return g(o + path(d, 'none', { stroke: C.rootLine, sw: w + 2 }) + path(d, 'none', { stroke: C.root, sw: w }), { x, y });
};
/**
 * A seedling whose stem base is at (x,y) and grows up.
 * species: radish broccoli kale basil sunflower pea. stage: 0 seed, 1 root out, 2 hook, 3 seed leaves open, 4 true leaves.
 * h stem height px; lean px sideways at top; pale = grown in dark; wilt = drooping; roots = px of root below; tone 'purple' for purple stems/leaves.
 */
export const sprout = (x, y, { species = 'radish', stage = 3, h = 110, lean = 0, pale = false, wilt = false, roots = 0, tone = '', leaf = 0, brown = false } = {}) => {
  const sp = { radish: [C.pink, C.leaf, 0.3], broccoli: ['#A9C77C', C.leafDark, 0.24], kale: [C.purpleLight, C.leafDark, 0.25], basil: ['#9CCB74', C.leafLight, 0.2], sunflower: ['#CDE0A0', C.leaf, 0.38], pea: ['#7DB653', C.leaf, 0.3], cabbage: [C.purple, '#5C5A8E', 0.26] }[species] || [C.pink, C.leaf, 0.3];
  let stem = sp[0], lf = sp[1], vein = '#CFE8B4';
  if (tone === 'purple') { stem = C.purple; lf = '#7A4B9A'; vein = C.purpleLight; }
  if (tone === 'green') { stem = '#A9C77C'; }
  if (pale) { stem = C.paleStem; lf = C.pale; vein = '#FFF9D6'; }
  if (brown) { stem = '#B59A6A'; lf = '#A98D4F'; vein = '#D9C692'; }
  const sw = Math.max(4, Math.min(species === 'sunflower' ? 12 : 9, h * (species === 'sunflower' ? 0.085 : 0.06)));
  let o = roots ? root(0, 0, roots, { w: Math.max(3.5, sw * 0.7) }) : '';
  const S = Math.max(0.35, Math.min(1, h / 110));
  if (stage === 0) return g(o + seed(0, -8 * S, species === 'kale' || species === 'cabbage' ? 'broccoli' : species, S * 0.9), { x, y });
  if (stage === 1) return g(root(3, -6 * S, roots || 34 * S, { w: 4.5 * S + 1 }) + seed(0, -9 * S, species === 'kale' || species === 'cabbage' ? 'broccoli' : species, S), { x, y });
  const edge = pale ? path(`M0 0 C0 ${-h * 0.5} ${lean} ${-h * 0.6} ${lean} ${-h}`, 'none', { stroke: '#D8CC86', sw: sw + 2.5 }) : '';
  if (stage === 2) { // hook
    const hh = h, d = `M0 0 C-2 ${-hh * 0.6} 0 ${-hh} ${hh * 0.2} ${-hh} C${hh * 0.4} ${-hh} ${hh * 0.4} ${-hh * 0.78} ${hh * 0.34} ${-hh * 0.66}`;
    return g(o + path(d, 'none', { stroke: stem, sw }) + g(oval(sw * 3.4, sw * 1.2, lf, vein), { x: hh * 0.34, y: -hh * 0.68, rot: 100 }), { x, y });
  }
  let tx = lean, ty = -h, ang = Math.atan2(-h * 0.4, lean * 1.0) * 57.3 + 90, d = `M0 0 C0 ${-h * 0.5} ${lean} ${-h * 0.6} ${lean} ${-h}`;
  if (wilt) { tx = h * 0.42 * (lean < 0 ? -1 : 1); ty = -h * 0.42; ang = lean < 0 ? -140 : 140; d = `M0 0 C0 ${-h * 0.75} ${tx * 0.75} ${-h * 0.95} ${tx} ${ty}`; }
  o += (wilt ? '' : edge) + path(d, 'none', { stroke: stem, sw });
  if (species === 'pea') { // compound leaves + tendrils
    const pair = (px, py, k, rot) => g([g(oval(34 * k, 14 * k, lf, vein), { rot: -28 }), g(oval(34 * k, 14 * k, lf, vein), { rot: 208 })], { x: px, y: py, rot });
    const k = Math.max(0.5, h / 130) * (leaf || 1);
    const p = (t) => { const a = 1 - t; return [3 * a * t * t * lean + t ** 3 * lean, -(3 * a * a * t * h * 0.5 + 3 * a * t * t * h * 0.6 + t ** 3 * h)]; };
    if (!wilt) { for (const t of [0.42, 0.7]) if (stage > 2) { const [a, b] = p(t); o += pair(a, b, k * (0.75 + t * 0.2), ang * t); } o += path(`M${tx} ${ty} q${10 * k} ${-26 * k} ${26 * k} ${-24 * k} q${13 * k} ${3 * k} ${7 * k} ${12 * k} q${-6 * k} ${5 * k} ${-8 * k} ${-3 * k}`, 'none', { stroke: stem, sw: Math.max(2, sw * 0.4) }); }
    o += pair(tx, ty, k * 0.95, ang);
    return g(o, { x, y });
  }
  const L = leaf || Math.min(h * sp[2] + 16, 78), W = L * (species === 'sunflower' ? 0.42 : species === 'basil' ? 0.5 : 0.55);
  const one = species === 'sunflower' || species === 'basil' ? oval : heart;
  const c2 = pale || tone || brown ? lf : species === 'radish' ? C.leafLight : lf;
  o += g([g(one(L, W, lf, vein), { rot: wilt ? 25 : -20 }), g(one(L, W, c2, vein), { rot: wilt ? 155 : 200 }), stage >= 4 ? trueLeaf(-3, 0, L * 1.05, -112, tone ? lf : C.leafDark) + trueLeaf(3, 0, L * 0.85, -62, tone ? lf : C.leafDark) : ''], { x: tx, y: ty, rot: ang });
  return g(o, { x, y });
};
/** Row of seedlings between x and x+w standing on y. jitter makes heights natural. */
export const row = (x, y, w, n, opt = {}) => Array.from({ length: n }, (_, i) => {
  const j = ((i * 37) % 11) / 11 - 0.5;
  return sprout(x + (w * (i + 0.5)) / n, y + ((i * 13) % 3), { ...opt, h: (opt.h || 70) * (1 + j * (opt.jitter ?? 0.22)), lean: (opt.lean || 0) + j * 6 });
}).join('');

/* ---------- containers and tools ---------- */
/** Growing tray, side view. (x,y) = top-left of the rim. Plants stand on the medium. */
export const tray = (x, y, w, { h = 46, species = 'radish', stage = 3, plantH = 70, n = 0, medium = C.coir, lean = 0, pale = false, wilt = false, tone = '', jitter, seeds = 0, brown = false } = {}) => {
  let o = '';
  if (n) o += row(x + 18, y + 6, w - 36, n, { species, stage, h: plantH, lean, pale, wilt, tone, jitter, brown });
  o += path(`M${x + 6} ${y + 14} Q${x + w / 4} ${y - 2} ${x + w / 2} ${y + 5} T${x + w - 6} ${y + 12} L${x + w - 8} ${y + 24} L${x + 8} ${y + 24}Z`, medium);
  if (seeds) for (let i = 0; i < seeds; i++) o += seed(x + 26 + ((w - 52) * i) / Math.max(1, seeds - 1), y + 3 - (i % 2) * 3, species, 0.55, i * 40);
  return o + path(`M${x} ${y + 12} L${x + w} ${y + 12} L${x + w - 10} ${y + h} L${x + 10} ${y + h}Z`, C.tray) + rect(x - 5, y + 8, w + 10, 9, C.trayLight, { r: 4 });
};
/** Clear plastic cup with medium inside, side view. (x,y)=top-left of rim. plants: options for row(). water = px of puddle at the bottom. */
export const cup = (x, y, { w = 120, h = 130, medium = C.coir, fillH = 70, plants = null, n = 5, water = 0, holes = false, waterColor = C.water } = {}) => {
  const t = 0.09 * w, yb = y + h, ym = yb - 6 - fillH, inset = (yy) => t * ((yy - y) / h);
  const poly = (y1, y2, c, op = 1) => path(`M${x + inset(y1) + 4} ${y1} L${x + w - inset(y1) - 4} ${y1} L${x + w - inset(y2) - 4} ${y2} L${x + inset(y2) + 4} ${y2}Z`, c, { op });
  return (plants ? row(x + inset(ym) + 10, ym + 4, w - 2 * inset(ym) - 20, n, plants) : '') + (fillH ? poly(ym, yb - 5, medium) : '') + (water ? poly(yb - 5 - water, yb - 5, waterColor, fillH ? 0.75 : 0.85) : '')
    + path(`M${x} ${y} L${x + w} ${y} L${x + w - t} ${yb} L${x + t} ${yb}Z`, C.glass, { op: 0.35 }) + path(`M${x} ${y} L${x + t} ${yb} L${x + w - t} ${yb} L${x + w} ${y}`, 'none', { stroke: C.soft, sw: 4 }) + rect(x - 5, y - 4, w + 10, 8, C.soft, { r: 4 })
    + (holes ? [0.3, 0.5, 0.7].map((f) => rect(x + w * f - 5, yb - 4, 10, 8, C.paper) + drop(x + w * f, yb + 22, 0.5)).join('') : '');
};
/** Straight-sided glass jar with coloured liquid. (x,y)=top-left. */
export const jar = (x, y, { w = 110, h = 170, liquid = C.water, level = 0.6, lid = false, inside = '' } = {}) => {
  const lh = (h - 14) * level;
  return rect(x, y + 10, w, h - 10, C.glass, { r: 14, op: 0.5 }) + (level ? path(`M${x + 5} ${y + h - 6 - lh} L${x + w - 5} ${y + h - 6 - lh} L${x + w - 5} ${y + h - 16} Q${x + w - 5} ${y + h - 5} ${x + w - 16} ${y + h - 5} L${x + 16} ${y + h - 5} Q${x + 5} ${y + h - 5} ${x + 5} ${y + h - 16}Z`, liquid, { op: 0.9 }) : '') + inside
    + rect(x, y + 10, w, h - 10, 'none', { r: 14, stroke: C.soft, sw: 4 }) + rect(x + 6, y, w - 12, 14, lid ? C.metal : C.glass, { r: 4, stroke: C.soft, sw: 3 });
};
/** Petri dish / plate from above with things on it. seeds: array of 'sprouted' | 'not' laid out on rings, or pass `inside`. */
export const dish = (x, y, r = 90, { fill = '#FBFBF4', seeds = null, species = 'radish', inside = '' } = {}) => {
  let o = circle(x, y, r, C.glass, { stroke: C.metal, sw: 4 }) + circle(x, y, r * 0.88, fill);
  if (seeds) seeds.forEach((s, i) => { const a = i * 2.399, d = r * 0.74 * Math.sqrt((i + 0.6) / seeds.length); const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d; o += s === 'sprouted' ? path(`M${r1(px)} ${r1(py)} q6 12 -2 24`, 'none', { stroke: C.rootLine, sw: 5 }) + path(`M${r1(px)} ${r1(py)} q6 12 -2 24`, 'none', { stroke: '#fff', sw: 2.5 }) + seed(px, py, species, 0.55) : seed(px, py, species, 0.55); });
  return o + inside;
};
export const drop = (x, y, s = 1, c = C.water) => g(path('M0 -20 C10 -5 14 2 14 9 A14 14 0 0 1 -14 9 C-14 2 -10 -5 0 -20Z', c) + path('M-6 8 Q-5 15 2 16', 'none', { stroke: '#fff', sw: 3, op: 0.8 }), { x, y, s });
/** Spray bottle, nozzle points left by default; flip for right. (x,y)=nozzle tip. */
export const spray = (x, y, { s = 1, flip = false, mist = true } = {}) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${mist ? Array.from({ length: 16 }, (_, i) => circle(-14 - (i % 4) * 22, (i % 5) * ((i % 4) + 1) * 6 - 6 + (i % 3) * 6, 3.6, C.water, { op: 0.8 })).join('') : ''}${rect(0, -8, 16, 16, C.ink, { r: 3 })}${path('M14 -14 L70 -14 Q84 -14 84 0 L84 20 L46 20 L40 8 L14 8Z', C.pink)}${path('M30 10 Q22 26 30 38', 'none', { stroke: C.ink, sw: 7 })}${rect(52, 18, 28, 20, C.ink)}${path('M46 38 L86 38 Q104 56 104 80 L104 150 Q104 162 92 162 L40 162 Q28 162 28 150 L28 80 Q28 56 46 38Z', C.glass, { stroke: C.soft, sw: 4 })}${path('M31 92 L101 92 L101 149 Q101 159 91 159 L41 159 Q31 159 31 149Z', C.waterLight)}</g>`;
export const sun = (x, y, r = 46, { rays = 12 } = {}) => Array.from({ length: rays }, (_, i) => { const a = (i / rays) * 6.283; return line(x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25, x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6, C.sun, r * 0.17); }).join('') + circle(x, y, r, C.sun);
export const moon = (x, y, r = 40) => path(`M${x + r * 0.3} ${y - r} A${r} ${r} 0 1 0 ${x + r} ${y + r * 0.35} A${r * 0.8} ${r * 0.8} 0 0 1 ${x + r * 0.3} ${y - r}Z`, '#5B6B9E');
/** LED bar lamp with a light beam. (x,y)=centre of the lamp underside; beam = length px; color = beam colour. */
export const lamp = (x, y, { w = 220, beam = 200, spread = 50, color = '#FFE27A', op = 0.5, cord = true } = {}) => (cord ? line(x, y - 26, x, y - 70, C.ink, 4) : '') + (beam ? path(`M${x - w / 2 + 10} ${y} L${x + w / 2 - 10} ${y} L${x + w / 2 + spread} ${y + beam} L${x - w / 2 - spread} ${y + beam}Z`, color, { op }) : '') + rect(x - w / 2, y - 28, w, 24, C.ink, { r: 8 }) + rect(x - w / 2 + 12, y - 6, w - 24, 8, color, { r: 4 });
export const flashlight = (x, y, { s = 1, rot = 0, beam = 160, color = '#FFE27A' } = {}) => g((beam ? path(`M60 -20 L${60 + beam} -58 L${60 + beam} 58 L60 20Z`, color, { op: 0.55 }) : '') + rect(-60, -15, 90, 30, C.pink, { r: 8 }) + path('M28 -15 L60 -26 L60 26 L28 15Z', C.ink) + rect(-30, -19, 22, 7, C.ink, { r: 3 }), { x, y, s, rot });
/** Window with sky and sun. */
export const windowPane = (x, y, w = 200, h = 240) => rect(x, y, w, h, '#BFE3F5', { r: 4 }) + sun(x + w * 0.68, y + h * 0.28, Math.min(w, h) * 0.13) + rect(x, y, w, h, 'none', { r: 4, stroke: C.paper, sw: 14 }) + line(x + w / 2, y, x + w / 2, y + h, C.paper, 9) + line(x, y + h / 2, x + w, y + h / 2, C.paper, 9) + rect(x - 16, y + h + 4, w + 32, 14, C.cardDark, { r: 4 });
/** Magnifying glass; `inside` is drawn clipped in the lens with (0,0) at the lens centre. */
export const lens = (x, y, r = 100, inside = '', { handle = 45, fill = C.paper } = {}) => { const id = 'c' + ++uid, a = (handle * Math.PI) / 180; return `<clipPath id="${id}"><circle cx="0" cy="0" r="${r - 5}"/></clipPath>` + line(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * r * 1.75, y + Math.sin(a) * r * 1.75, C.cardDark, 20) + circle(x, y, r, fill) + `<g transform="translate(${x} ${y})"><g clip-path="url(#${id})">${inside}</g></g>` + circle(x, y, r, 'none', { stroke: C.ink, sw: 9 }); };
/** Vertical ruler standing on y (0 at the bottom). px = pixels per unit. */
export const ruler = (x, y, units = 8, { px = 30, w = 46, unit = 'cm', side = 'left' } = {}) => { const H = units * px; let o = rect(x, y - H - 16, w, H + 16, '#F6D77C', { r: 4, stroke: '#C9A33A', sw: 2 }); for (let i = 0; i <= units * 2; i++) { const yy = y - (i * px) / 2, L = i % 2 ? 9 : 17; o += side === 'left' ? line(x + w, yy, x + w - L, yy, C.ink, 2) : line(x, yy, x + L, yy, C.ink, 2); if (i % 2 === 0 && i) o += text(side === 'left' ? x + 13 : x + w - 13, yy + 6, i / 2, { size: 17, weight: 700 }); } return o + (unit ? text(x + w / 2, y - H - 24, unit, { size: 18, weight: 700 }) : ''); };
/** Cardboard box, open front, dark inside; for light-proof covers. */
export const box = (x, y, w, h, inside = '', { dark = true } = {}) => rect(x, y, w, h, C.card, { r: 4 }) + rect(x + 14, y + 14, w - 28, h - 20, dark ? '#3A3F3D' : '#F3E3C6') + inside + rect(x, y, w, h, 'none', { r: 4, stroke: C.cardDark, sw: 4 });
/** Clear zip bag. */
export const zipBag = (x, y, w, h, inside = '') => rect(x, y, w, h, C.glass, { r: 10, op: 0.75 }) + inside + rect(x, y, w, h, 'none', { r: 10, stroke: C.soft, sw: 3 }) + rect(x, y + 10, w, 12, C.water, { op: 0.8 });
export const thermometer = (x, y, frac = 0.5, { h = 190, label: lb = '', color = C.red } = {}) => rect(x - 13, y, 26, h, C.paper, { r: 13, stroke: C.soft, sw: 3 }) + circle(x, y + h + 10, 25, color, { stroke: C.soft, sw: 3 }) + rect(x - 6, y + h - (h - 16) * frac, 12, (h - 16) * frac + 10, color, { r: 6 }) + [0.2, 0.4, 0.6, 0.8].map((f) => line(x + 16, y + h - (h - 16) * f, x + 26, y + h - (h - 16) * f, C.soft, 3)).join('') + (lb ? text(x, y + h + 66, lb, { size: 24, weight: 700 }) : '');
export const clock = (x, y, r = 50, hour = 3, min = 0) => circle(x, y, r, C.paper, { stroke: C.ink, sw: 6 }) + Array.from({ length: 12 }, (_, i) => { const a = i * 0.5236; return line(x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76, x + Math.cos(a) * r * 0.84, y + Math.sin(a) * r * 0.84, C.soft, 3); }).join('') + [[(hour + min / 60) / 12, 0.45, 7], [min / 60, 0.66, 5]].map(([f, l, w]) => { const a = f * 6.283 - 1.571; return line(x, y, x + Math.cos(a) * r * l, y + Math.sin(a) * r * l, C.ink, w); }).join('') + circle(x, y, 5, C.pink);
/** Digital scale with a reading; things stand on its pan at y. */
export const scale = (x, y, reading = '12.4 g', { w = 190 } = {}) => rect(x, y, w, 12, C.metal, { r: 6 }) + path(`M${x + 16} ${y + 12} L${x + w - 16} ${y + 12} L${x + w} ${y + 72} L${x} ${y + 72}Z`, C.ink) + rect(x + w / 2 - 58, y + 26, 116, 34, '#CDE7C6', { r: 5 }) + text(x + w / 2, y + 51, reading, { size: 23, weight: 700 });
export const scissors = (x, y, { s = 1, rot = 0 } = {}) => g(path('M0 0 L-92 -20 L-20 8Z', C.metal) + path('M0 0 L-92 20 L-20 -8Z', '#C9D3D0') + circle(28, -22, 18, 'none', { stroke: C.pink, sw: 9 }) + circle(28, 22, 18, 'none', { stroke: C.pink, sw: 9 }) + line(0, 0, 14, -12, C.pink, 9) + line(0, 0, 14, 12, C.pink, 9) + circle(-4, 0, 4, C.ink), { x, y, s, rot });
export const fan = (x, y, { s = 1, wind = true } = {}) => g([0, 120, 240].map((a) => g(path('M0 0 C10 -16 14 -44 0 -52 C-22 -46 -16 -14 0 0Z', C.water), { rot: a })).join('') + circle(0, 0, 60, 'none', { stroke: C.ink, sw: 5 }) + circle(0, 0, 9, C.ink) + rect(-6, 60, 12, 40, C.ink) + rect(-36, 98, 72, 12, C.ink, { r: 6 }) + (wind ? [-28, 0, 28].map((d) => path(`M78 ${d} q18 -12 36 0 t36 0`, 'none', { stroke: C.water, sw: 5 })).join('') : ''), { x, y, s });
/** Spoon, bowl to the left. */
export const spoon = (x, y, { s = 1, rot = 0, fill = C.metal, full = '' } = {}) => g(rect(16, -5, 110, 10, fill, { r: 5 }) + ellipse(-8, 0, 30, 20, fill) + (full ? ellipse(-8, -3, 23, 13, full) : ''), { x, y, s, rot });
export const cloud = (x, y, s = 1, c = C.paper) => g(circle(-34, 6, 26, c) + circle(0, -10, 34, c) + circle(36, 4, 28, c) + rect(-58, 4, 120, 28, c, { r: 14 }), { x, y, s });
/** Cut-away tub of soil. (x,y)=top-left. inside drawn over the soil. */
export const soilTub = (x, y, w, h, inside = '', { fill = C.soil } = {}) => rect(x + 4, y + h * 0.16, w - 8, h * 0.84 - 4, fill, { r: 10 }) + Array.from({ length: 22 }, (_, i) => circle(x + 20 + ((i * 71) % (w - 40)), y + h * 0.24 + ((i * 47) % (h * 0.68)), 3 + (i % 3), i % 2 ? '#6D5140' : '#2F2119')).join('') + inside + path(`M${x} ${y} L${x} ${y + h - 12} Q${x} ${y + h} ${x + 12} ${y + h} L${x + w - 12} ${y + h} Q${x + w} ${y + h} ${x + w} ${y + h - 12} L${x + w} ${y}`, 'none', { stroke: C.soft, sw: 5 });
/** Bunch of cut greens. */
export const bunch = (x, y, { species = 'radish', h = 110, n = 7, pale = false, tone = '', wilt = false } = {}) => Array.from({ length: n }, (_, i) => g(sprout(0, 0, { species, h: h * (0.85 + ((i * 5) % 4) * 0.06), pale, tone, wilt }), { x: x + (i - (n - 1) / 2) * 6, y, rot: (i - (n - 1) / 2) * (60 / n) })).join('') + rect(x - n * 3.4 - 6, y - 24, n * 6.8 + 12, 11, C.water, { r: 5 });
/** Plant cell (rounded brick) with nucleus; options for chloroplasts. */
export const cell = (x, y, w, h, { fill = '#E9F5DA', wall = C.leafDark, nucleus = true, chloro = 0, vac = false, sw = 5 } = {}) => rect(x, y, w, h, fill, { r: 10, stroke: wall, sw }) + (vac ? rect(x + w * 0.2, y + h * 0.2, w * 0.6, h * 0.58, C.waterLight, { r: 12, op: 0.8 }) : '') + (nucleus ? circle(x + w * 0.8, y + h * 0.28, Math.min(w, h) * 0.13, C.purple) : '') + Array.from({ length: chloro }, (_, i) => ellipse(x + w * (0.12 + ((i * 0.37) % 0.78)), y + h * (i % 2 ? 0.87 : 0.12), 9, 5, C.leaf)).join('');

/* ---------- charts ---------- */
/** Axes. Returns {svg, X, Y}. xTicks/yTicks: array of values or [value,label] pairs. Ranges [min,max]. (x,y) = top-left of plot area. */
export const axes = (x, y, w, h, { xr = [0, 10], yr = [0, 10], xTicks = [], yTicks = [], xLabel = '', yLabel = '', size = 20, grid = true } = {}) => {
  const X = (v) => x + ((v - xr[0]) / (xr[1] - xr[0])) * w, Y = (v) => y + h - ((v - yr[0]) / (yr[1] - yr[0])) * h;
  const pr = (t) => (Array.isArray(t) ? t : [t, t]);
  let o = rect(x, y, w, h, '#fff');
  for (const t of yTicks.map(pr)) o += (grid ? line(x, Y(t[0]), x + w, Y(t[0]), '#E1E8E4', 1.5) : '') + text(x - 10, Y(t[0]) + size * 0.35, t[1], { size, anchor: 'end' });
  for (const t of xTicks.map(pr)) o += line(X(t[0]), y + h, X(t[0]), y + h + 6, C.ink, 2) + text(X(t[0]), y + h + size + 9, t[1], { size });
  o += line(x, y, x, y + h, C.ink, 3) + line(x, y + h, x + w, y + h, C.ink, 3);
  if (xLabel) o += text(x + w / 2, y + h + size * 2 + 22, xLabel, { size: size + 2, weight: 700 });
  if (yLabel) o += `<g transform="translate(${r1(x - 10 - Math.max(18, ...yTicks.map((t) => textW(pr(t)[1], size))) - 16)} ${r1(y + h / 2)}) rotate(-90)">${text(0, 0, yLabel, { size: size + 2, weight: 700 })}</g>`;
  return { svg: o, X, Y };
};
export const bars = (ax, items, { w = 50, base = 0, show = true, size = 21 } = {}) => items.map(({ x, v, color = C.leaf, label: l }) => { const X = ax.X(x), y = ax.Y(v), y0 = ax.Y(base); return rect(X - w / 2, y, w, Math.max(1, y0 - y), color, { r: 4 }) + (show ? text(X, y - 9, l ?? v, { size, weight: 700 }) : ''); }).join('');
export const series = (ax, pts, { color = C.leaf, w = 5, dots = 7, smooth = false, dash = '' } = {}) => { const P = pts.map(([a, b]) => [ax.X(a), ax.Y(b)]); let d = `M${r1(P[0][0])} ${r1(P[0][1])}`; for (let i = 1; i < P.length; i++) { if (smooth) { const m = (P[i - 1][0] + P[i][0]) / 2; d += ` C${r1(m)} ${r1(P[i - 1][1])} ${r1(m)} ${r1(P[i][1])} ${r1(P[i][0])} ${r1(P[i][1])}`; } else d += ` L${r1(P[i][0])} ${r1(P[i][1])}`; } return path(d, 'none', { stroke: color, sw: w, dash }) + (dots ? P.map(([a, b]) => circle(a, b, dots, color, { stroke: '#fff', sw: 2 })).join('') : ''); };
export const points = (ax, pts, { color = C.pink, r = 8 } = {}) => pts.map(([a, b]) => circle(ax.X(a), ax.Y(b), r, color, { stroke: '#fff', sw: 2 })).join('');
/** Line plot of X marks above a number line. counts: {value: n}. */
export const linePlot = (x, y, w, counts, { range = [0, 8], step = 1, size = 22, mark = 24, labelText = '' } = {}) => { let o = line(x, y, x + w, y, C.ink, 4); const X = (v) => x + 20 + ((v - range[0]) / (range[1] - range[0])) * (w - 40); for (let v = range[0]; v <= range[1] + 1e-9; v += step) { v = Math.round(v * 1000) / 1000; o += line(X(v), y - 7, X(v), y + 7, C.ink, 3) + text(X(v), y + 34, v, { size }); } for (const [v, n] of Object.entries(counts)) for (let i = 0; i < n; i++) o += cross(X(+v), y - 24 - i * mark, mark / 36, C.pink); return o + (labelText ? text(x + w / 2, y + 68, labelText, { size, weight: 700 }) : ''); };
/** Use on every chart whose numbers are invented for illustration. */
export const exampleTag = (x, y) => pill(x, y, 'Example data', { fill: C.soft, size: 18, pad: 12 });
