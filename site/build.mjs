// Builds the static site into dist/. Usage: node site/build.mjs [--allow-missing]
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import footnote from 'markdown-it-footnote';
import * as D from '../art/draw.mjs';

const REPO = 'https://github.com/ClaysonIO/microgreen-lessons';
const J = (f) => JSON.parse(readFileSync(f, 'utf8'));
const cur = J('data/curriculum.json'), S = J('data/sources.json'), STD = J('data/standards.json');
const bands = cur.bands, topics = cur.topics, phases = cur.phases;
const bandOf = Object.fromEntries(bands.map((b) => [b.id, b])), topicOf = Object.fromEntries(topics.map((t) => [t.id, t])), phaseOf = Object.fromEntries(phases.map((p) => [p.id, p]));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/* ---------- markdown ---------- */
const md = new MarkdownIt({ html: true, linkify: false, typographer: true }).use(footnote);
md.renderer.rules.footnote_block_open = () => '<ol class="notes">';
md.renderer.rules.footnote_block_close = () => '</ol>';
md.renderer.rules.footnote_caption = (t, i) => String(t[i].meta.id + 1);
md.renderer.rules.footnote_ref = (t, i, o, e, s) => { const n = s.rules.footnote_caption(t, i), sub = t[i].meta.subId; return `<sup class="ref"><a href="#fn${n}" id="fnref${n}${sub ? `-${sub}` : ''}" aria-label="Source ${n}">${n}</a></sup>`; };
md.renderer.rules.footnote_open = (t, i, o, e, s) => `<li id="fn${s.rules.footnote_caption(t, i)}">`;
md.renderer.rules.footnote_anchor = (t, i, o, e, s) => (t[i].meta.subId ? '' : ` <a class="back" href="#fnref${s.rules.footnote_caption(t, i)}" aria-label="Back to text">↩</a>`);
md.renderer.rules.table_open = () => '<div class="scroll" tabindex="0" role="region" aria-label="Table"><table>';
md.renderer.rules.table_close = () => '</table></div>';
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Renders lesson markdown; wraps each h2 section so it can be styled and linked. */
function renderBody(src, imgBase) {
  let html = md.render(src).replace(/<!--[\s\S]*?-->\s*/g, '').replace(/(<img[^>]*src=")(?:\.\.\/)?images\//g, `$1${imgBase}`).replace(/<img /g, '<img loading="lazy" width="960" height="600" ').replace(/<p>(<img[^>]*>)<\/p>/g, '<figure>$1</figure>');
  const parts = html.split(/(?=<h2>)/), toc = [];
  html = parts.map((p) => { const m = p.match(/^<h2>(.*?)<\/h2>/); if (!m) return p; const id = slugify(m[1]); toc.push([id, m[1]]); return `<section class="sec sec-${id}" id="${id}">${p}</section>`; }).join('');
  // footnotes are emitted after the last section; keep them inside it
  html = html.replace(/<\/section>(<ol class="notes">[\s\S]*<\/ol>)\s*$/, '$1</section>').replace(/<\/section>(\s*)$/, '</section>');
  return { html, toc };
}

/* ---------- lessons ---------- */
const lessons = [];
for (const L of cur.lessons) {
  if (!existsSync(L.file)) { if (process.argv.includes('--allow-missing')) continue; throw new Error(`Missing lesson: ${L.file}`); }
  const { data, content } = matter(readFileSync(L.file, 'utf8'), {});
  const body = content.replace(/^\s*# .+\n/, '');
  const im = body.match(/!\[[^\]]*\]\([^)]+\)\s*/);
  const intro = body.slice(im.index + im[0].length).split(/\n## /)[0].trim();
  const rest = body.slice(body.indexOf('\n## ')).trimStart();
  const used = [...new Set([...content.matchAll(/^\[\^([a-z0-9-]+)\]:/gm)].map((m) => m[1]).concat(data.learn_more))];
  lessons.push({ ...L, ...data, band: L.band, intro, rest, used, url: `lessons/${L.id}-${L.slug}/`, sel: data.seeds || [] });
}
const inBand = (b) => lessons.filter((l) => l.band === b);
bands.forEach((b) => inBand(b.id).forEach((l, i, a) => { l.n = i + 1; l.of = a.length; }));

/* ---------- art for the interface ---------- */
const svg = (inner, w, h, cls = '') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${inner}</svg>`;
const stageArt = [
  D.seed(60, 104, 'radish', 1.5),
  D.root(62, 86, 44, { w: 7 }) + D.seed(60, 82, 'radish', 1.5),
  D.sprout(46, 128, { stage: 2, h: 78 }),
  D.sprout(60, 130, { stage: 3, h: 84, leaf: 40 }),
  D.sprout(60, 130, { stage: 4, h: 84, leaf: 42 }),
].map((s) => svg(s, 120, 132, 'stage'));
const topicArt = {
  seeds: D.seed(26, 34, 'pea', 0.85) + D.seed(50, 28, 'sunflower', 0.75) + D.seed(40, 52, 'radish', 0.8),
  structure: D.sprout(36, 66, { stage: 4, h: 34, leaf: 24 }),
  light: D.sun(36, 36, 18), water: D.drop(36, 38, 1.4),
  chemistry: D.jar(16, 8, { w: 40, h: 58, liquid: D.C.purple, level: 0.6 }),
  data: D.rect(10, 40, 13, 24, D.C.water, { r: 2 }) + D.rect(29, 26, 13, 38, D.C.pink, { r: 2 }) + D.rect(48, 10, 13, 54, D.C.leaf, { r: 2 }),
  engineering: D.fan(36, 28, { s: 0.4, wind: false }),
  food: D.bunch(36, 60, { h: 30, n: 5 }),
  earth: D.rect(8, 40, 56, 24, D.C.soil, { r: 5 }) + D.sprout(36, 42, { h: 24, leaf: 17 }),
};
const topicIcon = (t) => svg(topicArt[t], 72, 72, 'ticon');

/** The hero tray: one plant per lesson, older as the grades go up. Each is a link. */
function heroTray(root) {
  return `<div class="herotray">${bands.map((b, bi) => {
    const ls = inBand(b.id), W = ls.length * 13 + 4, H = 200;
    const plants = ls.map((l, i) => {
      const x = 8.5 + i * 13, t = (i + 0.5) / ls.length, y = H - 4;
      const j = (((i * 37) % 11) / 11 - 0.5);
      let p;
      if (bi === 0) p = D.seed(x, y - 5, 'radish', 0.42, i * 47);
      else if (bi === 1) p = i < ls.length * 0.5 ? D.sprout(x, y - 3, { stage: 1, h: 46, roots: 0.1 }) : D.sprout(x - 2, y, { stage: 2, h: 12 + t * 22 + j * 5 });
      else if (bi === 2) p = D.sprout(x, y, { stage: i < ls.length * 0.35 ? 2 : 3, h: 34 + t * 34 + j * 10, pale: i < ls.length * 0.35, leaf: 13 + t * 5 });
      else if (bi === 3) p = D.sprout(x, y, { stage: 3, h: 74 + t * 40 + j * 14, leaf: 20 + t * 3, lean: j * 8 });
      else p = D.sprout(x, y, { stage: 4, h: 116 + t * 38 + j * 16, leaf: 23, lean: j * 10 });
      return `<a href="${root}${l.url}" tabindex="-1" data-t="${esc(l.title)}" style="--i:${i + bi * 14}"><rect x="${x - 6.5}" y="0" width="13" height="${H}" fill="transparent"/><g class="gr">${p}</g></a>`;
    }).join('');
    return `<div class="cellgrp" style="--w:${ls.length}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${plants}</svg><a class="rim" href="${root}grades/${b.id}/"><b>${b.name}</b><span>${plural(ls.length, 'lesson')}</span></a></div>`;
  }).join('')}<div class="tip" hidden></div></div>`;
}

/* ---------- page shell ---------- */
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist/assets', { recursive: true });
const pages = [];
function page(url, title, body, { cls = '', desc = '', active = '', image = '' } = {}) {
  const depth = url.split('/').filter(Boolean).length, root = url === '404.html' ? '/microgreen-lessons/' : '../'.repeat(depth) || './';
  const nav = [['grades/', 'Grades'], ['topics/', 'Topics'], ['lessons/', 'All lessons'], ['start/', 'Kit guide'], ['review/', 'Review']];
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}${url ? ' · Microgreen Lessons' : ''}</title>
<meta name="description" content="${esc(desc || 'One hundred free STEM lessons built around growing microgreens, from Pre-K to grade 12.')}">
<meta name="color-scheme" content="light"><meta name="theme-color" content="#16302B">
<link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/next.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/site.css"></head>
<body class="${cls}" data-root="${root}">
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap"><a class="brand" href="${root}">${svg(D.sprout(24, 46, { h: 24, leaf: 18 }), 48, 48)}<span>Microgreen Lessons</span></a>
<nav aria-label="Main">${nav.map(([u, n]) => `<a href="${root}${u}"${active === u ? ' aria-current="page"' : ''}>${n}${u === 'review/' ? '<i class="count" data-count hidden></i>' : ''}</a>`).join('')}</nav></div></header>
<main id="main">${typeof body === 'function' ? body(root) : body}</main>
<footer class="foot"><div class="wrap"><p>One hundred STEM lessons for growing kits, with sources.</p><p><a href="${root}sources/">Sources</a> <a href="${REPO}">Lesson files on GitHub</a></p></div></footer>
<script src="${root}assets/site.js" defer></script></body></html>`;
  const f = url.endsWith('.html') ? `dist/${url}` : `dist/${url}index.html`;
  mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, html); pages.push(url);
}

