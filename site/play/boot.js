// Starts the game or story named on the page. Each game is a module in this folder:
//   export const css = '...';                 // optional styles, scoped by your own class names
//   export default function start(ctx) { ... return () => cleanup; }
// ctx = { area, D, hud(left, right), say(text, tone), finish({ score, max, lines }), later(fn, ms), every(fn, ms), frame(fn) }
import * as D from './draw.js';
import * as K from './kit.js';
import { runStory } from './story.js';

const { h } = K;
const box = document.querySelector('[data-game]');
if (box) game(box);
const tale = document.querySelector('[data-story]');
if (tale) import(`./s-${tale.dataset.story}.js`).then((m) => runStory(tale, m.default(D), K));

async function game(box) {
  const id = box.dataset.game, intro = box.querySelector('.g-intro'), startBtn = intro.querySelector('button');
  let mod; try { mod = await import(`./g-${id}.js`); } catch (e) { intro.append(h('p', { class: 'g-err' }, 'This game could not load. Reload the page to try again.')); console.error(e); return; }
  if (mod.css) document.head.append(h('style', {}, mod.css));
  const left = h('b'), right = h('span'), bar = h('div', { class: 'g-bar' }, left, right);
  const msg = h('p', { class: 'g-msg', role: 'status', 'aria-live': 'polite' });
  const area = h('div', { class: 'g-area' }), end = h('div', { class: 'g-end', tabindex: '-1' });
  const stage = h('div', { class: 'g-stage', hidden: true }, bar, msg, area);
  box.append(stage, end); end.hidden = true;
  let stop = null, timers = [], raf = 0, live = false;
  const clear = () => { live = false; timers.forEach((t) => { clearTimeout(t); clearInterval(t); }); timers = []; cancelAnimationFrame(raf); if (typeof stop === 'function') stop(); stop = null; };
  const ctx = {
    area, D, K,
    hud(l, r = '') { left.textContent = l; right.textContent = r; },
    say(text, tone = '') { msg.textContent = text; msg.dataset.tone = tone; },
    /** Timers that are cancelled when the game ends or restarts. */
    later(fn, ms) { const t = setTimeout(() => live && fn(), ms); timers.push(t); return t; },
    every(fn, ms) { const t = setInterval(() => live && fn(), ms); timers.push(t); return t; },
    /** Calls fn(secondsSinceLastFrame) every animation frame until the game ends. */
    frame(fn) { let last = performance.now(); const tick = (now) => { if (!live) return; const dt = Math.min(0.1, (now - last) / 1000); last = now; fn(dt); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); },
    finish({ score, max, lines = [] }) {
      clear();
      const stars = max ? (score >= max * 0.85 ? 3 : score >= max * 0.5 ? 2 : 1) : 3;
      const art = [0, 1, 2].map((i) => (i < stars ? D.sprout(40 + i * 70, 96, { h: 62, leaf: 34 }) : D.seed(40 + i * 70, 84, 'radish', 1.2))).join('');
      end.replaceChildren(
        h('div', { class: 'g-stars', html: K.svg(art, 220, 104, `role="img" aria-label="${stars} of 3 sprouts"`) }),
        h('h2', {}, max ? `${score} of ${max}` : 'Done'),
        ...lines.map((l) => h('p', {}, l)),
        h('p', { class: 'g-learn' }, h('b', {}, 'What the game shows. '), box.dataset.principle),
        h('p', { class: 'g-acts' }, h('button', { class: 'btn', type: 'button', onclick: run }, 'Play again'), h('a', { class: 'btn alt', href: box.dataset.lesson }, 'Open the lesson')),
      );
      stage.hidden = true; end.hidden = false; end.focus();
    },
  };
  function run() { clear(); live = true; intro.hidden = true; end.hidden = true; stage.hidden = false; area.replaceChildren(); ctx.say(''); ctx.hud('', ''); stop = mod.default(ctx); }
  startBtn.disabled = false; startBtn.addEventListener('click', run);
  if (new URLSearchParams(location.search).has('go')) run();
}
