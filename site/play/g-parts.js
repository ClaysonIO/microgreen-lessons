// Sort the Plate (lesson k2-19). One food at a time. The player taps the plant part it comes from.
export const css = `
.pp-wrap{display:grid;gap:.9rem;justify-items:center}
.pp-food{background:#fff;border-radius:1.25rem;padding:.6rem 1rem .8rem;width:min(100%,17rem);text-align:center}
.pp-food svg{width:100%;max-height:11rem}
.pp-food b{display:block;font:700 1.6rem/1.1 Gabarito,sans-serif}
.pp-food small{display:inline-block;margin-top:.3rem;background:var(--ink);color:#fff;border-radius:2rem;padding:0 .7rem;font-size:.9rem;font-weight:600}
.pp-bins{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:.5rem;width:100%;max-width:44rem}
.pp-bins .chip{min-height:3.5rem;font-size:1.15rem;padding:.4rem .3rem}
.pp-bins .chip.ok{background:#dff0d5;border-color:var(--leaf);opacity:1}.pp-bins .chip.no{background:#ffd9e3;border-color:var(--pink);opacity:1}
.pp-next{min-height:3rem;display:flex;align-items:center}
@media (max-width:40rem){.pp-bins{grid-template-columns:repeat(3,minmax(0,1fr))}.pp-food svg{max-height:8.5rem}}`;

const BINS = ['Root', 'Stem', 'Leaf', 'Flower', 'Fruit', 'Seed'];

/** Each food is drawn on a 200 x 150 canvas. */
const art = (D) => {
  const { C } = D, P = D.path, G = '#4FA84A', DG = C.leafDark;
  const tops = (x, y) => [-24, -8, 8, 24].map((dx) => P(`M${x} ${y} Q${x + dx * 0.4} ${y - 22} ${x + dx} ${y - 40}`, 'none', { stroke: G, sw: 6 })).join('');
  const blob = (pts, r, c) => pts.map(([x, y]) => D.circle(x, y, r, c)).join('');
  return {
    carrot: () => tops(100, 52) + P('M74 50 Q100 38 126 50 Q116 110 100 144 Q84 110 74 50Z', C.orange) + [70, 88, 106].map((y) => D.line(86, y, 100, y + 3, '#C96A1E', 3)).join(''),
    radish: () => tops(100, 60) + P('M100 112 Q104 132 98 146', 'none', { stroke: '#F6DCE5', sw: 5 }) + D.circle(100, 88, 32, C.pink) + P('M82 74 Q90 64 102 62', 'none', { stroke: C.pinkLight, sw: 5 }),
    asparagus: () => [70, 100, 130].map((x, i) => D.rect(x - 8, 40 + i * 6, 16, 104 - i * 6, G, { r: 6 }) + P(`M${x - 9} ${46 + i * 6} Q${x} ${6 + i * 6} ${x + 9} ${46 + i * 6}Z`, DG) + [70, 100].map((y) => P(`M${x - 8} ${y} l8 -10 l8 10Z`, DG)).join('')).join(''),
    lettuce: () => [[-52, 0.9, C.leaf], [52, 0.9, C.leaf], [-26, 1, C.leafLight], [26, 1, C.leafLight], [0, 1.05, '#A5D86A']].map(([dx, k, c]) => D.ellipse(100 + dx, 86 - k * 10, 34 * k, 52 * k, c, { rot: dx * 0.5 }) + D.line(100 + dx * 0.3, 136, 100 + dx, 60, '#E4F4CC', 3)).join('') + D.ellipse(100, 138, 30, 8, '#E4F4CC'),
    kale: () => D.rect(96, 100, 8, 46, '#8CBF7A', { r: 4 }) + D.trueLeaf(100, 124, 112, -90, DG),
    broccoli: () => P('M88 78 L84 142 Q100 148 116 142 L112 78Z', '#8CC66A') + P('M90 96 L62 72 M110 96 L138 72', 'none', { stroke: '#8CC66A', sw: 12 }) + blob([[58, 62], [84, 44], [116, 44], [142, 62], [100, 62], [72, 78], [128, 78], [100, 34]], 22, DG) + blob([[64, 54], [92, 36], [122, 40], [104, 58], [136, 66], [76, 72]], 4, '#5FA84F'),
    cauliflower: () => P('M40 96 Q36 140 100 146 Q164 140 160 96 Q130 120 100 118 Q70 120 40 96Z', G) + blob([[66, 80], [100, 62], [134, 80], [84, 96], [116, 96], [100, 84]], 26, '#F6F0DC') + blob([[70, 74], [100, 56], [128, 76], [92, 92], [112, 98]], 4, '#DDD3B4'),
    peas: () => P('M22 70 Q100 20 178 70 Q100 132 22 70Z', G) + P('M34 72 Q100 104 166 72 Q100 118 34 72Z', '#2F7F33') + [56, 78, 100, 122, 144].map((x, i) => D.circle(x, 76 + (i === 2 ? 8 : i % 2 ? 5 : 0), 13, '#B6DB6C') + D.circle(x - 4, 71 + (i === 2 ? 8 : i % 2 ? 5 : 0), 3, '#E4F4B6')).join('') + P('M22 70 q-12 -6 -14 -18', 'none', { stroke: G, sw: 5 }),
    corn: () => D.ellipse(100, 76, 30, 62, C.sun) + Array.from({ length: 30 }, (_, i) => D.circle(82 + (i % 5) * 9, 34 + Math.floor(i / 5) * 14, 3.4, C.sunDeep)).join('') + P('M68 146 Q52 96 74 60 Q76 110 100 146Z', G) + P('M132 146 Q148 96 126 60 Q124 110 100 146Z', '#6DBB55'),
    tomato: () => D.circle(100, 90, 50, C.red) + P('M70 66 Q80 56 94 56', 'none', { stroke: '#F08A78', sw: 6 }) + [0, 72, 144, 216, 288].map((a) => D.g(P('M0 0 Q7 -14 0 -26 Q-7 -14 0 0Z', DG), { x: 100, y: 46, rot: a + 20 })).join('') + D.rect(97, 26, 6, 18, DG, { r: 3 }),
    potato: () => P('M36 84 C34 44 96 34 132 46 C176 60 178 112 138 128 C96 142 38 128 36 84Z', '#C79A63') + [[70, 70], [112, 62], [140, 92], [88, 108], [58, 96]].map(([x, y]) => D.ellipse(x, y, 6, 3, '#9A7140')).join('') + P('M112 62 q4 -10 12 -12', 'none', { stroke: '#EDE3C8', sw: 4 }),
    microgreens: () => D.bunch(100, 144, { h: 92, n: 5 }),
  };
};