const daysText = (l) => (l.grow_days <= 1 ? 'Same day' : `${l.grow_days} days`);
const rowHtml = (l, root, { showBand = false, num = true } = {}) => `<li class="lrow" data-id="${l.id}"${''}><a href="${root}${l.url}">${num ? `<span class="num">${l.n}</span>` : ''}<img src="${root}images/${l.id}.svg" alt="" width="160" height="100" loading="lazy"><span class="txt"><b>${esc(l.title)}</b><span class="sum">${esc(l.summary)}</span></span><span class="meta">${showBand ? `<span class="bandtag">${bandOf[l.band].name}</span>` : ''}<span>${topicOf[l.topic].name}</span><span>${l.minutes} min</span><span>${daysText(l)}</span></span><span class="mark" data-mark></span></a></li>`;

/* ---------- home ---------- */
page('', 'Microgreen Lessons: 100 STEM lessons from one small tray', (root) => `
<section class="hero"><div class="wrap"><h1>One tray of microgreens.<br>${lessons.length} STEM lessons.</h1>
<p class="lede">Sow on Monday, see roots by Wednesday, harvest the week after. Every lesson has steps you can teach from, a diagram, safety notes and sources.</p>
<p class="acts"><a class="btn" href="${root}grades/">Choose a grade</a> <a class="btn alt" href="${root}start/">Set up the kit</a></p></div>
<div class="wrap traywrap">${heroTray(root)}</div></section>
<section class="wrap block"><h2>Where to begin</h2><p class="note">Each grade has its own path, in the order you would teach it: before planting, planting, growing, harvest and beyond.</p>
<ol class="bandlist">${bands.map((b, i) => `<li><a href="${root}grades/${b.id}/">${stageArt[i]}<span><b>${b.name}</b><small>${b.ages}</small></span><span class="blurb">${b.blurb}</span></a></li>`).join('')}</ol></section>
<section class="wrap block"><h2>Or pick a topic</h2><ul class="topicgrid">${topics.map((t) => `<li><a href="${root}topics/${t.id}/">${topicIcon(t.id)}<span><b>${t.name}</b><small>${plural(lessons.filter((l) => l.topic === t.id).length, 'lesson')}</small></span></a></li>`).join('')}</ul></section>
<section class="reviewband"><div class="wrap"><div><h2>Reviewing these lessons?</h2><p>Go through them one at a time, mark each as ready or needing work, and leave notes. Your marks stay in this browser until you download them.</p></div><a class="btn" href="${root}review/" data-continue>Start reviewing</a></div></section>`);

