(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.body.dataset.root, KEY = 'microgreen-review-v1';
  let R = {}; try { R = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(R)); } catch {} paint(); };
  const marked = () => Object.values(R).filter((r) => r.s).length;
  function paint() {
    const n = marked(), c = $('[data-count]'); if (c) { c.hidden = !n; c.textContent = n; }
    $$('[data-id]').forEach((li) => { const m = $('[data-mark]', li), s = R[li.dataset.id]?.s; if (m) { s ? (m.dataset.s = s) : delete m.dataset.s; } });
    $$('[data-cell]').forEach((a) => { const s = R[a.dataset.cell]?.s; s ? (a.dataset.s = s) : delete a.dataset.s; });
  }

  // hero tray tooltip
  const tray = $('.herotray'), tip = $('.tip');
  if (tray) { tray.addEventListener('pointerover', (e) => { const a = e.target.closest('a[data-t]'); if (!a) { tip.hidden = true; return; } const b = $('rect', a).getBoundingClientRect(), g = $('.gr', a).getBoundingClientRect(), t = tray.getBoundingClientRect(); tip.textContent = a.dataset.t; tip.hidden = false; const w = tip.offsetWidth / 2; tip.style.left = Math.min(Math.max(b.left + b.width / 2 - t.left, w), t.width - w) + 'px'; tip.style.top = g.top - t.top - 10 + 'px'; }); tray.addEventListener('pointerleave', () => { tip.hidden = true; }); }

  // review bar on lesson pages
  const bar = $('[data-review]');
  if (bar) {
    const id = bar.dataset.review, note = $('[data-note]', bar), nb = $('[data-open]', bar);
    const open = (on) => { bar.classList.toggle('open', on); nb.setAttribute('aria-expanded', String(on)); if (on) note.focus(); };
    const draw = () => { const r = R[id] || {}; $$('[data-set]', bar).forEach((b) => b.setAttribute('aria-pressed', String(r.s === b.dataset.set))); nb.classList.toggle('has', !!r.n); if (document.activeElement !== note) note.value = r.n || ''; };
    $$('[data-set]', bar).forEach((b) => b.addEventListener('click', () => { const r = (R[id] ||= {}); r.s = r.s === b.dataset.set ? '' : b.dataset.set; if (!r.s && !r.n) delete R[id]; save(); draw(); if (r.s === 'fix') open(true); }));
    nb.addEventListener('click', () => open(!bar.classList.contains('open')));
    note.addEventListener('input', () => { const r = (R[id] ||= {}); r.n = note.value; if (!r.s && !r.n.trim()) delete R[id]; save(); draw(); });
    bar.addEventListener('submit', (e) => { e.preventDefault(); note.blur(); open(false); });
    draw();
  }
  $('[data-print]')?.addEventListener('click', () => print());

  // highlight the section being read
  const toc = $('.toc');
  if (toc) {
    const links = $$('a', toc), secs = links.map((a) => document.getElementById(a.hash.slice(1))), row = $('ul', toc); let cur = -1, tick = false;
    const spy = () => {
      tick = false; const y = innerHeight * 0.3; let n = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < y) n = i; });
      if (scrollY + innerHeight > document.documentElement.scrollHeight - 4) n = links.length - 1;
      if (n === cur) return; links[cur]?.classList.remove('on'); links[cur]?.removeAttribute('aria-current'); cur = n; const a = links[n]; a.classList.add('on'); a.setAttribute('aria-current', 'true');
      if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: a.offsetLeft - row.offsetLeft - 60, behavior: 'smooth' });
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(spy); } }, { passive: true }); spy();
  }

  // lesson library
  const lib = $('[data-library]'), form = $('.filters');
  if (lib) {
    const items = $$('.card', lib), groups = $$('.phase, .grade', lib), found = $('[data-found]'), none = $('[data-none]'), clear = $('.clear');
    const run = (push = true) => {
      const f = Object.fromEntries(new FormData(form)), words = f.q.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
      items.forEach((li) => { const d = li.dataset, ok = (!f.band || d.band === f.band) && (!f.topic || d.topic === f.topic) && (!f.days || +d.days <= +f.days) && (!f.seed || d.seeds.split('|').includes(f.seed)) && words.every((w) => d.text.includes(w)); li.hidden = !ok; n += ok; });
      groups.forEach((g) => { g.hidden = !$('.card:not([hidden])', g); });
      $$('select', form).forEach((s) => s.classList.toggle('on', !!s.value));
      found.textContent = `${n} lesson${n === 1 ? '' : 's'}`; none.hidden = n > 0;
      const used = Object.entries(f).filter(([, v]) => v); clear.hidden = !used.some(([k]) => k !== 'band');
      if (push) history.replaceState(null, '', used.length ? '?' + new URLSearchParams(used) : location.pathname);
    };
    new URLSearchParams(location.search).forEach((v, k) => { if (form.elements[k]) form.elements[k].value = v; });
    form.addEventListener('input', () => run());
    $$('[data-clear]').forEach((b) => b.addEventListener('click', () => { form.reset(); run(); }));
    run(false);
  }

  // review page
  const data = $('#lessons');
  if (data) {
    const L = JSON.parse(data.textContent), label = { ok: 'Ready', fix: 'Needs work' };
    const drawPage = () => {
      const ok = L.filter((l) => R[l.id]?.s === 'ok').length, fix = L.filter((l) => R[l.id]?.s === 'fix').length;
      $('[data-m=ok]').style.width = (100 * ok) / L.length + '%'; $('[data-m=fix]').style.width = (100 * fix) / L.length + '%';
      if (ok + fix) $('[data-summary]').textContent = `${ok} ready, ${fix} ${fix === 1 ? 'needs' : 'need'} work, ${L.length - ok - fix} to go.`;
      const nx = L.find((l) => !R[l.id]?.s), b = $('[data-continue]'); if (nx) { b.href = root + nx.u; b.textContent = ok + fix ? `Continue with ${nx.t}` : 'Start with lesson 1'; } else b.hidden = true;
      const box = $('[data-notes]'), rows = L.filter((l) => R[l.id]); if (rows.length) { const ul = document.createElement('ul'); ul.className = 'nlist'; rows.forEach((l) => { const li = document.createElement('li'), a = document.createElement('a'), r = R[l.id]; a.href = root + l.u; a.textContent = `${l.b}: ${l.t}`; li.append(a); if (r.s) { const s = document.createElement('span'); s.className = 'st ' + r.s; s.textContent = label[r.s]; li.append(s); } if (r.n) { const p = document.createElement('p'); p.textContent = r.n; li.append(p); } ul.append(li); }); box.replaceChildren(ul); }
      $('[data-notesec]').hidden = !rows.length; $$('[data-export]').forEach((b) => { b.hidden = !rows.length; });
    };
    drawPage();
    const dl = (name, type, txt) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e3); };
    const q = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
    $$('[data-export]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.export === 'csv') dl('microgreen-review.csv', 'text/csv', '\ufeff' + [['id', 'grade', 'lesson', 'status', 'note', 'file'], ...L.map((l) => [l.id, l.b, l.t, label[R[l.id]?.s] || 'Not reviewed', R[l.id]?.n, l.f])].map((r) => r.map(q).join(',')).join('\r\n'));
      else { const sec = (t, s) => { const r = L.filter((l) => (R[l.id]?.s || '') === s && (s || R[l.id]?.n)); return r.length ? `## ${t} (${r.length})\n\n${r.map((l) => `- **${l.t}** (${l.b}, \`${l.f}\`)${R[l.id].n ? `: ${R[l.id].n}` : ''}`).join('\n')}\n\n` : ''; }; dl('microgreen-review.md', 'text/markdown', `# Lesson review\n\n${marked()} of ${L.length} reviewed.\n\n${sec('Needs work', 'fix')}${sec('Notes without a mark', '')}${sec('Ready', 'ok')}`); }
    }));
    $('[data-reset]').addEventListener('click', () => { if (confirm('Clear every mark and note saved in this browser?')) { R = {}; save(); location.reload(); } });
  } else if ($('.rev') && marked()) $('.rev .btn').textContent = 'Continue reviewing';
  paint();
})();
