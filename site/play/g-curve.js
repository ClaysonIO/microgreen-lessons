// Fit the Curve (lesson hs-11). Tune K, r and t0 to fit example heights, then choose which model's forecast to trust.
export const css = `
.cv-wrap{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:1rem;align-items:start}
.cv-chart{background:#fff;border-radius:1.1rem;padding:.5rem .5rem .2rem}
.cv-side{display:grid;gap:.7rem}
.cv-side .g-field small{font-weight:400;color:var(--soft);line-height:1.3}
.cv-rmse{display:flex;align-items:baseline;justify-content:space-between;gap:.6rem;background:#fff;border-radius:.9rem;padding:.5rem .9rem}.cv-rmse b{font:700 1.5rem Gabarito,sans-serif}
.cv-rmse.ok{background:#dff0d5}
.cv-pick{display:grid;gap:.5rem}.cv-pick .chip{justify-content:space-between;gap:.8rem;border-radius:1rem;text-align:left;width:100%}
.cv-pick .chip i{flex:none;width:1.1rem;height:1.1rem;border-radius:50%}
.cv-pick .chip.right{background:#dff0d5}.cv-pick .chip.wrong{background:#ffd9e3}.cv-pick .chip:disabled{opacity:1}
@media (max-width:52rem){.cv-wrap{grid-template-columns:minmax(0,1fr)}}`;

const DAYS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], SCATTER = 2, TARGET = 3;   // mm
const logistic = (K, r, t0) => (t) => K / (1 + Math.exp(-r * (t - t0)));
const rmse = (f, pts) => Math.sqrt(pts.reduce((a, [t, y]) => a + (y - f(t)) ** 2, 0) / pts.length);