/* ---------- grades ---------- */
const bandTabs = (root, on) => `<nav class="bandtabs" aria-label="Grades">${bands.map((b, i) => `<a href="${root}grades/${b.id}/"${b.id === on ? ' aria-current="page"' : ''}>${stageArt[i]}<span>${b.name}</span></a>`).join('')}</nav>`;
page('grades/', 'Choose a grade', (root) => `<div class="wrap pagehead"><h1>Choose a grade</h1><p class="lede">The lessons grow up with the students, from sorting seeds to modeling growth curves.</p></div>
<div class="wrap block"><ol class="bandlist">${bands.map((b, i) => `<li><a href="${root}grades/${b.id}/">${stageArt[i]}<span><b>${b.name}</b><small>${b.ages} · ${plural(inBand(b.id).length, 'lesson')}</small></span><span class="blurb">${b.blurb}</span></a></li>`).join('')}</ol></div>`, { active: 'grades/' });
for (const b of bands) page(`grades/${b.id}/`, `${b.name} lessons`, (root) => { const ls = inBand(b.id); return `${`<div class="wrap">${bandTabs(root, b.id)}</div>`}
<div class="wrap pagehead"><h1>${b.name}</h1><p class="lede">${b.ages}. ${b.blurb}</p><p class="note">Teach these in order across one or two trays, or pick what fits your week. <a href="${root}start/">Kit guide and planting times</a></p></div>
<div class="wrap path">${phases.filter((p) => ls.some((l) => l.phase === p.id)).map((p) => `<section class="phase"><header><h2>${p.name}</h2><p>${p.blurb}</p></header><ol class="lrows">${ls.filter((l) => l.phase === p.id).map((l) => rowHtml(l, root)).join('')}</ol></section>`).join('')}</div>`; }, { active: 'grades/', desc: `${b.name} STEM lessons on microgreens. ${b.blurb}` });

