// Which Way Will It Grow? (lesson k2-06). A bean is turned a new way each round. The root always ends up growing down.
export const css = `
.ud-pic{max-width:24rem;margin-inline:auto}.ud-pic svg{display:block}
.ud-grow{stroke-dasharray:1;stroke-dashoffset:1}.ud-on .ud-grow{stroke-dashoffset:0;transition:stroke-dashoffset 1.5s ease-in-out}.ud-on .ud-grow.ud-late{transition-delay:1.1s}
.ud-still .ud-grow{stroke-dashoffset:0;transition:none}
.ud-arrows{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.5rem;max-width:30rem;margin:.6rem auto 0}
.ud-arrows .chip{flex-direction:column;gap:.1rem;min-height:4rem;padding:.3rem .2rem;border-radius:1rem}
.ud-arrows .chip svg{width:1.8rem;height:1.8rem}
.ud-arrows .chip.ok{background:#dff0d5;border-color:var(--leaf);opacity:1}.ud-arrows .chip.no{background:#ffd9e3;border-color:var(--pink);opacity:1}
.ud-next{display:flex;justify-content:center;margin:.8rem 0 0;min-height:3rem}`;

const DIRS = { up: [0, -1, 0], right: [1, 0, 90], down: [0, 1, 180], left: [-1, 0, 270] };
const LABEL = { up: 'Up', down: 'Down', left: 'Left', right: 'Right' };
const CX = 200, CY = 165;

