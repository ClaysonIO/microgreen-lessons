// Tune the Sprinkler (lesson 68-17). Set a threshold, a pulse and a wait, then watch three simulated days of the loop.
export const css = `
.sp-wrap{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:1rem;align-items:start}
.sp-chart{background:#fff;border-radius:1.1rem;padding:.5rem .5rem .2rem}
.sp-ctl{display:grid;gap:.8rem}
.sp-ctl fieldset{border:0;margin:0;padding:0;min-width:0}.sp-ctl legend{font-weight:600;padding:0;margin-bottom:.3rem}
.sp-ctl .g-row{justify-content:flex-start}.sp-ctl .chip{min-height:2.75rem;padding:.3rem .9rem}
.sp-out{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.4rem;margin-top:.6rem;text-align:center}
.sp-out div{background:#fff;border-radius:.8rem;padding:.4rem .2rem;font-size:.9rem;line-height:1.25}.sp-out b{display:block;font:700 1.3rem Gabarito,sans-serif}
.sp-note{font-size:.9rem;color:var(--soft);margin:.4rem 0 0}
@media (max-width:52rem){.sp-wrap{grid-template-columns:minmax(0,1fr)}}`;

const STEPS = 432, PER_H = 6;            // three days in 10-minute steps
const LO = 40, HI = 70, FLOOD = 85;      // damp band and flood line, percent
const PULSE = { short: 8, medium: 16, long: 30 }, WAIT = { none: 1, short: 4, long: 9 };

/** One run of the loop: sense, decide, act, wait. Water from a pulse reaches the sensor 50 to 80 minutes later. */
export function simulate(thr, pulse, wait) {
  const m = [], pipe = new Array(STEPS + 12).fill(0); let v = 60, next = 0, pulses = 0;
  for (let i = 0; i < STEPS; i++) {
    const hour = (i / PER_H) % 24, day = hour >= 6 && hour < 20;
    v -= (day ? 2.4 : 1.0) / PER_H; v += pipe[i]; v = Math.max(0, Math.min(100, v));
    if (i >= next) { if (v < thr) { pulses++; for (let k = 5; k < 9; k++) pipe[i + k] += PULSE[pulse] / 4; } next = i + WAIT[wait]; }
    m.push(v);
  }
  const pct = (f) => Math.round((100 * m.filter(f).length) / STEPS);
  return { m, pulses, band: pct((x) => x >= LO && x <= HI), flood: pct((x) => x > FLOOD), dry: pct((x) => x < LO), wet: pct((x) => x > HI) };
}
const points = (r) => (r.band >= 90 && !r.flood ? 3 : r.band >= 75 ? 2 : r.band >= 50 ? 1 : 0);
function verdict(r, s) {
  if (r.flood >= 3 || r.wet > r.dry + 10) {
    if (s.wait === 'none') return 'Flooded. With no wait, the loop pumped again before the first water reached the sensor. Add a wait.';
    if (s.pulse === 'long') return 'Too wet. Each long pulse adds more water than the band can hold. Shorten the pulse.';
    if (s.thr > 55) return 'Too wet. The threshold is so high that the pump tops up coir that is already damp. Lower the threshold.';
    return 'Too wet. The pump fires again before all the water has spread. Use a longer wait or a shorter pulse.';
  }
  if (r.dry >= 8) return s.thr <= LO ? 'Too dry. The pump only reacts after the coir has left the band. Raise the threshold.' : 'Too dry. Each pulse is too small to keep up. Use a longer pulse or a shorter wait.';
  if (r.band >= 90) return 'Steady. The line makes a saw-tooth inside the band: sense, decide, act, wait.';
  return r.dry > r.wet ? 'Close. The line dips under the band before the water arrives. Raise the threshold a little.' : 'Close. The peaks poke over the band. Try a smaller pulse or a lower threshold.';
}