/* ---------- topics ---------- */
page('topics/', 'Topics', (root) => `<div class="wrap pagehead"><h1>Topics</h1><p class="lede">Follow one idea up through the grades.</p></div><div class="wrap block"><ul class="topicgrid big">${topics.map((t) => { const ls = lessons.filter((l) => l.topic === t.id); return `<li><a href="${root}topics/${t.id}/">${topicIcon(t.id)}<span><b>${t.name}</b><small>${plural(ls.length, 'lesson')}, ${bandOf[ls[0]?.band]?.name} to ${bandOf[ls.at(-1)?.band]?.name}</small></span></a></li>`; }).join('')}</ul></div>`, { active: 'topics/' });
for (const t of topics) page(`topics/${t.id}/`, t.name, (root) => { const ls = lessons.filter((l) => l.topic === t.id); return `<div class="wrap pagehead withicon">${topicIcon(t.id)}<div><h1>${t.name}</h1><p class="lede">${plural(ls.length, 'lesson')}, youngest to oldest.</p></div></div><div class="wrap path">${bands.filter((b) => ls.some((l) => l.band === b.id)).map((b) => `<section class="phase"><header><h2>${b.name}</h2><p>${b.ages}</p></header><ol class="lrows">${ls.filter((l) => l.band === b.id).map((l) => rowHtml(l, root, { num: false })).join('')}</ol></section>`).join('')}</div>`; }, { active: 'topics/' });

/* ---------- all lessons ---------- */
const seedNames = [...new Set(lessons.flatMap((l) => l.sel))].sort();
page('lessons/', 'All lessons', (root) => `<div class="wrap pagehead"><h1>All lessons</h1></div>
<div class="wrap"><form class="filters" role="search" onsubmit="return false"><label class="q">Search<input type="search" name="q" placeholder="roots, pH, bar graph, MS-LS1-5" autocomplete="off"></label>
<label>Grade<select name="band"><option value="">Any</option>${bands.map((b) => `<option value="${b.id}">${b.name}</option>`).join('')}</select></label>
<label>Topic<select name="topic"><option value="">Any</option>${topics.map((t) => `<option value="${t.id}">${t.name}</option>`).join('')}</select></label>
<label>Seed<select name="seed"><option value="">Any</option>${seedNames.map((s) => `<option>${s}</option>`).join('')}</select></label>
<label>Time needed<select name="days"><option value="">Any</option><option value="1">Same day</option><option value="7">Up to a week</option><option value="14">Up to two weeks</option></select></label></form>
<p class="found" aria-live="polite" data-found>${plural(lessons.length, 'lesson')}</p>
<ol class="lrows" data-filterable>${lessons.map((l) => rowHtml(l, root, { showBand: true, num: false }).replace('<li ', `<li data-band="${l.band}" data-topic="${l.topic}" data-days="${l.grow_days}" data-seeds="${l.sel.join("|")}" data-text="${esc([l.title, l.summary, l.question, l.standards.join(' '), l.standards.map((s) => STD[s]).join(' '), topicOf[l.topic].name, l.sel.join(' '), (l.rest.match(/\*\*[^*]+\*\*(?=:)/g) || []).join(' ').replace(/\*/g, '')].join(' ').toLowerCase())}" `)).join('')}</ol><p class="none" hidden data-none>No lessons match. <button type="button" data-clear>Clear the filters</button></p></div>`, { active: 'lessons/' });

