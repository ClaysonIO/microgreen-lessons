// Rescue the Droopy Sprouts (lesson pk-07). Five cups dry out in turn. Tap a droopy cup to give it a drink.
export const css = `
.th-row{display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem;max-width:56rem;margin-inline:auto}
.th-cup{flex:0 1 min(9.5rem,30%);min-width:0;padding:.3rem;border:3px solid transparent;border-radius:1.25rem;background:rgb(255 255 255/.55);cursor:pointer;color:inherit;font:inherit;transition:background .15s}
.th-cup:hover{background:#fff}.th-cup[data-s=droop]{border-color:var(--pink);background:#fff}.th-cup[data-s=puddle]{border-color:#2f8fce}
.th-cup svg{display:block;width:100%;pointer-events:none}`;

const GOAL = 10, LIMIT = 80;

export default function start({ area, hud, say, finish, later, every, D, K }) {
  const { h } = K; const t0 = performance.now(); let saved = 0, puddles = 0, lastDroop = -9, done = false;
  const cups = Array.from({ length: 5 }, (_, i) => ({ i, s: 'ok', rest: 0, btn: null }));
  const NAME = { ok: 'standing tall', droop: 'droopy', drink: 'having a drink', puddle: 'too wet' };
  const draw = (c) => {
    const wilt = c.s === 'droop';
    c.btn.innerHTML = K.svg(D.cup(20, 78, { w: 120, h: 122, fillH: 58, n: 4, water: c.s === 'puddle' ? 16 : 0, plants: { h: 56, wilt, lean: wilt ? (c.i % 2 ? -4 : 4) : 0, jitter: 0.3 } }) + (c.s === 'drink' || c.s === 'puddle' ? D.drop(80, 26, 0.9) : ''), 160, 206);
    c.btn.dataset.s = c.s; c.btn.setAttribute('aria-label', `Cup ${c.i + 1}, ${NAME[c.s]}`);
  };
  const set = (c, s) => { c.s = s; draw(c); };
  const now = () => (performance.now() - t0) / 1000;
  const end = () => {
    if (done) return; done = true;
    finish({ score: saved, max: GOAL, lines: [`You gave a drink to ${saved} droopy ${saved === 1 ? 'cup' : 'cups'}.`, puddles ? `${puddles} ${puddles === 1 ? 'cup' : 'cups'} got water it did not need. Too much water is not good for roots.` : 'No cup got too much water.'] });
  };
  const tap = (c) => {
    if (done) return;
    if (c.s === 'droop') {
      saved++; set(c, 'drink'); c.rest = now() + 5; say('A drink. The sprouts stand up again.', 'good');
      later(() => { if (c.s === 'drink') set(c, 'ok'); }, 1200);
      if (saved >= GOAL) later(end, 1300);
    } else if (c.s === 'ok') {
      puddles++; set(c, 'puddle'); c.rest = now() + 7; say('Too much. Roots do not like a puddle.', 'bad');
      later(() => { if (c.s === 'puddle') set(c, 'ok'); }, 3000);
    }
    hud(`${saved} of ${GOAL} rescued`, '');
  };
  cups.forEach((c) => { c.btn = h('button', { type: 'button', class: 'th-cup', onclick: () => tap(c) }); draw(c); });
  area.replaceChildren(h('div', { class: 'th-row' }, cups.map((c) => c.btn)));
  hud(`0 of ${GOAL} rescued`, ''); say('Find a droopy cup. Tap it to give it a drink.');
  every(() => {
    const t = now(); if (t > LIMIT) return end();
    const late = t > 25, droopy = cups.filter((c) => c.s === 'droop').length;
    if (droopy >= (late ? 3 : 2) || t - lastDroop < (late ? 1.6 : 2.6)) return;
    const free = cups.filter((c) => c.s === 'ok' && t > c.rest); if (!free.length) return;
    set(free[Math.floor(Math.random() * free.length)], 'droop'); lastDroop = t;
  }, 250);
}
