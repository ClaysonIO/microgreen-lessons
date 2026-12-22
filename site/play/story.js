// Runs a branching story. A story module (s-<id>.js) exports (D) => ({ start, state, meters, art, nodes }).
//   nodes[key] = { art, text, why, choices: [{ t, to, set, show }], end }
//   text and why.t may be strings, arrays of paragraphs, or functions of the state.
//   A choice's `to` may be a key or a function of the state. `set` changes the state. `show` hides a choice.
//   end = { title, kind: 'best' | 'ok' | 'again' } marks an ending.
export function runStory(box, story, K) {
  const { h } = K, lessons = JSON.parse(box.dataset.lessons || '{}');
  const intro = box.querySelector('.s-intro');
  const pic = h('div', { class: 's-pic' }), meters = h('p', { class: 's-meters' }), body = h('div', { class: 's-text', tabindex: '-1' });
  const choices = h('div', { class: 's-choices' }), tools = h('p', { class: 's-tools' });
  const page = h('div', { class: 's-page', hidden: true }, pic, h('div', { class: 's-side' }, meters, body, choices, tools));
  box.append(page);
  let state, key, trail;
  const val = (v) => (typeof v === 'function' ? v(state) : v);
  const paras = (v) => [].concat(val(v) || []).map(val).filter(Boolean);
  const copy = (o) => JSON.parse(JSON.stringify(o));

  function show(focus = true) {
    const n = story.nodes[key]; if (!n) throw new Error(`Story has no page called "${key}"`);
    const art = story.art[val(n.art)] || story.art[story.nodes[story.start].art];
    pic.innerHTML = K.svg(art(state), 640, 400);
    meters.replaceChildren(...(story.meters || []).map((m) => h('span', {}, `${m.name} `, h('b', {}, m.fmt ? m.fmt(state[m.k], state) : String(state[m.k])))));
    meters.hidden = !(story.meters || []).length;
    const out = paras(n.text).map((t) => h('p', {}, t));
    if (n.end) out.unshift(h('h2', { class: `s-end ${n.end.kind || ''}` }, val(n.end.title)));
    if (n.why) { const w = lessons[n.why.lesson]; out.push(h('p', { class: 's-why' }, h('b', {}, 'Why? '), val(n.why.t), w ? ' ' : '', w ? h('a', { href: w.u }, `Lesson: ${w.t}`) : '')); }
    body.replaceChildren(...out);
    const list = (n.choices || []).filter((c) => !c.show || c.show(state));
    choices.replaceChildren(...list.map((c) => h('button', { type: 'button', class: 's-choice', onclick: () => go(c) }, val(c.t))));
    if (n.end) choices.append(h('button', { type: 'button', class: 'btn', onclick: begin }, n.end.kind === 'best' ? 'Read it again' : 'Try another path'));
    tools.replaceChildren(
      trail.length ? h('button', { type: 'button', class: 'link', onclick: back }, 'Go back one step') : '',
      trail.length && !n.end ? h('button', { type: 'button', class: 'link', onclick: begin }, 'Start again') : '',
    );
    if (focus) { body.focus({ preventScroll: true }); const top = page.getBoundingClientRect().top; if (top < 0 || top > innerHeight * 0.5) page.scrollIntoView({ block: 'start' }); }
  }
  function go(c) { trail.push({ key, state: copy(state) }); if (c.set) c.set(state); key = val(c.to); show(); }
  function back() { const p = trail.pop(); key = p.key; state = p.state; show(); }
  function begin() { state = copy(story.state || {}); key = story.start; trail = []; intro.hidden = true; page.hidden = false; show(); }
  const btn = intro.querySelector('button'); btn.disabled = false; btn.addEventListener('click', begin);
  if (new URLSearchParams(location.search).has('go')) begin();
}

/** Every page a story can reach, and any links that point nowhere. Used by the site build as a check. */
export function checkStory(story) {
  const bad = [], seen = new Set(), all = Object.keys(story.nodes);
  for (const [k, n] of Object.entries(story.nodes)) {
    if (n.art && typeof n.art === 'string' && !story.art[n.art]) bad.push(`${k}: no art called "${n.art}"`);
    if (!n.end && !(n.choices || []).length) bad.push(`${k}: no choices and not an ending`);
    for (const c of n.choices || []) {
      // A function target is tried against the starting state and, if listed, c.any names every page it can return.
      const tos = typeof c.to === 'function' ? c.any || [] : [c.to];
      if (typeof c.to === 'function' && !c.any) bad.push(`${k}: a choice with a computed target must list "any"`);
      for (const t of tos) { if (!story.nodes[t]) bad.push(`${k}: choice leads to missing page "${t}"`); seen.add(t); }
    }
  }
  seen.add(story.start);
  for (const k of all) if (!seen.has(k)) bad.push(`${k}: nothing leads here`);
  if (!all.some((k) => story.nodes[k].end)) bad.push('story has no ending');
  return bad;
}
