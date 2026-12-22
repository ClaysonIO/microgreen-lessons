// How Many Came Up? (lesson pk-11). Tap each pea sprout once to count it, then pick the number.
export const css = `
.ct-plant{font:600 1.2rem/1.3 Figtree,sans-serif;text-align:center;margin:0 0 .5rem;display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap}
.ct-plant svg{width:auto;height:2rem;flex:none}
.ct-wrap{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.6rem;align-items:center;max-width:40rem;margin-inline:auto}
.ct-row{display:flex;justify-content:center;gap:.3rem;background:#b98a5b;border-radius:1rem;padding:.4rem .4rem .5rem;border-bottom:.5rem solid #8a5a33}
.ct-cell{flex:1 1 0;min-width:0;max-width:6.5rem;aspect-ratio:3/5;display:block;padding:0;border:3px solid transparent;border-radius:.8rem;background:#f6ebd9;color:inherit;position:relative}
button.ct-cell{cursor:pointer}button.ct-cell:hover{border-color:var(--ink)}
.ct-cell svg{width:100%;height:100%;display:block;pointer-events:none}
.ct-cell[aria-pressed=true]{background:#dff0d5;border-color:var(--leaf)}
.ct-cell i{position:absolute;left:50%;top:.2rem;transform:translateX(-50%);width:2rem;height:2rem;border-radius:50%;background:var(--leaf);color:#fff;font:700 1.2rem/2rem Gabarito,sans-serif;font-style:normal;text-align:center}
.ct-num{font:700 4rem/1 Gabarito,sans-serif;min-width:1.2em;text-align:center}
.ct-ask{font:600 1.2rem Figtree,sans-serif;text-align:center;margin:1rem 0 .5rem}
.ct-nums .chip{min-width:3.4rem;min-height:3.4rem;font-size:1.5rem;padding:.2rem}
.ct-nums .chip.ok{background:var(--leaf);border-color:var(--leaf);color:#fff;opacity:1}
.ct-next{display:flex;justify-content:center;margin:.9rem 0 0;min-height:3rem}
@media (max-width:30rem){.ct-num{font-size:3rem}.ct-nums .chip{min-width:2.9rem;min-height:3rem}}`;

// [peas planted, sprouts that came up]
const ROUNDS = [[3, 3], [5, 4], [2, 2], [4, 2], [5, 5]];
const WORD = ['No', 'One', 'Two', 'Three', 'Four', 'Five'];

export default function start({ area, hud, say, finish, D, K }) {
  const { h } = K; let round = 0, score = 0;
  const next = () => {
    if (round === ROUNDS.length) return finish({ score, max: ROUNDS.length, lines: ['One seed makes one plant. Sometimes a seed does not come up.'] });
    const [n, k] = ROUNDS[round]; let count = 0, tries = 0;
    const up = K.shuffle(Array.from({ length: n }, (_, i) => i < k));
    hud(`Tray ${round + 1} of ${ROUNDS.length}`, ''); say('Tap each sprout one time.');
    const num = h('div', { class: 'ct-num', 'aria-live': 'polite', 'aria-label': 'Counted so far' }, '0');
    const cells = up.map((isUp, i) => {
      const ht = 70 + ((i * 7 + round * 3) % 4) * 9;
      const art = D.rect(0, 150, 90, 20, D.C.coir) + (isUp ? D.sprout(45, 152, { species: 'pea', h: ht, lean: (i % 2 ? 5 : -5) }) : D.ellipse(45, 151, 12, 4, D.C.coirDark));
      if (!isUp) return h('div', { class: 'ct-cell', html: K.svg(art, 90, 170) });
      const b = h('button', { type: 'button', class: 'ct-cell', 'aria-pressed': 'false', 'aria-label': 'A pea sprout. Tap to count it.', html: K.svg(art, 90, 170) });
      b.onclick = () => { if (b.getAttribute('aria-pressed') === 'true') return; count++; b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', `Sprout number ${count}, counted`); b.append(h('i', {}, String(count))); num.textContent = String(count); say(count === k ? 'Now pick the number.' : 'Keep going. Tap each sprout one time.'); };
      return b;
    });
    const go = h('p', { class: 'ct-next' });
    const nums = Array.from({ length: 6 }, (_, v) => h('button', { type: 'button', class: 'chip', onclick: (e) => {
      tries++;
      if (v !== k) { say('Not yet. Touch each sprout and count again.', 'bad'); count = 0; num.textContent = '0'; cells.forEach((c) => { if (c.tagName === 'BUTTON') { c.setAttribute('aria-pressed', 'false'); c.setAttribute('aria-label', 'A pea sprout. Tap to count it.'); c.querySelector('i')?.remove(); } }); return; }
      if (tries === 1) score++;
      nums.forEach((x) => { x.disabled = true; }); e.currentTarget.classList.add('ok'); cells.forEach((c) => { c.disabled = true; }); num.textContent = String(k);
      const miss = n - k;
      say(`${k} ${k === 1 ? 'sprout' : 'sprouts'}. We planted ${n}. ${miss ? `${WORD[miss]} ${miss === 1 ? 'pea' : 'peas'} did not come up. That is what we found.` : 'Every pea came up.'}`, 'good');
      const nb = h('button', { type: 'button', class: 'btn', onclick: () => { round++; next(); } }, round + 1 === ROUNDS.length ? 'Finish' : 'Next tray'); go.replaceChildren(nb); nb.focus();
    } }, String(v)));
    const seeds = K.svg(Array.from({ length: n }, (_, i) => D.seed(22 + i * 44, 22, 'pea', 0.9)).join(''), n * 44, 44);
    area.replaceChildren(h('div', {},
      h('p', { class: 'ct-plant' }, `We planted ${n} ${n === 1 ? 'pea' : 'peas'}.`, h('span', { html: seeds })),
      h('div', { class: 'ct-wrap' }, h('div', { class: 'ct-row' }, cells), num),
      h('p', { class: 'ct-ask' }, 'How many came up?'), h('div', { class: 'g-row ct-nums' }, nums), go));
  };
  next();
}
