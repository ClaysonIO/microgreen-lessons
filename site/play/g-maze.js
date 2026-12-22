// Lead the Pea Shoot (lesson 35-09). A dark box, card walls, and light holes the player opens one at a time.
// The tip turns toward the open hole only when that light reaches it in a straight line.
export const css = `
.mz-wrap{display:grid;gap:.7rem;justify-items:center}
.mz-food{display:flex;align-items:center;gap:.6rem;width:min(100%,26rem);font-weight:600}
.mz-food i{flex:1;height:.9rem;border-radius:1rem;background:#fff;overflow:hidden}.mz-food i b{display:block;height:100%;width:100%;background:var(--leaf);border-radius:1rem}
.mz-food.low i b{background:var(--pink)}
.mz-box{position:relative;width:min(100%,26rem)}
.mz-box svg{display:block;width:100%;overflow:visible}
.mz-hole{position:absolute;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:50%;border:3px solid var(--ink);background:#3a3f3d;color:#fff;font:700 .8rem/1 Figtree,sans-serif;cursor:pointer;padding:0;display:grid;place-items:center}
.mz-hole:hover{background:#5b625f}.mz-hole.goal{border-color:var(--pink);border-width:4px}
.mz-hole[aria-pressed=true]{background:#ffe27a;color:var(--ink);box-shadow:0 0 0 6px rgb(255 226 122/.45)}
.mz-hole:disabled{cursor:default}
.mz-act{min-height:3rem;display:flex;align-items:center}`;

const W = 400, H = 440, X0 = 40, X1 = 360, Y0 = 40, Y1 = 400, PAD = 8;
// walls: [x, y, w, h]. holes: [x, y, label, goal?]. food: seconds of stored food.
const LEVELS = [
  { pea: [120, 386], food: 18, walls: [[40, 214, 200, 12]], holes: [[40, 310, 'Left'], [360, 310, 'Right'], [280, 40, 'Top', 1]] },
  { pea: [110, 386], food: 24, walls: [[40, 274, 190, 12], [170, 154, 190, 12]], holes: [[360, 340, 'Right, low'], [360, 220, 'Right, middle'], [40, 220, 'Left, middle'], [110, 40, 'Top', 1]] },
  { pea: [280, 386], food: 30, walls: [[150, 284, 210, 12], [40, 184, 222, 12], [250, 100, 12, 84]], holes: [[40, 340, 'Left, low'], [40, 240, 'Left, middle'], [360, 240, 'Right, middle'], [330, 40, 'Top right'], [150, 40, 'Top left', 1]] },
];
const FAST = 70, SLOW = 20, TURN = 2.6;

const inRect = (x, y, [rx, ry, rw, rh]) => x > rx - PAD && x < rx + rw + PAD && y > ry - PAD && y < ry + rh + PAD;
/** Does the straight line a-b pass through any wall? Sampled every few pixels, which is plenty at this scale. */
const blocked = (ax, ay, bx, by, walls) => { const n = Math.ceil(Math.hypot(bx - ax, by - ay) / 4); for (let i = 1; i < n; i++) { const x = ax + ((bx - ax) * i) / n, y = ay + ((by - ay) * i) / n; if (walls.some((w) => inRect(x, y, w))) return true; } return false; };

