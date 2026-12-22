// Fix the Test (lesson 35-01). Two bags, several settings. The player changes bag B until only the tested setting differs.
export const css = `
.ft-q{font:700 1.35rem/1.2 Gabarito,sans-serif;margin:0 0 .9rem;text-wrap:balance}
.ft-grid{display:grid;grid-template-columns:auto 1fr 1fr;gap:.45rem .6rem;align-items:center;max-width:38rem;margin-inline:auto}
.ft-grid>b{font:700 1.15rem Gabarito,sans-serif;text-align:center;padding-bottom:.2rem}
.ft-grid>span{font-weight:600;text-align:right;padding-right:.2rem}
.ft-cell{display:flex;align-items:center;justify-content:center;gap:.35rem;min-height:3rem;padding:.3rem .6rem;border-radius:.9rem;background:#fff;font:500 1rem/1.2 Figtree,sans-serif;color:inherit;border:2px solid transparent;text-align:center;width:100%}
button.ft-cell{cursor:pointer;border-color:var(--ink)}button.ft-cell:hover{background:var(--blush)}
button.ft-cell::after{content:"";flex:none;width:.9rem;height:.9rem;background:currentColor;clip-path:polygon(0 30%,60% 30%,60% 0,100% 50%,60% 100%,60% 70%,0 70%);opacity:.55}
.ft-cell.diff{background:#fff3cf}.ft-cell.same{color:var(--soft)}
.ft-go{display:flex;justify-content:center;margin-top:1.1rem}
.ft-done .ft-cell.bad{background:#ffd9e3;border-color:var(--pink)}.ft-done .ft-cell.ok{background:#dff0d5;border-color:var(--leaf)}
@media (max-width:30rem){.ft-grid{gap:.4rem}.ft-grid>span{font-size:.92rem}.ft-cell{font-size:.92rem;padding:.3rem .35rem}}`;

const ROWS = {
  soak: ['Soak time', ['not soaked', '4 hours', '12 hours']],
  seeds: ['Seeds', ['10 peas', '20 peas', '10 radish seeds']],
  water: ['Water on the towel', ['15 mL', '5 mL', '30 mL']],
  place: ['Where it sits', ['dark cupboard', 'sunny windowsill', 'in the fridge']],
  towel: ['Towel', ['one sheet', 'two sheets']],
};
// what: the setting under test. a: bag A. b: how bag B starts (indexes into the value lists).
const ROUNDS = [
  { q: 'Does soaking peas help them sprout sooner?', what: 'soak', a: { soak: 0, seeds: 0, water: 0, place: 0, towel: 0 }, b: { soak: 2, seeds: 0, water: 0, place: 1, towel: 0 } },
  { q: 'Do peas sprout sooner with more water on the towel?', what: 'water', a: { soak: 0, seeds: 0, water: 0, place: 0, towel: 0 }, b: { soak: 0, seeds: 1, water: 2, place: 0, towel: 1 } },
  { q: 'Does cold slow down sprouting?', what: 'place', want: 2, hint: 'A windowsill is brighter and warmer, not colder. Try the fridge.', a: { soak: 1, seeds: 0, water: 0, place: 0, towel: 0 }, b: { soak: 1, seeds: 0, water: 0, place: 0, towel: 0 } },
  { q: 'Do radish seeds sprout sooner than peas?', what: 'seeds', a: { soak: 0, seeds: 0, water: 0, place: 0, towel: 0 }, b: { soak: 2, seeds: 2, water: 1, place: 0, towel: 0 } },
  { q: 'Does a thicker towel change how soon peas sprout?', what: 'towel', a: { soak: 2, seeds: 0, water: 0, place: 1, towel: 0 }, b: { soak: 0, seeds: 1, water: 0, place: 0, towel: 1 } },
];
const WHY = {
  soak: 'the soak time was different too', seeds: 'the seeds were different too', water: 'the water was different too',
  place: 'the bags sat in different places', towel: 'the towels were different too',
};

export default function start({ area, hud, say, finish, later, K }) {
  const { h } = K; let round = 0, score = 0;
  const next = () => {
    if (round === ROUNDS.length) return finish({ score, max: ROUNDS.length, lines: [score === ROUNDS.length ? 'Every test was fair on the first run.' : 'A test is fair when only one row is different.'] });
    const R = ROUNDS[round], b = { ...R.b }, keys = Object.keys(ROWS); let tries = 0;
    hud(`Test ${round + 1} of ${ROUNDS.length}`, `${score} fair first time`);
    say('Tap a setting on bag B to change it.');
    const grid = h('div', { class: 'ft-grid' }), go = h('button', { class: 'btn', type: 'button' }, 'Run the test');
    const draw = () => {
      grid.replaceChildren(h('i'), h('b', {}, 'Bag A'), h('b', {}, 'Bag B'), ...keys.flatMap((k) => {
        const [name, vals] = ROWS[k], same = R.a[k] === b[k];
        const btn = h('button', { type: 'button', class: `ft-cell ${same ? 'same' : 'diff'}`, 'data-k': k, 'aria-label': `Bag B, ${name}: ${vals[b[k]]}. Tap to change.`, onclick: () => { b[k] = (b[k] + 1) % vals.length; draw(); grid.querySelector(`button[data-k=${k}]`).focus(); } }, vals[b[k]]);
        return [h('span', {}, name), h('div', { class: 'ft-cell' }, vals[R.a[k]]), btn];
      }));
    };
    const check = () => {
      tries++;
      const diff = keys.filter((k) => R.a[k] !== b[k]), extra = diff.filter((k) => k !== R.what), tested = diff.includes(R.what);
      if (tested && !extra.length && R.want != null && b[R.what] !== R.want) return say(R.hint, 'bad');
      if (tested && !extra.length) {
        if (tries === 1) score++;
        grid.parentNode.classList.add('ft-done'); grid.querySelectorAll('button').forEach((x) => { x.disabled = true; x.classList.add(x.dataset.k === R.what ? 'ok' : 'same'); });
        say(`Fair. Only "${ROWS[R.what][0].toLowerCase()}" is different, so any change in sprouting comes from that.`, 'good');
        go.textContent = round + 1 === ROUNDS.length ? 'See your score' : 'Next test'; go.onclick = () => { round++; next(); }; go.focus();
        return;
      }
      grid.querySelectorAll('button').forEach((x) => x.classList.toggle('bad', extra.includes(x.dataset.k) || (!tested && x.dataset.k === R.what)));
      grid.parentNode.classList.add('ft-done'); later(() => grid.parentNode.classList.remove('ft-done'), 1600);
      say(!tested ? `Not yet. The bags have the same ${ROWS[R.what][0].toLowerCase()}, so this test cannot answer the question.`
        : `Not fair yet: ${extra.map((k) => WHY[k]).join(', and ')}. You could not tell which change did it.`, 'bad');
    };
    go.onclick = check; draw();
    area.replaceChildren(h('div', {}, h('p', { class: 'ft-q' }, R.q), grid, h('p', { class: 'ft-go' }, go)));
  };
  next();
}
