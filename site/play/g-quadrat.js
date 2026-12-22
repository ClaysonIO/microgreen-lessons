// Count Less, Know More (lesson 68-05). One patch, three ways to sample it, then the full count.
export const css = `
.qd-wrap{display:grid;gap:.8rem;justify-items:center}
.qd-tray{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));width:min(100%,46rem);background:#26312f;padding:.45rem;border-radius:.9rem;gap:2px}
.qd-cell{position:relative;aspect-ratio:1;padding:0;border:0;background:#b98a5b;cursor:pointer;min-width:0}
.qd-cell svg{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}
.qd-cell:disabled{cursor:default}.qd-tray.pick .qd-cell:not(.on):hover{outline:3px solid #fff;outline-offset:-3px}
.qd-cell.on{outline:3px solid var(--pink);outline-offset:-3px;z-index:1}
.qd-cell.on::after{content:attr(data-n);position:absolute;inset:0;display:grid;place-items:center;background:rgb(255 255 255/.86);font:700 clamp(.95rem,2.4vw,1.3rem)/1 Gabarito,sans-serif;color:var(--ink)}
.qd-info{width:min(100%,46rem);display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:center;justify-content:space-between;min-height:3.2rem}
.qd-info p{margin:0}.qd-info b{font:700 1.2rem Gabarito,sans-serif}
.qd-res{width:min(100%,40rem);display:grid;gap:.7rem}
.qd-row{display:grid;grid-template-columns:minmax(0,11rem) minmax(0,1fr);gap:.2rem .8rem;align-items:center}
.qd-row span{line-height:1.3}.qd-row small{display:block;color:var(--soft)}
.qd-line{position:relative;height:2rem;background:linear-gradient(#c9d4cd,#c9d4cd) no-repeat 0 50%/100% 3px}
.qd-line i{position:absolute;top:50%;width:1.1rem;height:1.1rem;margin:-.55rem 0 0 -.55rem;border-radius:50%;background:var(--pink);border:2px solid #fff}
.qd-line i.hit{background:var(--leaf)}
.qd-line u{position:absolute;top:0;bottom:0;width:3px;margin-left:-1.5px;background:var(--ink)}
.qd-line em{position:absolute;top:15%;bottom:15%;background:rgb(31 107 51/.16);border-radius:.3rem}
.qd-true{font-weight:600;text-align:center;margin:0}
@media (max-width:40rem){.qd-tray{grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(10,auto);grid-auto-flow:column;width:min(100%,19rem)}.qd-row{grid-template-columns:minmax(0,1fr)}}`;

const COLS = 10, ROWS = 5, N = COLS * ROWS;

/** A clumpy patch that is thicker toward one end. Returns per-square dot lists. */
function patch(r) {
  for (;;) {
    const flip = r() < 0.5, cells = [];
    for (let i = 0; i < N; i++) {
      const c = i % COLS, t = (flip ? COLS - 1 - c : c) / (COLS - 1), mean = 9 * (0.5 + 1.2 * t) * (0.6 + 0.9 * r());
      // Poisson draw
      let k = 0, p = Math.exp(-mean), s = p; const u = r(); while (u > s && k < 40) { k++; p *= mean / k; s += p; }
      cells.push(Array.from({ length: k }, () => [7 + r() * 46, 7 + r() * 46]));
    }
    const total = cells.reduce((a, c) => a + c.length, 0);
    if (total >= 350 && total <= 600) return { cells, total, flip };
  }
}