/* ---------- lesson pages ---------- */
lessons.forEach((l, i) => {
  const prev = lessons[i - 1], next = lessons[i + 1], b = bandOf[l.band], t = topicOf[l.topic];
  page(l.url, l.title, (root) => {
    const { html, toc } = renderBody(`${l.intro}\n\n${l.rest}`, `${root}images/`);
    if (/\[\^[a-z]/.test(html)) throw new Error(`${l.id}: unresolved source marker`);
    return `<div class="wrap lesson">
<div class="crumb"><a href="${root}grades/${l.band}/">${b.name}</a><span class="bar" style="--p:${(l.n / l.of) * 100}%" role="img" aria-label="Lesson ${l.n} of ${l.of}"></span><span>Lesson ${l.n} of ${l.of}</span></div>
<header class="lhead"><h1>${esc(l.title)}</h1><p class="question">${esc(l.question)}</p>
<dl class="facts"><div><dt>Grades</dt><dd>${esc(l.grades)}</dd></div><div><dt>Class time</dt><dd>${l.minutes} min</dd></div><div><dt>Start to finish</dt><dd>${daysText(l)}</dd></div><div><dt>Topic</dt><dd><a href="${root}topics/${l.topic}/">${t.name}</a></dd></div>${l.sel.length ? `<div><dt>Seeds</dt><dd>${l.sel.join(', ')}</dd></div>` : ''}</dl></header>
<figure class="cover"><img src="${root}images/${l.id}.svg" alt="${esc(l.image_alt)}" width="960" height="600"></figure>
<div class="cols"><article class="prose">${html.replace('<p>', '<p class="intro">')}</article>
<aside><nav class="toc" aria-label="On this page"><h2>On this page</h2><ul>${toc.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ul></nav>
<section class="stds"><h2>Standards</h2><ul>${l.standards.map((s) => `<li><b>${s}</b> ${STD[s]}</li>`).join('')}</ul><p class="fine">Wording is shortened. Check your state's version.</p></section>
<p class="tools"><button type="button" data-print>Print lesson</button><a href="${REPO}/blob/HEAD/${l.file}">Markdown file</a></p></aside></div>
<nav class="pn" aria-label="Lessons">${prev ? `<a class="prev" href="${root}${prev.url}"><small>Previous${prev.band !== l.band ? `, ${bandOf[prev.band].name}` : ''}</small>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="next" href="${root}${next.url}"><small>Next${next.band !== l.band ? `, ${bandOf[next.band].name}` : ''}</small>${esc(next.title)}</a>` : '<span></span>'}</nav></div>
<form class="rbar" data-review="${l.id}" data-title="${esc(l.title)}" data-next="${next ? root + next.url : root + 'review/'}" aria-label="Review this lesson"><div class="wrap"><span class="rl">Review</span><button type="button" data-set="ok" aria-pressed="false">Ready</button><button type="button" data-set="fix" aria-pressed="false">Needs work</button><label><span class="vh">Notes</span><input type="text" placeholder="Add a note" data-note></label><a class="go" href="${next ? root + next.url : root + 'review/'}">Next lesson</a></div></form>`;
  }, { cls: 'has-rbar', desc: l.summary });
});

/* ---------- kit guide ---------- */
page('start/', 'Kit guide', (root) => { const src = readFileSync('lessons/start-here.md', 'utf8').replace(/^# .+\n/, ''); const { html, toc } = renderBody(src, `${root}images/`); return `<div class="wrap lesson guide"><header class="lhead"><h1>Start here: grow your first tray</h1></header><div class="cols"><article class="prose">${html.replace(/height="600" src="([^"]*guide)/, 'height="432" src="$1')}</article><aside><nav class="toc" aria-label="On this page"><h2>On this page</h2><ul>${toc.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ul></nav></aside></div></div>`; }, { active: 'start/' });

/* ---------- review ---------- */
const mini = JSON.stringify(lessons.map((l) => ({ id: l.id, t: l.title, b: bandOf[l.band].name, k: l.topic, u: l.url, f: l.file }))).replace(/</g, '\\u003c');
page('review/', 'Review', (root) => `<div class="wrap pagehead"><h1>Review</h1><p class="lede" data-summary>Mark a lesson and its seed sprouts here.</p>
<p class="acts"><a class="btn" href="${root}${lessons[0]?.url || ''}" data-continue>Start with lesson 1</a> <button class="btn alt" type="button" data-export="md">Download notes</button> <button class="btn alt" type="button" data-export="csv">Download spreadsheet</button></p></div>
<div class="wrap rtray">${bands.map((b) => `<section><h2>${b.name}</h2><ul>${inBand(b.id).map((l) => `<li><a href="${root}${l.url}" data-cell="${l.id}" title="${esc(l.title)}"><span class="vh">${esc(l.title)}</span>${svg(`<g class="s0">${D.seed(20, 38, 'radish', 0.8)}</g><g class="s1">${D.sprout(20, 48, { h: 22, leaf: 17 })}</g><g class="s2">${D.sprout(17, 48, { h: 30, pale: true, wilt: true, leaf: 16 })}</g>`, 40, 52)}</a></li>`).join('')}</ul></section>`).join('')}
<p class="key"><span>${svg(D.seed(20, 20, 'radish', 0.8), 40, 40)} Not reviewed</span><span>${svg(D.sprout(20, 40, { h: 20, leaf: 16 }), 40, 42)} Ready</span><span>${svg(D.sprout(15, 40, { h: 30, pale: true, wilt: true, leaf: 15 }), 40, 42)} Needs work</span></p></div>
<div class="wrap block"><h2>Notes</h2><div data-notes><p class="note">Nothing yet. Use the bar at the bottom of any lesson.</p></div><p><button type="button" class="link" data-reset hidden>Clear all my marks</button></p><p class="fine">Marks are saved in this browser only. Download them to share or to keep them safe.</p></div><script type="application/json" id="lessons">${mini}</script>`, { active: 'review/' });

/* ---------- sources ---------- */
page('sources/', 'Sources', (root) => { const use = {}; lessons.forEach((l) => l.used.forEach((k) => (use[k] ||= []).push(l))); const ks = Object.keys(S).filter((k) => use[k]).sort((a, b) => S[a].org.localeCompare(S[b].org) || S[a].title.localeCompare(S[b].title)); return `<div class="wrap pagehead"><h1>Sources</h1><p class="lede">${ks.length} sources, and the lessons that use each one.</p></div><div class="wrap block prose srcs"><ul>${ks.map((k) => `<li><p><a href="${esc(S[k].url)}">${esc(S[k].title)}</a><br><span>${S[k].author ? esc(S[k].author) + ' ' : ''}${esc(S[k].org)}${S[k].year ? `, ${S[k].year}` : ''}</span></p><details><summary>${plural(use[k].length, 'lesson')}</summary><ul>${use[k].map((l) => `<li><a href="${root}${l.url}">${esc(l.title)}</a> (${bandOf[l.band].name})</li>`).join('')}</ul></details></li>`).join('')}</ul></div>`; });
page('404.html', 'Page not found', (root) => `<div class="wrap pagehead"><h1>That page isn't here</h1><p class="lede">Try <a href="${root}lessons/">all lessons</a> or go <a href="${root}">home</a>.</p></div>`);

/* ---------- assets ---------- */
cpSync('lessons/images', 'dist/images', { recursive: true });
for (const f of readdirSync('site/assets')) cpSync(`site/assets/${f}`, `dist/assets/${f}`);
const F = (p, w) => `node_modules/@fontsource-variable/atkinson-hyperlegible-${p}/files/atkinson-hyperlegible-${p}-latin-wght-${w}.woff2`;
cpSync(F('next', 'normal'), 'dist/assets/next.woff2'); cpSync(F('next', 'italic'), 'dist/assets/next-italic.woff2');
writeFileSync('dist/assets/icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#E6F2DF"/>${D.sprout(32, 60, { h: 32, leaf: 26 })}</svg>`);
console.log(`${lessons.length} lessons, ${pages.length} pages`);
