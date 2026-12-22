// Beat the Shelf (lesson hs-03). Lay out 12 trays on a shelf with a hidden gradient and see how far each design misses.
export const css = `
.sh-shelf{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:.3rem;max-width:52rem;margin-inline:auto}
.sh-shelf.blocks>:nth-child(3n+1){margin-left:.5rem}.sh-shelf.blocks>:nth-child(12n+1){margin-left:0}
.sh-cell{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.1rem;min-height:4.2rem;padding:.2rem 0;border-radius:.8rem;border:2px solid var(--ink);background:#fff;color:var(--ink);font:700 1.35rem/1 Gabarito,sans-serif;position:relative;overflow:hidden}
button.sh-cell{cursor:pointer}button.sh-cell:hover{background:var(--blush)}
.sh-cell small{font:500 .78rem/1.1 Figtree,sans-serif;position:relative}.sh-cell b{position:relative}
.sh-cell[data-r=L] b{color:#8a6a00}.sh-cell[data-r=M] b{color:#1c6aa3}.sh-cell[data-r=H] b{color:#6b3fa0}
.sh-cell i{position:absolute;inset:0;background:#ffc22e}
.sh-ends{display:flex;justify-content:space-between;max-width:52rem;margin:.3rem auto 0;font-size:.92rem;color:var(--soft)}
.sh-acts{margin:.9rem 0 0}.sh-count{font-weight:600;align-self:center}
.sh-res{max-width:52rem;margin:.9rem auto 0;display:grid;gap:.6rem}
.sh-res p{margin:0}.sh-strips{display:grid;gap:.4rem;max-width:32rem;width:100%;margin-inline:auto}.sh-strips svg{background:#fff;border-radius:.9rem}
.sh-key{font-size:.9rem;color:var(--soft);max-width:52rem;margin:.8rem auto 0}
@media (max-width:40rem){.sh-shelf{grid-template-columns:repeat(6,minmax(0,1fr));gap:.3rem}.sh-shelf.blocks>:nth-child(3n+1){margin-left:0}.sh-shelf.blocks>:nth-child(6n+4){margin-left:.4rem}.sh-cell{min-height:3.6rem;font-size:1.2rem}}`;

const RATES = ['L', 'M', 'H'], NAME = { L: 'low, 1.5 g', M: 'medium, 3.0 g', H: 'high, 4.5 g' };
const BASE = { L: 20, M: 30, H: 34 }, TRUE = BASE.H - BASE.L;   // simulated shoot mass, g per container
const SLOPE = 12, SD = 1.5, MARGIN = 2;                            // gradient end to end, tray-to-tray scatter, scoring margin (g)
const ROUNDS = [
  { key: 'tidy', name: 'Your layout', tip: 'Tap a tray to change its rate. Use each rate four times, then grow.' },
  { key: 'random', name: 'Randomize', tip: 'Deal the twelve trays at random. Deal again if you like, then grow.' },
  { key: 'block', name: 'Randomize in blocks', tip: 'Four blocks of three neighbours. Each block gets every rate once, in random order.' },
];