export default function start({ area, hud, say, finish, later, D, K }) {
  const { h } = K, r = K.rng(), P = patch(r), est = [], used = [];
  const dense = (i) => { const c = i % COLS; return (P.flip ? COLS - 1 - c : c) / (COLS - 1); };
  const tray = h('div', { class: 'qd-tray', role: 'group', 'aria-label': 'Tray seen from above, 50 squares' });
  const cells = P.cells.map((dots, i) => h('button', {
    type: 'button', class: 'qd-cell', 'data-n': dots.length, 'aria-label': `Square in row ${Math.floor(i / COLS) + 1}, column ${(i % COLS) + 1}`, onclick: () => tap(i),
    html: K.svg(dots.map(([x, y], k) => D.circle(x, y, 3.6, k % 3 ? D.C.leaf : D.C.leafLight)).join(''), 60, 60),
  }));
  tray.append(...cells);
  const text = h('p'), acts = h('div', { class: 'g-row' }), info = h('div', { class: 'qd-info' }, text, acts);
  area.replaceChildren(h('div', { class: 'qd-wrap' }, tray, info));
  let picked = [], round = 0;
  const estimate = () => Math.round((picked.reduce((a, i) => a + P.cells[i].length, 0) / picked.length) * N);
  const mark = (i) => { picked.push(i); cells[i].classList.add('on'); cells[i].setAttribute('aria-label', `${cells[i].getAttribute('aria-label')}: ${P.cells[i].length} seedlings`); };
  const reset = () => { picked = []; cells.forEach((c) => { c.classList.remove('on'); c.disabled = true; }); tray.classList.remove('pick'); };
  const lock = (i) => cells.forEach((c) => { c.disabled = i; });
  const show = () => { text.replaceChildren(...(picked.length ? [`${picked.length} ${picked.length === 1 ? 'square' : 'squares'} counted. Estimate: `, h('b', {}, `${estimate()}`)] : ['No squares counted yet.'])); };
  const btn = (label, fn, cls = 'btn') => { const b = h('button', { type: 'button', class: cls, onclick: fn }, label); acts.append(b); return b; };
  const done = () => { est.push(estimate()); used.push([...picked]); acts.replaceChildren(); btn(round === 2 ? 'Count the whole tray' : 'Next round', () => { round++; rounds[round](); }).focus(); };

  function tap(i) {
    if (round !== 0 || picked.length >= 5 || picked.includes(i)) return;
    mark(i); cells[i].disabled = true; show();
    if (picked.length === 5) { lock(true); tray.classList.remove('pick'); say(`Mean of your 5 squares, times 50 squares, gives ${estimate()}.`); done(); }
  }
  const randomSquare = () => { let i; do i = Math.floor(r() * N); while (picked.includes(i)); return i; };
  const rounds = [
    () => { reset(); lock(false); tray.classList.add('pick'); hud('Round 1 of 3', 'You choose'); say('Tap any 5 squares. The game counts the seedlings in each one.'); acts.replaceChildren(); show(); },
    () => {
      reset(); hud('Round 2 of 3', '5 random squares'); say('Same tray. This time chance picks the squares.'); acts.replaceChildren(); show();
      const b = btn('Drop 5 random squares', () => {
        b.disabled = true; const gap = K.reduced() ? 0 : 260;
        for (let k = 0; k < 5; k++) later(() => { mark(randomSquare()); show(); if (picked.length === 5) { say(`Five random squares give ${estimate()}.`); done(); } }, gap * (k + 1));
      });
    },
    () => {
      reset(); hud('Round 3 of 3', 'Up to 20 random squares'); say('Drop one random square at a time. Lock in when the estimate stops jumping about.'); acts.replaceChildren(); show();
      const drop = btn('Drop a random square', () => {
        mark(randomSquare()); show(); keep.disabled = picked.length < 2;
        say(`Square ${picked.length} had ${P.cells[picked[picked.length - 1]].length}. Running estimate: ${estimate()}.`);
        if (picked.length === 20) { drop.disabled = true; say(`That is all 20. Running estimate: ${estimate()}. Lock it in.`); keep.focus(); }
      });
      const keep = btn('Lock in', () => { say(`Locked in at ${estimate()} from ${picked.length} squares.`); done(); }, 'btn alt'); keep.disabled = true;
    },
    reveal,
  ];

  function reveal() {
    reset(); cells.forEach((c) => c.classList.add('on')); hud('The full count', '');
    const T = P.total, err = est.map((e) => Math.round((Math.abs(e - T) / T) * 100)), hits = err.filter((e) => e <= 15).length;
    const lo = Math.min(T * 0.6, ...est) - 10, hi = Math.max(T * 1.4, ...est) + 10, pos = (v) => `${((v - lo) / (hi - lo)) * 100}%`;
    const names = ['Your 5 squares', '5 random squares', `${used[2].length} random squares`];
    const t0 = used[0].reduce((a, i) => a + dense(i), 0) / 5, bias = t0 > 0.65 ? 'thick' : t0 < 0.35 ? 'thin' : '';
    say(bias ? `Most of your own squares came from the ${bias} end of the tray. That is bias, and counting more squares from the same end would not fix it.` : 'Your own squares were spread along the tray, so they did not lean toward one end.', bias ? 'bad' : '');
    const row = (name, e, i) => h('div', { class: 'qd-row' }, h('span', {}, h('b', {}, name), h('small', {}, `Estimate ${e}, off by ${err[i]}%`)),
      h('div', { class: 'qd-line' }, h('em', { style: `left:${pos(T * 0.85)};width:calc(${pos(T * 1.15)} - ${pos(T * 0.85)})` }), h('u', { style: `left:${pos(T)}` }), h('i', { class: err[i] <= 15 ? 'hit' : '', style: `left:${pos(e)}` })));
    text.replaceChildren(); acts.replaceChildren();
    info.before(h('div', { class: 'qd-res' }, h('p', { class: 'qd-true' }, `Every seedling counted: ${T}. The dark line is the true count. The green band is within 15%.`), ...est.map((e, i) => row(names[i], e, i))));
    btn('See your score', () => finish({ score: hits, max: 3, lines: [`${hits} of your 3 estimates landed within 15% of the true count of ${T}.`, 'A random sample can still miss by chance. More random squares make a big miss less likely.'] })).focus();
  }
  rounds[0]();
}
