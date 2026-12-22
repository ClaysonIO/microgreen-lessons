import * as D from '../draw.mjs';
const { C } = D;
const stages = [['Day 0', 'Sow'], ['Day 2', 'Roots'], ['Day 3', 'Uncover'], ['Day 7', 'Green up'], ['Day 10', 'Harvest']];
const w = 208, gap = 24, x0 = 32;
let s = '';
stages.forEach(([d, t], i) => {
  const x = x0 + i * (w + gap), y = 372;
  s += D.rect(x - 8, 28, w + 16, 484, i === 2 ? '#CFE0C6' : C.paper, { r: 18 }) + D.text(x + w / 2, 76, d, { size: 34, weight: 700 }) + D.text(x + w / 2, 110, t, { size: 25, fill: C.soft });
  const tw = w - 24, tx = x + 12, o = { h: 90 };
  if (i === 0) s += D.tray(tx, y, tw, { ...o, seeds: 9 }) + D.seed(x + 62, 200, 'radish', 1.5, 20) + D.seed(x + 118, 236, 'radish', 1.5, -30) + D.seed(x + 82, 290, 'radish', 1.5, 60) + D.seed(x + 146, 306, 'radish', 1.5, 10) + D.arrow(x + 176, 196, x + 176, 300, { color: C.pink });
  if (i === 1) s += D.rect(tx - 2, y - 104, tw + 4, 120, C.tray, { r: 10 }) + D.rect(tx + 12, y - 90, tw - 24, 104, '#5B6B65') + D.rect(tx + 6, y + 6, tw - 12, 84, C.coir, { r: 6 }) + D.row(tx + 10, y + 12, tw - 20, 5, { stage: 1, h: 120, jitter: 0 }) + D.rect(tx - 5, y + 84, tw + 10, 12, C.tray, { r: 5 }) + D.text(x + w / 2, y - 120, 'covered', { size: 22, weight: 700 });
  if (i === 2) s += D.tray(tx, y, tw, { ...o, n: 5, stage: 2, plantH: 84, pale: true }) + D.arrow(x + w / 2, 262, x + w / 2, 188, { color: C.pink }) + D.rect(tx + 4, 148, tw - 8, 26, C.tray, { r: 8 });
  if (i === 3) s += D.sun(x + w / 2, 186, 32) + D.tray(tx, y, tw, { ...o, n: 5, plantH: 92 });
  if (i === 4) s += D.tray(tx, y, tw, { ...o, n: 5, plantH: 138 }) + D.line(x + 4, y - 16, x + w - 4, y - 16, C.ink, 4, { dash: '9 9' }) + D.scissors(x + w - 40, y - 16, { s: 0.55 }) + D.text(x + w / 2, y + 58, 'cut here', { size: 22, weight: 700, fill: '#fff' });
});
export default { 'guide-timeline': D.scene({ title: 'One tray from seed to harvest', desc: 'Five stages of a radish tray: sow, roots, uncover, green up, harvest.', topic: 'structure', w: 1200, h: 540 }, s) };