export default function start({ area, hud, say, finish, frame, D, K }) {
  const { h } = K, s = { thr: 30, pulse: 'long', wait: 'none' };
  let run = 0, best = null, busy = false;
  const W = 640, H = 356, ax = D.axes(58, 40, 566, 250, { xr: [0, 72], yr: [0, 100], xTicks: [[0, '0'], [24, '1'], [48, '2'], [72, '3']], yTicks: [0, 20, 40, 60, 80, 100], xLabel: 'Days', size: 20, grid: true });
  const night = [0, 1, 2].flatMap((d) => [[d * 24, d * 24 + 6], [d * 24 + 20, d * 24 + 24]]).map(([a, b]) => D.rect(ax.X(a), ax.Y(100), ax.X(b) - ax.X(a), ax.Y(0) - ax.Y(100), '#E7EDF6', { op: 0.7 })).join('');
  const base = ax.svg + night + D.rect(ax.X(0), ax.Y(HI), ax.X(72) - ax.X(0), ax.Y(LO) - ax.Y(HI), D.C.leafLight, { op: 0.35 })
    + D.text(ax.X(71), ax.Y(LO) - 8, 'damp band', { size: 19, weight: 700, anchor: 'end', fill: D.C.leafDark })
    + D.line(ax.X(0), ax.Y(FLOOD), ax.X(72), ax.Y(FLOOD), D.C.water, 2, { dash: '6 6' }) + D.text(ax.X(71), ax.Y(FLOOD) + 21, 'flooded above here', { size: 19, weight: 700, anchor: 'end', fill: D.C.water })
    + D.text(ax.X(0), 24, 'Moisture (%), simulated', { size: 20, weight: 700, anchor: 'start' });
  const chart = h('div', { class: 'sp-chart' });
  const draw = (m, n) => {
    let d = ''; for (let i = 0; i < n; i++) d += `${i ? 'L' : 'M'}${ax.X(i / PER_H).toFixed(1)} ${ax.Y(m[i]).toFixed(1)}`;
    const thr = D.line(ax.X(0), ax.Y(s.thr), ax.X(72), ax.Y(s.thr), D.C.pink, 2.5, { dash: '10 6' }) + D.text(ax.X(0) + 8, ax.Y(s.thr) + 21, `threshold ${s.thr}%`, { size: 19, weight: 700, anchor: 'start', fill: D.C.pink });
    chart.innerHTML = K.svg(base + thr + (d ? D.path(d, 'none', { stroke: D.C.ink, sw: 3.5 }) : ''), W, H, 'role="img" aria-label="Chart of simulated moisture over three days"');
  };
  const out = h('div', { class: 'sp-out' });
  const stat = (r) => out.replaceChildren(...[[`${r.band}%`, 'in the band'], [`${r.flood}%`, 'flooded'], [`${r.dry}%`, 'too dry'], [r.pulses, 'pulses']].map(([a, b]) => h('div', {}, h('b', {}, String(a)), b)));
  const range = h('input', { type: 'range', min: 20, max: 80, step: 5, value: s.thr, 'aria-describedby': 'sp-thr' });
  const thrOut = h('span', { id: 'sp-thr' }, `Pump below ${s.thr}%`);
  range.addEventListener('input', () => { s.thr = +range.value; thrOut.textContent = `Pump below ${s.thr}%`; if (!busy) draw([], 0); });
  const group = (legend, key, opts) => {
    const btns = opts.map((o) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(s[key] === o), onclick: () => { s[key] = o; btns.forEach((b, i) => b.setAttribute('aria-pressed', String(opts[i] === o))); } }, o));
    return h('fieldset', {}, h('legend', {}, legend), h('div', { class: 'g-row' }, btns));
  };
  const go = h('button', { type: 'button', class: 'btn' }, 'Run 3 days');
  const lock = (on) => { busy = on; area.querySelectorAll('.sp-ctl button, .sp-ctl input').forEach((e) => { e.disabled = on; }); };
  const head = () => hud(run < 3 ? `Run ${run + 1} of 3` : 'All runs done', best ? `Best: ${best.band}% in the band` : 'Band: 40 to 70%');
  const done = (r) => {
    run++; if (!best || points(r) > points(best) || (points(r) === points(best) && r.band > best.band)) best = r;
    stat(r); say(verdict(r, s), points(r) === 3 ? 'good' : points(r) ? '' : 'bad'); lock(false); head();
    if (run === 3 || points(best) === 3) { go.textContent = 'See your score'; go.onclick = end; go.focus(); }
  };
  const end = () => finish({ score: points(best), max: 3, lines: [`Best run: ${best.band}% of three days in the damp band, ${best.flood}% flooded, ${best.pulses} pulses.`, 'The wait gives water time to spread before the next reading.'] });
  go.onclick = () => {
    if (busy) return; lock(true); say('Sense, decide, act, wait...');
    const r = simulate(s.thr, s.pulse, s.wait);
    if (K.reduced()) { draw(r.m, STEPS); return done(r); }
    anim = { r, n: 0 };
  };
  let anim = null;
  frame((dt) => { if (!anim) return; const a = anim; a.n = Math.min(STEPS, a.n + dt * (STEPS / 8)); draw(a.r.m, Math.floor(a.n)); if (a.n >= STEPS) { anim = null; done(a.r); } });
  area.replaceChildren(h('div', { class: 'sp-wrap' },
    h('div', {}, chart, out),
    h('div', { class: 'sp-ctl' },
      h('label', { class: 'g-field' }, 'Threshold', range, thrOut),
      group('Pulse length', 'pulse', ['short', 'medium', 'long']),
      group('Wait before sensing again', 'wait', ['none', 'short', 'long']),
      h('p', { class: 'g-row', style: 'justify-content:flex-start;margin:0' }, go),
      h('p', { class: 'sp-note' }, 'Shaded columns are nights, when the coir dries more slowly. All numbers are simulated.'))));
  draw([], 0); stat({ band: 0, flood: 0, dry: 0, pulses: 0 }); head(); say('Set the three controls, then run the loop. Your best of three runs counts.');
}