const FOODS = [
  { k: 'carrot', n: 'Carrot', a: ['Root'], why: 'A carrot is a root. It stores food for the plant under the ground.' },
  { k: 'radish', n: 'Radish', a: ['Root'], why: 'The round part of a radish grows down in the soil. It is a root.' },
  { k: 'asparagus', n: 'Asparagus', a: ['Stem'], why: 'Asparagus is a stem. It stands tall and holds the plant up.' },
  { k: 'lettuce', n: 'Lettuce', a: ['Leaf'], why: 'Lettuce is made of leaves. Leaves catch light.' },
  { k: 'kale', n: 'Kale', a: ['Leaf'], why: 'We eat the leaves of kale.' },
  { k: 'broccoli', n: 'Broccoli', a: ['Flower'], why: 'The tiny green balls are flower buds. Left alone, they would open into flowers.' },
  { k: 'cauliflower', n: 'Cauliflower', a: ['Flower'], why: 'Cauliflower is a head of packed flower buds, like its relative broccoli.' },
  { k: 'peas', n: 'Peas', a: ['Seed'], why: 'Peas are seeds. Each one has food packed inside for a new plant.' },
  { k: 'corn', n: 'Corn', a: ['Seed'], why: 'Each piece of corn on the cob is a seed.' },
  { k: 'tomato', n: 'Tomato', a: ['Fruit'], tricky: true, must: true, why: 'A tomato is a fruit. A fruit is the part that holds the seeds.' },
  { k: 'potato', n: 'Potato', a: ['Stem'], tricky: true, must: true, why: 'Tricky! A potato grows under the ground, but it is a swollen stem.' },
  { k: 'microgreens', n: 'Microgreens', a: ['Stem', 'Leaf'], must: true, why: 'We cut microgreens above the soil. We eat the stem and the leaves and leave the roots behind.' },
];

export default function start({ area, hud, say, finish, D, K }) {
  const { h } = K, draw = art(D);
  const rest = K.shuffle(FOODS.filter((f) => !f.must)).slice(0, 10 - FOODS.filter((f) => f.must).length);
  const list = K.shuffle([...FOODS.filter((f) => f.must), ...rest]);
  let i = 0, score = 0;
  const next = () => {
    if (i === list.length) return finish({ score, max: list.length, lines: [score === list.length ? 'Every food went to the right plant part.' : 'Every food on the plate comes from a part of a plant.'] });
    const f = list[i];
    hud(`Food ${i + 1} of ${list.length}`, `${score} right`);
    say(f.k === 'microgreens' ? 'Which part do we eat? Two answers are right.' : 'Which part of the plant is this?');
    const go = h('p', { class: 'pp-next' });
    const bins = h('div', { class: 'pp-bins' }, BINS.map((b) => h('button', { type: 'button', class: 'chip', 'data-b': b, onclick: () => pick(b) }, b)));
    const pick = (b) => {
      const right = f.a.includes(b); if (right) score++;
      bins.querySelectorAll('button').forEach((x) => { x.disabled = true; if (f.a.includes(x.dataset.b)) x.classList.add('ok'); else if (x.dataset.b === b) x.classList.add('no'); });
      hud(`Food ${i + 1} of ${list.length}`, `${score} right`);
      say(`${right ? 'Yes. ' : `It goes with ${f.a.join(' and ').toLowerCase()}. `}${f.why}`, right ? 'good' : 'bad');
      const btn = h('button', { type: 'button', class: 'btn', onclick: () => { i++; next(); } }, i + 1 === list.length ? 'See your score' : 'Next food');
      go.append(btn); btn.focus();
    };
    area.replaceChildren(h('div', { class: 'pp-wrap' },
      h('div', { class: 'pp-food', html: K.svg(draw[f.k](), 200, 150, `role="img" aria-label="${f.n}"`) + `<b>${f.n}</b>${f.tricky ? '<small>Tricky one</small>' : ''}` }),
      bins, go));
  };
  next();
}