export default function start({ area, hud, say, finish, D, K }) {
  const { h } = K, rnd = K.rng();
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.2832 * rnd());
  const deal = (blocks) => (blocks ? [0, 1, 2, 3].flatMap(() => K.shuffle(RATES, rnd)) : K.shuffle([...'LLLLMMMMHHHH'], rnd));
  const grad = (i, dir) => SLOPE * (dir > 0 ? i : 11 - i) / 11 - SLOPE / 2;
  const grow = (lay, dir) => lay.map((r, i) => BASE[r] + grad(i, dir) + gauss() * SD);
  const mean = (lay, y, r) => { const v = y.filter((_, i) => lay[i] === r); return v.reduce((a, b) => a + b, 0) / v.length; };
  const est = (lay, y) => mean(lay, y, 'H') - mean(lay, y, 'L');
  const strips = [];  // one per finished round: { name, vals, mine }
  let round = 0, score = 0;

  const strip = (s) => {
    const W = 480, X = (v) => 24 + (v / 28) * 432, y0 = 70;
    let o = D.text(14, 24, s.name, { size: 18, weight: 700, anchor: 'start' }) + D.line(X(0), y0, X(28), y0, D.C.ink, 2);
    for (let v = 0; v <= 28; v += 7) o += D.line(X(v), y0, X(v), y0 + 5, D.C.ink, 2) + D.text(X(v), y0 + 23, `${v} g`, { size: 16 });
    o += D.rect(X(TRUE - MARGIN), 32, X(TRUE + MARGIN) - X(TRUE - MARGIN), y0 - 32, D.C.leafLight, { op: 0.4 }) + D.line(X(TRUE), 30, X(TRUE), y0, D.C.leafDark, 3);
    s.vals.forEach((v, i) => { o += D.circle(X(K.clamp(v, 0, 28)), 37 + ((i * 7) % 29), 2.6, D.C.ink, { op: 0.35 }); });
    o += D.path(`M${X(K.clamp(s.mine, 0, 28))} ${y0 - 2} l-8 -14 l16 0Z`, D.C.pink);
    return K.svg(o, W, 100, `role="img" aria-label="${s.name}: 200 simulated estimates from ${Math.min(...s.vals).toFixed(0)} to ${Math.max(...s.vals).toFixed(0)} grams. True difference ${TRUE} grams. Your estimate ${s.mine.toFixed(1)} grams."`);
  };

  const next = () => {
    if (round === ROUNDS.length) return finish({ score, max: 3, lines: ['One random draw can still miss. The strip plots are the real lesson: a tidy layout is off target, randomizing is on target but wide, and blocking is on target and tight.', 'All yields were simulated.'] });
    const R = ROUNDS[round], dir = rnd() < 0.5 ? 1 : -1; let lay = R.key === 'tidy' ? [...'LLLLMMMMHHHH'] : deal(R.key === 'block'), grown = false;
    hud(`Round ${round + 1} of 3: ${R.name}`, `${score} on target`); say(R.tip);
    const shelf = h('div', { class: `sh-shelf${R.key === 'block' ? ' blocks' : ''}` }), count = h('span', { class: 'sh-count' }), res = h('div', { class: 'sh-res' });
    const go = h('button', { type: 'button', class: 'btn' }, 'Grow'), again = R.key === 'tidy' ? null : h('button', { type: 'button', class: 'chip', onclick: () => { lay = deal(R.key === 'block'); draw(); } }, 'Deal again');
    const ends = h('p', { class: 'sh-ends' }, h('span', {}, 'Position 1'), h('span', {}, 'Position 12'));
    const draw = (y) => {
      shelf.replaceChildren(...lay.map((r, i) => {
        const kids = [y ? h('i', { style: `opacity:${(0.1 + 0.5 * (grad(i, dir) + SLOPE / 2) / SLOPE).toFixed(2)}` }) : null, h('b', {}, r), h('small', {}, y ? `${y[i].toFixed(0)} g` : `${i + 1}`)];
        return R.key === 'tidy' && !y
          ? h('button', { type: 'button', class: 'sh-cell', 'data-r': r, 'data-i': i, 'aria-label': `Position ${i + 1}: ${NAME[r]}. Tap to change.`, onclick: () => { lay[i] = RATES[(RATES.indexOf(r) + 1) % 3]; draw(); shelf.querySelector(`[data-i="${i}"]`).focus(); } }, kids)
          : h('div', { class: 'sh-cell', 'data-r': r, role: 'img', 'aria-label': `Position ${i + 1}: ${NAME[r]}${y ? `, ${y[i].toFixed(0)} grams` : ''}` }, kids);
      }));
      const n = RATES.map((r) => lay.filter((x) => x === r).length), ok = n.every((x) => x === 4);
      count.textContent = R.key === 'tidy' && !y ? `L ${n[0]}  M ${n[1]}  H ${n[2]}  (need 4 of each)` : '';
      if (!grown) go.disabled = !ok;
    };
    go.onclick = () => {
      if (grown) { round++; return next(); }
      grown = true; if (again) again.hidden = true;
      const y = grow(lay, dir), e = est(lay, y), miss = Math.abs(e - TRUE), hit = miss <= MARGIN; if (hit) score++;
      const fixed = lay.slice(), vals = Array.from({ length: 200 }, () => { const l = R.key === 'tidy' ? fixed : deal(R.key === 'block'); return est(l, grow(l, dir)); });
      strips.push({ name: R.name, vals, mine: e });
      draw(y); ends.replaceChildren(h('span', {}, dir < 0 ? 'Window end: brighter' : 'Dim end'), h('span', {}, dir > 0 ? 'Window end: brighter' : 'Dim end'));
      const avg = vals.reduce((a, b) => a + b, 0) / 200, off = Math.abs(avg - TRUE) > 1.5;
      say(`${hit ? 'On target.' : 'Off target.'} Your trays say high beats low by ${e.toFixed(1)} g. The true difference is ${TRUE} g.${off ? ' The window end grew more, and this layout mixed that up with seeding rate.' : ''}`, hit ? 'good' : 'bad');
      res.replaceChildren(
        h('p', {}, h('b', {}, 'The same design, 200 times. '), 'Each dot is one simulated estimate of high minus low. The green line is the truth, the band is within 2 g, and the pink mark is your run.'),
        h('div', { class: 'sh-strips', html: strips.map(strip).join('') }));
      go.textContent = round + 1 === ROUNDS.length ? 'See your score' : 'Next round'; go.focus();
    };
    area.replaceChildren(h('div', {}, shelf, ends, h('p', { class: 'g-row sh-acts' }, count, again, go), res,
      h('p', { class: 'sh-key' }, 'L = low (1.5 g of seed), M = medium (3.0 g), H = high (4.5 g) per container. Yellow shows the hidden shelf effect after the trays grow.')));
    draw();
  };
  next();
}