export default function start({ area, hud, say, finish, D, K: kit }) {
  const { h } = kit, rnd = kit.rng();
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.2832 * rnd());
  // Example data near the lesson's fit: K = 79 mm, r = 0.82 per day, t0 = 5.35 days.
  const T = { K: 79 + (rnd() - 0.5) * 8, r: 0.82 + (rnd() - 0.5) * 0.16, t0: 5.35 + (rnd() - 0.5) * 0.8 }, truth = logistic(T.K, T.r, T.t0);
  let pts; do pts = DAYS.map((t) => [t, Math.max(0, Math.round(truth(t) + gauss() * SCATTER))]); while (rmse(truth, pts) > TARGET * 0.75);
  const p = { K: 50, r: 0.4, t0: 8 }; let stage = 1, picked = null, fitPts = 0;
  const model = () => logistic(p.K, p.r, p.t0);
  // The other two models, fitted by least squares as in the lesson.
  const n = pts.length, sx = pts.reduce((a, q) => a + q[0], 0), sy = pts.reduce((a, q) => a + q[1], 0), sxx = pts.reduce((a, q) => a + q[0] ** 2, 0), sxy = pts.reduce((a, q) => a + q[0] * q[1], 0);
  const m = (n * sxy - sx * sy) / (n * sxx - sx ** 2), c = (sy - m * sx) / n, linear = (t) => m * t + c;
  let expo = null, bestE = Infinity;
  for (let k = 0.01; k < 1.5; k += 0.01) { const A = pts.reduce((a, [t, y]) => a + y * Math.exp(k * t), 0) / pts.reduce((a, [t]) => a + Math.exp(2 * k * t), 0), f = (t) => A * Math.exp(k * t), e = rmse(f, pts); if (e < bestE) { bestE = e; expo = f; } }
  const COL = { logistic: D.C.leafDark, linear: D.C.water, exponential: D.C.orange };

  const chart = h('div', { class: 'cv-chart' }), side = h('div', { class: 'cv-side' });
  const curve = (ax, f, a, b, color, top, dash = '') => { let d = '', pen = false; for (let t = a; t <= b + 1e-9; t += 0.2) { const y = f(t); if (y > top || y < 0) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${ax.X(t).toFixed(1)} ${ax.Y(y).toFixed(1)}`; pen = true; } return d ? D.path(d, 'none', { stroke: color, sw: 4, dash }) : ''; };
  const draw = (reveal) => {
    const xmax = stage === 1 ? 13 : 20, top = stage === 1 ? 120 : 200, f = model();
    const ax = D.axes(62, 16, 560, 300, { xr: [0, xmax], yr: [0, top], xTicks: stage === 1 ? [0, 2, 4, 6, 8, 10, 12] : [0, 4, 8, 12, 16, 20], yTicks: stage === 1 ? [0, 40, 80, 120] : [0, 50, 100, 150, 200], xLabel: 'Days after sowing', size: 20 });
    let o = ax.svg + D.text(ax.X(0) + 8, 34, 'Mean height (mm), example data', { size: 20, weight: 700, anchor: 'start' });
    if (stage === 1) {
      o += D.line(ax.X(0), ax.Y(Math.min(p.K, top)), ax.X(xmax), ax.Y(Math.min(p.K, top)), D.C.purple, 2, { dash: '8 6' }) + D.text(ax.X(xmax) - 6, ax.Y(Math.min(p.K, top)) - 6, 'K', { size: 18, weight: 700, anchor: 'end', fill: D.C.purple });
      if (p.t0 < xmax) o += D.line(ax.X(p.t0), ax.Y(0), ax.X(p.t0), ax.Y(Math.min(p.K / 2, top)), D.C.sunDeep, 2, { dash: '8 6' }) + D.text(ax.X(p.t0) + 6, ax.Y(0) - 8, 't₀', { size: 18, weight: 700, anchor: 'start', fill: D.C.sunDeep });
      o += pts.map(([t, y]) => D.line(ax.X(t), ax.Y(y), ax.X(t), ax.Y(kit.clamp(f(t), 0, top)), D.C.pink, 3)).join('');
      o += curve(ax, f, 0, xmax, COL.logistic, top);
    } else {
      o += D.rect(ax.X(12), ax.Y(top), ax.X(20) - ax.X(12), ax.Y(0) - ax.Y(top), '#F5F7F4') + D.text(ax.X(12.3), ax.Y(top) + 24, 'forecast', { size: 18, weight: 700, anchor: 'start', fill: D.C.soft });
      o += curve(ax, linear, 0, 20, COL.linear, top) + curve(ax, expo, 0, 20, COL.exponential, top) + curve(ax, f, 0, 20, COL.logistic, top);
      if (reveal != null) o += D.circle(ax.X(20), ax.Y(Math.min(reveal, top)), 10, D.C.pink, { stroke: '#fff', sw: 3 }) + D.text(ax.X(20) - 14, ax.Y(Math.min(reveal, top)) + 28, `day 20: ${reveal} mm`, { size: 18, weight: 700, anchor: 'end', fill: D.C.pink });
    }
    o += D.points(ax, pts, { color: D.C.ink, r: 6 });
    chart.innerHTML = kit.svg(o, 640, 384, `role="img" aria-label="Chart of ${n} example heights from day 2 to day 12 with the fitted ${stage === 1 ? 'logistic curve' : 'models extended to day 20'}"`);
  };

  const slider = (key, label, min, max, step, note) => {
    const out = h('span', {}), hint = h('small', {}), inp = h('input', { type: 'range', min, max, step, value: p[key] });
    const sync = () => { out.textContent = `${label} = ${key === 'K' ? p.K : p[key].toFixed(2)}${key === 'K' ? ' mm' : key === 'r' ? ' per day' : ' days'}`; hint.textContent = note(); };
    inp.addEventListener('input', () => { p[key] = +inp.value; update(); }); sync();
    return { el: h('label', { class: 'g-field' }, out, inp, hint), sync };
  };
  const S = [
    slider('K', 'K', 40, 120, 1, () => 'The ceiling the heights level off at.'),
    slider('r', 'r', 0.2, 2, 0.02, () => `Steepness. Top speed rK/4 is about ${(p.r * p.K / 4).toFixed(0)} mm a day.`),
    slider('t0', 't₀', 2, 10, 0.05, () => 'The day of fastest growth, when height is K/2.'),
  ];
  const rm = h('b'), rmBox = h('div', { class: 'cv-rmse' }, h('span', {}, `RMSE (target under ${TARGET} mm)`), rm);
  const lock = h('button', { type: 'button', class: 'btn' }, 'Lock in');
  const update = () => { const e = rmse(model(), pts); rm.textContent = `${e.toFixed(1)} mm`; rmBox.classList.toggle('ok', e < TARGET); S.forEach((s) => s.sync()); lock.textContent = e < TARGET ? 'Lock in this fit' : 'Lock in'; draw(); };

  const forecast = () => {
    const e = rmse(model(), pts); fitPts = e < TARGET ? 2 : e < TARGET * 2 ? 1 : 0; stage = 2;
    hud('Step 2 of 2: forecast', `Fit: ${e.toFixed(1)} mm RMSE`);
    say('All three models were fitted to days 2 to 12. Which forecast for day 20 would you bet on?');
    const opts = [['logistic', 'Your logistic', model()], ['linear', 'Linear', linear], ['exponential', 'Exponential', expo]];
    const go = h('button', { type: 'button', class: 'btn', hidden: true }, 'See your score');
    const btns = opts.map(([key, name, f]) => h('button', { type: 'button', class: 'chip', 'data-k': key, onclick: () => {
      if (picked) return; picked = key; const day20 = Math.max(0, Math.round(truth(20) + gauss() * SCATTER));
      btns.forEach((b) => { b.disabled = true; if (b.dataset.k === 'logistic') b.classList.add('right'); else if (b.dataset.k === key) b.classList.add('wrong'); });
      draw(day20);
      say(key === 'logistic' ? `Good call. The simulated stem levelled off: ${day20} mm on day 20.` : `The simulated stem levelled off at ${day20} mm on day 20. The ${key} model fits days 2 to 12 but keeps climbing.`, key === 'logistic' ? 'good' : 'bad');
      go.hidden = false; go.focus();
    } }, h('span', {}, h('b', {}, name), `: ${Math.round(f(20))} mm on day 20`), h('i', { style: `background:${COL[key]}` })));
    go.onclick = () => finish({ score: fitPts + (picked === 'logistic' ? 1 : 0), max: 3, lines: [`Your fit: K = ${p.K} mm, r = ${p.r.toFixed(2)} per day, t₀ = ${p.t0.toFixed(2)} days, RMSE ${e.toFixed(1)} mm.`, 'The curve describes the shape of the growth. It does not prove the cause, and K depends on how the tray was grown.'] });
    side.replaceChildren(h('div', { class: 'cv-pick' }, btns), h('p', { class: 'g-row', style: 'justify-content:flex-start;margin:0' }, go)); draw();
  };
  lock.onclick = forecast;
  side.append(...S.map((s) => s.el), rmBox, h('p', { class: 'g-row', style: 'justify-content:flex-start;margin:0' }, lock));
  area.replaceChildren(h('div', { class: 'cv-wrap' }, chart, side));
  hud('Step 1 of 2: fit', 'h = K / (1 + e^(−r(t − t₀)))'); say('Move the sliders until the green curve runs through the points. Pink bars are the residuals.'); update();
}