export default function start({ area, hud, say, finish, later, D, K }) {
  const { h } = K, C = D.C; let round = 0, score = 0;
  const turns = [...K.shuffle(['up', 'down', 'left', 'right']).map((d) => ({ scar: d })), ...K.shuffle(['left', 'right']).map((d) => ({ tip: d }))];
  const grow = (d, color, w, late) => D.path(d, 'none', { stroke: color, sw: w }).replace('<path ', `<path pathLength="1" class="ud-grow${late ? ' ud-late' : ''}" `);
  const rootP = (d, late) => grow(d, C.rootLine, 11, late) + grow(d, C.root, 7, late);
  const cup = (rot) => D.g(D.path('M-140 -125 L140 -125 L122 135 L-122 135Z', '#EAF4F6') + D.path('M-128 -105 L128 -105 L113 125 L-113 125Z', '#FBF7EA') + D.path('M-140 -125 L-122 135 L122 135 L140 -125', 'none', { stroke: C.soft, sw: 5 }) + D.rect(-146, -131, 292, 10, C.soft, { r: 5 }), { x: CX, y: CY, rot });
  const paths = (R) => {
    if (R.scar) {
      const [dx, dy] = DIRS[R.scar], sx = CX + dx * 22, sy = CY + dy * 22;
      const root = { down: `M${sx} ${sy} C${sx + 6} ${sy + 30} ${sx - 6} ${sy + 60} ${sx} ${sy + 96}`, up: `M${sx} ${sy} C${sx} ${sy - 40} ${sx + 62} ${sy - 40} ${sx + 62} ${sy + 10} L${sx + 62} ${CY + 118}`, left: `M${sx} ${sy} C${sx - 42} ${sy} ${sx - 46} ${sy + 14} ${sx - 46} ${sy + 50} L${sx - 46} ${CY + 118}`, right: `M${sx} ${sy} C${sx + 42} ${sy} ${sx + 46} ${sy + 14} ${sx + 46} ${sy + 50} L${sx + 46} ${CY + 118}` }[R.scar];
      const shoot = { down: `M${sx} ${sy} C${sx - 70} ${sy + 12} ${CX - 62} ${CY - 20} ${CX - 52} ${CY - 122}`, up: `M${sx} ${sy} C${sx - 8} ${sy - 30} ${sx - 26} ${sy - 50} ${sx - 22} ${CY - 122}`, left: `M${sx} ${sy} C${sx - 22} ${sy - 8} ${sx - 22} ${sy - 50} ${sx - 14} ${CY - 122}`, right: `M${sx} ${sy} C${sx + 22} ${sy - 8} ${sx + 22} ${sy - 50} ${sx + 14} ${CY - 122}` }[R.scar];
      return D.seed(CX, CY, 'bean', 1.5, DIRS[R.scar][2]) + grow(shoot, '#7DB653', 8, true) + rootP(root, false);
    }
    // the cup lies on its side: the old root and shoot point sideways, and the new parts bend
    const s = R.tip === 'left' ? -1 : 1, rx = CX + s * 22, tx = CX + s * 105, ox = CX - s * 22, ux = CX - s * 100;
    const old = `M${rx} ${CY} L${tx} ${CY}`, oldShoot = `M${ox} ${CY} L${ux} ${CY}`;
    return D.path(oldShoot, 'none', { stroke: '#7DB653', sw: 8 }) + D.path(old, 'none', { stroke: C.rootLine, sw: 11 }) + D.path(old, 'none', { stroke: C.root, sw: 7 }) + D.seed(CX, CY, 'bean', 1.5, s < 0 ? 270 : 90)
      + grow(`M${ux} ${CY} C${ux - s * 22} ${CY} ${ux - s * 24} ${CY - 14} ${ux - s * 24} ${CY - 62}`, '#7DB653', 8, true) + rootP(`M${tx} ${CY} C${tx + s * 22} ${CY} ${tx + s * 24} ${CY + 14} ${tx + s * 24} ${CY + 66}`, false);
  };
  const arrow = (k) => K.svg(`<g transform="rotate(${DIRS[k][2]} 12 12)"><path d="M12 20V5M5.500 11.500L12 5l6.500 6.500" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`, 24, 24);
  const next = () => {
    if (round === turns.length) return finish({ score, max: turns.length, lines: ['Every root ended up growing down, and every shoot went up.'] });
    const R = turns[round]; let picked = false;
    hud(`Bean ${round + 1} of ${turns.length}`, `${score} right`);
    const q = R.scar ? `The scar points ${R.scar}. Which way will the root grow?` : 'The cup now lies on its side. Which way will the new part of the root grow?';
    say(R.scar ? 'The root comes out close to the scar.' : 'The root grew before the cup was moved.');
    const rot = R.scar ? 0 : R.tip === 'left' ? 90 : -90;
    const pic = h('div', { class: 'ud-pic', html: K.svg(D.rect(40, 312, 320, 8, C.cardDark, { r: 4 }) + cup(rot) + paths(R), 400, 330, `role="img" aria-label="${R.scar ? `A bean in a clear cup with its scar pointing ${R.scar}` : `A cup on its side. The old root points ${R.tip}`}"`) });
    const go = h('p', { class: 'ud-next' });
    const btns = Object.keys(LABEL).map((k) => h('button', { type: 'button', class: 'chip', 'data-k': k, onclick: () => {
      if (picked) return; picked = true; const right = k === 'down'; if (right) score++;
      btns.forEach((b) => { b.disabled = true; if (b.dataset.k === 'down') b.classList.add('ok'); else if (b.dataset.k === k) b.classList.add('no'); });
      pic.classList.add(K.reduced() ? 'ud-still' : 'ud-on');
      const rule = R.scar ? (R.scar === 'down' ? 'Roots grow down and shoots grow up.' : R.scar === 'up' ? 'The root makes a U-turn. Roots grow down, whichever way the seed lands.' : 'The root turns. Roots grow down, whichever way the seed lands.') : 'The old part stays straight. The new part near the tip bends down.';
      say(`${right ? 'Yes.' : 'Watch.'} ${rule}`, right ? 'good' : 'bad'); hud(`Bean ${round + 1} of ${turns.length}`, `${score} right`);
      later(() => { const nb = h('button', { type: 'button', class: 'btn', onclick: () => { round++; next(); } }, round + 1 === turns.length ? 'Finish' : 'Next bean'); go.replaceChildren(nb); nb.focus(); }, K.reduced() ? 0 : 1700);
    } }, h('span', { html: arrow(k) }), LABEL[k]));
    area.replaceChildren(h('div', {}, h('p', { class: 'g-big' }, q), pic, h('div', { class: 'ud-arrows' }, btns), go));
  };
  next();
}
