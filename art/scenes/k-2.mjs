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

export default scenes;