export default function start({ area, hud, say, finish, frame, D, K }) {
  const { h } = K, { C } = D; let level = 0, score = 0, retried = false;
  const bar = h('b'), food = h('div', { class: 'mz-food' }, 'Seed food', h('i', {}, bar));
  const box = h('div', { class: 'mz-box' }), act = h('p', { class: 'mz-act' });
  area.replaceChildren(h('div', { class: 'mz-wrap' }, food, box, act));
  let L, tip, ang, pts, open, left, state, stem, leaf, beam, btns;

  function setup() {
    L = LEVELS[level]; tip = [L.pea[0], L.pea[1] - 14]; ang = -Math.PI / 2; pts = [[...tip]]; open = -1; left = L.food; state = 'wait';
    hud(`Box ${level + 1} of ${LEVELS.length}`, `${score} reached the light`);
    say('Open a hole to let light in. The pink ring marks the hole to reach.');
    const g = L.holes.find((o) => o[3]);
    box.innerHTML = K.svg(
      D.rect(X0 - 14, Y0 - 14, X1 - X0 + 28, Y1 - Y0 + 28, C.card, { r: 6, stroke: C.cardDark, sw: 4 }) + D.rect(X0, Y0, X1 - X0, Y1 - Y0, '#3A3F3D')
      + '<path data-beam fill="#FFE27A" opacity="0.32" d=""/>'
      + L.walls.map(([x, y, w, hh]) => D.rect(x, y, w, hh, C.card, { r: 2, stroke: C.cardDark, sw: 2 })).join('')
      + D.rect(L.pea[0] - 30, Y1 - 12, 60, 12, C.coir, { r: 4 }) + D.seed(L.pea[0], L.pea[1], 'pea', 0.6)
      + `<path data-stem fill="none" stroke="#7DB653" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d=""/><g data-leaf></g>`
      + D.text(g[0] + 36, g[1] - 14, 'Goal', { size: 19, weight: 700, fill: C.pink, anchor: 'start' }), W, H);
    stem = box.querySelector('[data-stem]'); leaf = box.querySelector('[data-leaf]'); beam = box.querySelector('[data-beam]');
    btns = L.holes.map(([x, y, name, goal], i) => h('button', { type: 'button', class: `mz-hole${goal ? ' goal' : ''}`, style: `left:${(x / W) * 100}%;top:${(y / H) * 100}%`, 'aria-pressed': 'false', 'aria-label': `${name} hole${goal ? ', the goal' : ''}`, onclick: () => pick(i) }, i + 1));
    box.append(...btns); act.replaceChildren(); paint();
  }
  function pick(i) {
    if (state === 'done') return;
    open = i; btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    if (state === 'wait') { state = 'grow'; say('The tip grows toward light it can reach in a straight line.'); }
  }
  function paint() {
    stem.setAttribute('d', `M${L.pea[0]} ${L.pea[1] - 6} ` + pts.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ` L${tip[0].toFixed(1)} ${tip[1].toFixed(1)}`);
    leaf.setAttribute('transform', `translate(${tip[0].toFixed(1)} ${tip[1].toFixed(1)}) rotate(${((ang * 180) / Math.PI + 90).toFixed(0)})`);
    if (!leaf.firstChild) leaf.innerHTML = D.ellipse(-9, -4, 10, 5, C.leaf, { rot: 28 }) + D.ellipse(9, -4, 10, 5, C.leafLight, { rot: -28 });
    bar.style.width = `${Math.max(0, (left / L.food) * 100)}%`; food.classList.toggle('low', left < L.food * 0.3);
    if (open < 0) return beam.setAttribute('d', '');
    const [hx, hy] = L.holes[open], see = !blocked(tip[0], tip[1], hx, hy, L.walls);
    // The beam reaches the tip when nothing is in the way. Otherwise it is a short cone into the box.
    let tx = tip[0], ty = tip[1], half = 16;
    if (!see) { const cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2, d = Math.hypot(cx - hx, cy - hy); tx = hx + ((cx - hx) / d) * 70; ty = hy + ((cy - hy) / d) * 70; half = 26; }
    const d = Math.hypot(tx - hx, ty - hy) || 1, nx = (-(ty - hy) / d) * half, ny = ((tx - hx) / d) * half;
    beam.setAttribute('d', `M${hx} ${hy} L${tx + nx} ${ty + ny} L${tx - nx} ${ty - ny}Z`);
  }
  function end(won) {
    state = 'done'; btns.forEach((b) => { b.disabled = true; });
    const last = level + 1 === LEVELS.length, again = !won && !retried;
    if (won) { score++; say('The tip reached the light. It never saw the route. It only followed the brightest light at each moment.', 'good'); }
    else say(`The seed's stored food ran out before the shoot reached the light.${again ? ' Try this box once more.' : ''}`, 'bad');
    hud(`Box ${level + 1} of ${LEVELS.length}`, `${score} reached the light`);
    const btn = h('button', { type: 'button', class: 'btn', onclick: () => { if (again) retried = true; else { level++; retried = false; } if (level === LEVELS.length) return finish({ score, max: LEVELS.length, lines: ['A real pea shoot needs about a week to do this.'] }); setup(); } }, again ? 'Try again' : last ? 'See your score' : 'Next box');
    act.replaceChildren(btn); btn.focus();
  }
  frame((dt) => {
    if (state !== 'grow') return;
    left -= dt;
    const [hx, hy] = L.holes[open], dist = Math.hypot(hx - tip[0], hy - tip[1]);
    const see = !blocked(tip[0], tip[1], hx, hy, L.walls);
    if (see && dist < 14) { if (L.holes[open][3]) { paint(); return end(true); } }
    else {
      const want = see ? Math.atan2(hy - tip[1], hx - tip[0]) : -Math.PI / 2, speed = see ? FAST : SLOW;
      let da = want - ang; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      ang += K.clamp(da, -TURN * dt, TURN * dt);
      const nx = K.clamp(tip[0] + Math.cos(ang) * speed * dt, X0 + 6, X1 - 6), ny = K.clamp(tip[1] + Math.sin(ang) * speed * dt, Y0 + 6, Y1 - 6);
      if (!L.walls.some((w) => inRect(nx, ny, w))) { tip = [nx, ny]; const p = pts[pts.length - 1]; if (Math.hypot(nx - p[0], ny - p[1]) > 6) pts.push([nx, ny]); }
    }
    paint();
    if (left <= 0) end(false);
  });
  setup();
}
