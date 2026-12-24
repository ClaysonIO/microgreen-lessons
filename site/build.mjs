// Builds the static site into dist/. Usage: node site/build.mjs [--allow-missing]
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import footnote from 'markdown-it-footnote';
import * as D from '../art/draw.mjs';
import { checkStory } from './play/story.js';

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
  html = html.replace(/<ol start="(\d+)">/g, (_, n) => `<ol start="${n}" style="counter-reset:n ${n - 1}">`);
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

/* ---------- games and stories ---------- */
const play = J('data/play.json'), lessonOf = Object.fromEntries(lessons.map((l) => [l.id, l]));
const games = play.games.filter((g) => lessonOf[g.lesson]), stories = play.stories;
for (const g of games) { g.l = lessonOf[g.lesson]; g.url = `play/${g.id}/`; g.mins = Math.max(1, Math.round(g.seconds / 60)); if (g.seconds > 180) throw new Error(`${g.id}: a mini game must take under 3 minutes`); if (g.l.game) throw new Error(`${g.lesson} has two games`); g.l.game = g; if (!existsSync(`site/play/g-${g.id}.js`)) throw new Error(`Missing game: site/play/g-${g.id}.js`); }
for (const s of stories) {
  s.url = `play/${s.id}/`; s.ls = s.lessons.map((id) => lessonOf[id]).filter(Boolean); s.ls.forEach((l) => (l.stories ||= []).push(s));
  s.data = (await import(`./play/s-${s.id}.js`)).default(D);
  const bad = checkStory(s.data); if (bad.length) throw new Error(`Story ${s.id}:\n  ${bad.join('\n  ')}`);
  s.cover = `<svg viewBox="0 0 640 400" aria-hidden="true" focusable="false">${s.data.art[s.data.cover || s.data.nodes[s.data.start].art](structuredClone(s.data.state || {}))}</svg>`;
}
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

/** Each topic has one ground color, shared by its drawings, cards and lesson headers. */
const TINT = { seeds: '#F6EBD9', water: '#DFF0F8', engineering: '#ECEFEA', light: '#FFF3CF', structure: '#E6F2DF', data: '#E7EDF6', chemistry: '#F1E6F7', food: '#FBE6E1', earth: '#E4EEE0' };
const miniArt = [
  D.seed(36, 156, 'radish', 1.2),
  D.root(37, 142, 30, { w: 6 }) + D.seed(36, 136, 'radish', 1.2),
  D.sprout(28, 168, { stage: 2, h: 72 }),
  D.sprout(36, 168, { stage: 3, h: 100, leaf: 36 }),
  D.sprout(33, 168, { stage: 4, h: 128, leaf: 35 }),
];
const reviewArt = Array.from({ length: 11 }, (_, i) => (i < 6 ? D.sprout(24 + i * 37, 148, { stage: 3, h: 96 - i * 9 + ((i * 5) % 3) * 8, leaf: 38 - i * 2 }) : D.seed(24 + i * 37, 138, 'radish', 1, i * 40))).join('');
const playArt = D.box(20, 30, 250, 170, D.rect(120, 44, 12, 96, D.C.card) + D.rect(34, 120, 70, 10, D.C.card) + D.path('M250 44 L150 70 L150 150 L250 190Z', '#FFE27A', { op: 0.3 }) + D.path('M70 184 C70 150 150 160 160 110 C166 84 200 78 236 70', 'none', { stroke: '#7DB653', sw: 7 }) + D.seed(70, 180, 'pea', 0.6)) + D.rect(262, 52, 12, 40, '#FFE27A') + D.sun(350, 70, 24) + D.sprout(330, 200, { h: 70, leaf: 34 }) + D.sprout(380, 200, { h: 52, leaf: 28, lean: 6 });
const KITPIC = readdirSync('lessons/images').find((f) => f.includes('guide'));

/** The hero tray. Wide screens get one plant per lesson, each a link; phones get one plant per grade. */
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
    return `<div class="cellgrp" style="--w:${ls.length};--i:${bi * 12}"><svg class="full" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${plants}</svg><a class="rim" href="${root}lessons/?band=${b.id}">${svg(`<g class="gr">${miniArt[bi]}</g>`, 72, 170, 'mini')}<b>${b.name}</b><span>${plural(ls.length, 'lesson')}</span></a></div>`;
  }).join('')}<div class="tip" hidden></div></div>`;
}

/* ---------- page shell ---------- */
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist/assets', { recursive: true });
const pages = [];
const icon = (d) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const I = {
  home: icon('<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>'),
  lessons: icon('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  kit: icon('<path d="M3 15h18l-1.6 5H4.6z"/><path d="M12 15V8"/><path d="M12 9C8 9 6.500 7 6.500 4 10 4 12 5.500 12 9z"/><path d="M12 9c4 0 5.500-2 5.500-5C14 4 12 5.500 12 9z"/>'),
  story: icon('<path d="M12 6.500C10 5 7 4.500 4 5v13c3-.500 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.500-6 0-8 1.500z"/><path d="M12 6.500V19.500"/>'),
  play: icon('<circle cx="12" cy="12" r="8.500"/><path d="M10.200 8.600v6.800l5.300-3.400z"/>'),
  review: icon('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 12.200l2.500 2.500 4.700-5.200"/>'),
  search: icon('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>'),
  back: icon('<path d="M14.500 5.500L8 12l6.500 6.500"/>'), next: icon('<path d="M9.500 5.500L16 12l-6.500 6.500"/>'),
  ok: icon('<path d="M5 12.500l4.500 4.500L19 7.500"/>'), fix: icon('<path d="M12 6v7.500"/><path d="M12 18v.01"/>'),
  note: icon('<path d="M5 5h14v10.500h-7L8 19v-3.500H5z"/>'),
};
const FONTS = ['figtree', 'gabarito'];
function page(url, title, body, { cls = '', desc = '', active = '', play: isPlay = false } = {}) {
  const depth = url.split('/').filter(Boolean).length, root = url === '404.html' ? '/microgreen-lessons/' : '../'.repeat(depth) || './';
  const nav = [['', 'Home', I.home], ['lessons/', 'Lessons', I.lessons], ['play/', 'Play', I.play], ['start/', 'Kit guide', I.kit], ['review/', 'Review', I.review]];
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}${url ? ' · Microgreen Lessons' : ''}</title>
<meta name="description" content="${esc(desc || 'One hundred free STEM lessons built around growing microgreens, from Pre-K to grade 12.')}">
<meta name="color-scheme" content="light"><meta name="theme-color" content="#ffffff">
<link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
${FONTS.map((f) => `<link rel="preload" href="${root}assets/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${root}assets/site.css">${isPlay ? `<link rel="stylesheet" href="${root}assets/play.css">` : ''}</head>
<body class="${cls}" data-root="${root}">
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap"><a class="brand" href="${root}" aria-label="Microgreen Lessons, home">${svg(D.sprout(24, 46, { h: 24, leaf: 18 }), 48, 48)}<span>Microgreen Lessons</span></a>
<nav aria-label="Main">${nav.map(([u, n, ic]) => `<a href="${root}${u}"${active === u ? ' aria-current="page"' : ''}${u ? '' : ' class="home"'}>${ic}<span>${n}</span>${u === 'review/' ? '<i class="count" data-count hidden></i>' : ''}</a>`).join('')}</nav></div></header>
<main id="main">${typeof body === 'function' ? body(root) : body}</main>
<footer class="foot"><div class="wrap"><p>One hundred STEM lessons for growing kits.</p><p><a href="${root}sources/">Sources</a><a href="${REPO}">Files on GitHub</a></p></div></footer>
<script src="${root}assets/site.js" defer></script>${isPlay ? `<script type="module" src="${root}assets/play/boot.js"></script>` : ''}</body></html>`;
  const f = url.endsWith('.html') ? `dist/${url}` : `dist/${url}index.html`;
  mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, html); pages.push(url);
}

const daysText = (l) => (l.grow_days <= 1 ? 'Same day' : `${l.grow_days} days`);
const searchText = (l) => esc([l.title, l.summary, l.question, l.standards.join(' '), l.standards.map((s) => STD[s]).join(' '), topicOf[l.topic].name, l.sel.join(' '), (l.rest.match(/\*\*[^*]+\*\*(?=:)/g) || []).join(' ').replace(/\*/g, '')].join(' ').toLowerCase());
const card = (l, root) => `<li class="card" data-id="${l.id}" data-band="${l.band}" data-topic="${l.topic}" data-days="${l.grow_days}" data-seeds="${l.sel.join('|')}" data-text="${searchText(l)}"><a href="${root}${l.url}"><span class="pic"><img src="${root}images/${l.id}.svg" alt="" width="960" height="600" loading="lazy" decoding="async"><i data-mark></i></span><b>${esc(l.title)}</b><span class="sum">${esc(l.summary)}</span><span class="meta"><span>${l.minutes} min</span><span>${daysText(l)}</span>${l.game ? '<span class="tag">Game</span>' : ''}</span></a></li>`;
const tint = (t) => `--tint:${TINT[t]}`;

/* ---------- home ---------- */
page('', 'Microgreen Lessons: 100 STEM lessons from one small tray', (root) => `
<section class="hero"><div class="wrap"><h1><span>One tray of microgreens.</span> <span>${lessons.length} STEM lessons.</span></h1>
<p class="lede">Hands-on science, math and engineering for Pre-K to grade 12, ready to teach.</p>
<form class="find" action="${root}lessons/" role="search"><label class="vh" for="home-q">Search lessons</label>${I.search}<input id="home-q" type="search" name="q" placeholder="Try roots, pH or bar graph" autocomplete="off"><button class="btn">Search</button></form>
<p class="pick">Or pick a grade</p></div>
${heroTray(root)}</section>
<section class="wrap block"><h2>Explore by topic</h2><ul class="topics">${topics.map((t) => `<li><a href="${root}lessons/?topic=${t.id}" style="${tint(t.id)}">${topicIcon(t.id)}<b>${t.name}</b><small>${plural(lessons.filter((l) => l.topic === t.id).length, 'lesson')}</small></a></li>`).join('')}</ul></section>
<section class="wrap block"><a class="panel playpanel" href="${root}play/"><div><h2>Play to learn</h2><p>${plural(games.length, 'mini game')} that each teach one idea in under three minutes, and ${plural(stories.length, 'story adventure')} where students choose what happens.</p><span class="btn">Open the games</span></div>${svg(playArt, 420, 200, 'playart')}</a></section>
<section class="wrap block duo"><a class="panel kit" href="${root}start/"><h2>Grow your first tray</h2><p>What to buy, how to plant it, and when each seed is ready to cut.</p><span class="btn">Open the kit guide</span><img src="${root}images/${KITPIC}" alt="" width="960" height="600" loading="lazy"></a>
<a class="panel rev" href="${root}review/" data-continue><h2>Review the lessons</h2><p>Mark each one as ready or needing work. Every mark sprouts a seed.</p><span class="btn">Start reviewing</span>${svg(reviewArt, 420, 150, 'revart')}</a></section>`, { cls: 'is-home' });

/* ---------- lesson library ---------- */
const seedNames = [...new Set(lessons.flatMap((l) => l.sel))].sort();
page('lessons/', 'Lessons', (root) => `<div class="wrap libhead"><h1>Lessons</h1><p class="found" aria-live="polite" data-found>${plural(lessons.length, 'lesson')}</p></div>
<form class="filters" role="search" onsubmit="return false"><div class="wrap"><label class="find"><span class="vh">Search lessons</span>${I.search}<input type="search" name="q" placeholder="Search lessons" autocomplete="off"></label>
<fieldset class="seg"><legend class="vh">Grade</legend>${[{ id: '', name: 'All' }, ...bands].map((b) => `<label><input type="radio" name="band" value="${b.id}"${b.id ? '' : ' checked'}><span>${b.name}</span></label>`).join('')}</fieldset>
<div class="picks"><select name="topic" aria-label="Topic"><option value="">Any topic</option>${topics.map((t) => `<option value="${t.id}">${t.name}</option>`).join('')}</select>
<select name="seed" aria-label="Seed"><option value="">Any seed</option>${seedNames.map((s) => `<option value="${esc(s)}">${s[0].toUpperCase()}${s.slice(1)}</option>`).join('')}</select>
<select name="days" aria-label="Time needed"><option value="">Any time</option><option value="1">Same day</option><option value="7">Up to a week</option><option value="14">Up to two weeks</option></select>
<button type="button" class="clear" data-clear hidden>Clear</button></div></div></form>
<div class="wrap library" data-library>${bands.map((b, i) => `<section class="grade" id="${b.id}"><header>${stageArt[i]}<div><h2>${b.name}</h2><p>${b.ages}. ${b.blurb}</p></div></header>${phases.map((p) => [p, inBand(b.id).filter((l) => l.phase === p.id)]).filter(([, ls]) => ls.length).map(([p, ls]) => `<section class="phase"><h3>${p.name} <span>${p.blurb}</span></h3><ol class="cards">${ls.map((l) => card(l, root)).join('')}</ol></section>`).join('')}</section>`).join('')}
<p class="none" hidden data-none>No lessons match those filters. <button type="button" class="link" data-clear>Clear them</button></p></div>`, { active: 'lessons/', cls: 'is-library' });

/* ---------- lesson pages ---------- */
const tocNav = (toc) => `<nav class="toc" aria-label="On this page"><ul>${toc.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ul></nav>`;
lessons.forEach((l, i) => {
  const prev = lessons[i - 1], next = lessons[i + 1], b = bandOf[l.band], t = topicOf[l.topic];
  page(l.url, l.title, (root) => {
    const r = renderBody(`${l.intro}\n\n${l.rest}`, `${root}images/`), toc = r.toc;
    const extras = [l.game && `<a class="playcard" href="${root}${l.game.url}">${I.play}<span><small>Mini game, about ${l.game.mins} min</small><b>${esc(l.game.title)}</b><span>${esc(l.game.use)}</span></span><span class="btn">Play</span></a>`, ...(l.stories || []).map((s) => `<a class="playcard" href="${root}${s.url}">${I.story}<span><small>Story adventure, about ${s.minutes} min</small><b>${esc(s.title)}</b><span>${esc(s.blurb)}</span></span><span class="btn alt">Read</span></a>`)].filter(Boolean);
    const html = extras.length ? r.html.replace('<section class="sec', `<aside class="plays" aria-label="Games and stories for this lesson">${extras.join('')}</aside><section class="sec`) : r.html;
    if (/\[\^[a-z]/.test(html)) throw new Error(`${l.id}: unresolved source marker`);
    toc.push(['standards', 'Standards']);
    const sheet = `assets/${l.id}-worksheet.html`;
    const worksheet = existsSync(`site/${sheet}`)
      ? `<p class="tools"><a class="btn alt" href="${root}${sheet}">Printable student worksheet</a></p>`
      : '';
    const after = next ? root + next.url : `${root}review/`;
    return `<header class="lhead" style="${tint(l.topic)}"><div class="wrap"><div class="ltext"><p class="crumb"><a href="${root}lessons/?band=${l.band}">${I.back}${b.name} lessons</a><span>${l.n} of ${l.of}</span></p>
<h1>${esc(l.title)}</h1><p class="question">${esc(l.question)}</p>
<dl class="facts"><div><dt>Class time</dt><dd>${l.minutes} min</dd></div><div><dt>Start to finish</dt><dd>${daysText(l)}</dd></div><div><dt>Grades</dt><dd>${esc(l.grades)}</dd></div>${l.sel.length ? `<div><dt>Seeds</dt><dd>${l.sel.join(', ')}</dd></div>` : ''}<div><dt>Topic</dt><dd><a href="${root}lessons/?topic=${l.topic}">${t.name}</a></dd></div></dl></div>
<img class="cover" src="${root}images/${l.id}.svg" alt="${esc(l.image_alt)}" width="960" height="600"></div></header>
<div class="wrap cols">${tocNav(toc)}<article class="prose" style="${tint(l.topic)}">${worksheet}${html.replace('<p>', '<p class="intro">')}
<section class="sec" id="standards"><h2>Standards</h2><ul class="stds">${l.standards.map((s) => `<li><b>${s}</b> ${STD[s]}</li>`).join('')}</ul><p class="fine">Wording is shortened. Check your state's version.</p></section>
<p class="tools"><button type="button" class="btn alt" data-print>Print lesson</button><a class="btn alt" href="${REPO}/blob/HEAD/${l.file}">Markdown file</a></p>
<nav class="pn" aria-label="Lessons">${prev ? `<a class="prev" href="${root}${prev.url}"><small>Previous${prev.band !== l.band ? `, ${bandOf[prev.band].name}` : ''}</small>${esc(prev.title)}</a>` : ''}${next ? `<a class="next" href="${root}${next.url}"><small>Next${next.band !== l.band ? `, ${bandOf[next.band].name}` : ''}</small>${esc(next.title)}</a>` : ''}</nav></article></div>
<form class="rbar" data-review="${l.id}" aria-label="Review this lesson"><button type="button" data-set="ok" aria-pressed="false">${I.ok}Ready</button><button type="button" data-set="fix" aria-pressed="false">${I.fix}Needs work</button><button type="button" class="nb" data-open aria-expanded="false" aria-label="Note" aria-controls="note">${I.note}</button><label><span class="vh">Note</span><input id="note" type="text" placeholder="Add a note" autocomplete="off" data-note></label><a class="go" href="${after}">Next${I.next}</a></form>`;
  }, { cls: 'has-rbar', desc: l.summary });
});

/* ---------- play ---------- */
const gcard = (g, root) => `<li class="card"><a href="${root}${g.url}"><span class="pic"><img src="${root}images/${g.l.id}.svg" alt="" width="960" height="600" loading="lazy" decoding="async"><i class="pgo">${I.play}</i></span><b>${esc(g.title)}</b><span class="sum">${esc(g.principle)}</span><span class="meta"><span>${bandOf[g.l.band].name}</span><span>About ${g.mins} min</span></span></a></li>`;
page('play/', 'Play', (root) => `<div class="wrap pagehead"><h1>Play</h1><p class="lede">Short games and stories that go with the lessons. Each one teaches a single idea and works on a phone, a laptop or the classroom screen.</p></div>
<section class="wrap block"><h2>Mini games</h2><p class="lede sub">Under three minutes each. Play one before or after its lesson.</p><ol class="cards">${games.map((g) => gcard(g, root)).join('')}</ol></section>
<section class="wrap block"><h2>Story adventures</h2><p class="lede sub">Read alone or aloud. The reader makes the choices, and the science decides what happens next.</p><ol class="tales">${stories.map((s) => `<li><a href="${root}${s.url}" style="--tint:${s.tint}">${s.cover}<span><b>${esc(s.title)}</b><span class="sum">${esc(s.blurb)}</span><span class="meta"><span>${esc(s.grades)}</span><span>About ${s.minutes} min</span></span></span></a></li>`).join('')}</ol></section>
<div class="wrap"><p class="fine">The games are models. They are quicker and tidier than real plants, and each one says what it leaves out. Nothing you do in them is saved or sent anywhere.</p></div>`, { active: 'play/', desc: 'Ten mini games and three story adventures that go with the microgreen lessons.' });
for (const g of games) {
  const l = g.l;
  page(g.url, g.title, (root) => `<header class="lhead ghead" style="${tint(l.topic)}"><div class="wrap"><p class="crumb"><a href="${root}play/">${I.back}All games</a><span>${bandOf[l.band].name}, about ${g.mins} min</span></p><h1>${esc(g.title)}</h1></div></header>
<div class="wrap"><div class="game" style="${tint(l.topic)}" data-game="${g.id}" data-principle="${esc(g.principle)}" data-lesson="${root}${l.url}"><div class="g-intro"><p class="g-goal">${esc(g.goal)}</p><button class="btn" type="button" disabled>Start</button><noscript><p>This game needs JavaScript.</p></noscript></div></div>
<section class="gnotes"><div><h2>For teachers</h2><dl><div><dt>The idea</dt><dd>${esc(g.principle)}</dd></div><div><dt>When to play</dt><dd>${esc(g.use)}</dd></div><div><dt>What the game leaves out</dt><dd>${esc(g.model)}</dd></div></dl></div>
<a class="lcard" href="${root}${l.url}" style="${tint(l.topic)}"><img src="${root}images/${l.id}.svg" alt="" width="960" height="600" loading="lazy"><span><small>The lesson</small><b>${esc(l.title)}</b><span>${esc(l.summary)}</span></span></a></section></div>`, { active: 'play/', play: true, desc: `${g.goal} A mini game for the lesson ${l.title}.` });
}
for (const s of stories) {
  const map = JSON.stringify(Object.fromEntries(s.ls.map((l) => [l.id, { t: l.title, u: `../../${l.url}` }])));
  page(s.url, s.title, (root) => `<header class="lhead ghead" style="--tint:${s.tint}"><div class="wrap"><p class="crumb"><a href="${root}play/">${I.back}All games</a><span>${esc(s.grades)}, about ${s.minutes} min</span></p><h1>${esc(s.title)}</h1></div></header>
<div class="wrap"><div class="story${s.data.big ? ' big' : ''}" style="--tint:${s.tint}" data-story="${s.id}" data-lessons="${esc(map)}"><div class="s-intro">${s.cover}<div><p class="g-goal">${esc(s.blurb)}</p>${s.data.note ? `<p>${esc(s.data.note)}</p>` : ''}<button class="btn" type="button" disabled>Begin</button><noscript><p>This story needs JavaScript.</p></noscript></div></div></div>
<section class="gnotes"><div><h2>For teachers</h2><p>${esc(s.data.teach)}</p><h3>Lessons behind the story</h3><ul>${s.ls.map((l) => `<li><a href="${root}${l.url}">${esc(l.title)}</a> (${bandOf[l.band].name})</li>`).join('')}</ul></div></section></div>`, { active: 'play/', play: true, desc: s.blurb });
}

/* ---------- kit guide ---------- */
page('start/', 'Kit guide', (root) => { const src = readFileSync('lessons/start-here.md', 'utf8').replace(/^# .+\n/, ''); const { html, toc } = renderBody(src, `${root}images/`); return `<div class="wrap pagehead"><h1>Grow your first tray</h1></div><div class="wrap cols guide">${tocNav(toc)}<article class="prose" style="--tint:#E6F2DF">${html.replace('<p>', '<p class="intro">').replace(/height="600" src="([^"]*guide)/, 'height="432" src="$1')}</article></div>`; }, { active: 'start/' });

/* ---------- review ---------- */
const mini = JSON.stringify(lessons.map((l) => ({ id: l.id, t: l.title, b: bandOf[l.band].name, k: l.topic, u: l.url, f: l.file }))).replace(/</g, '\\u003c');
page('review/', 'Review', (root) => `<div class="wrap pagehead"><h1>Review</h1><p class="lede" data-summary>Open a lesson, mark it, and its seed sprouts here.</p>
<div class="meter" aria-hidden="true"><i data-m="ok"></i><i data-m="fix"></i></div>
<p class="acts"><a class="btn" href="${root}${lessons[0]?.url || ''}" data-continue>Start with lesson 1</a><button class="btn alt" type="button" data-export="md" hidden>Download notes</button><button class="btn alt" type="button" data-export="csv" hidden>Download spreadsheet</button></p></div>
<div class="wrap rtray">${bands.map((b) => `<section><h2>${b.name}</h2><ul>${inBand(b.id).map((l) => `<li><a href="${root}${l.url}" data-cell="${l.id}" title="${esc(l.title)}"><span class="vh">${esc(l.title)}</span>${svg(`<g class="s0">${D.seed(20, 38, 'radish', 0.8)}</g><g class="s1">${D.sprout(20, 48, { h: 22, leaf: 17 })}</g><g class="s2">${D.sprout(17, 48, { h: 30, wilt: true, leaf: 16 })}</g>`, 40, 52)}</a></li>`).join('')}</ul></section>`).join('')}
<p class="key"><span>${svg(D.seed(20, 20, 'radish', 0.8), 40, 40)} Not reviewed</span><span>${svg(D.sprout(20, 40, { h: 20, leaf: 16 }), 40, 42)} Ready</span><span>${svg(D.sprout(15, 40, { h: 30, wilt: true, leaf: 15 }), 40, 42)} Needs work</span></p></div>
<div class="wrap block" data-notesec hidden><h2>Marks and notes</h2><div data-notes></div><p><button type="button" class="link" data-reset>Clear all my marks</button></p></div><div class="wrap"><p class="fine">Marks are saved in this browser only. Download them to share or keep.</p></div><script type="application/json" id="lessons">${mini}</script>`, { active: 'review/' });

/* ---------- sources ---------- */
page('sources/', 'Sources', (root) => { const use = {}; lessons.forEach((l) => l.used.forEach((k) => (use[k] ||= []).push(l))); const ks = Object.keys(S).filter((k) => use[k]).sort((a, b) => S[a].org.localeCompare(S[b].org) || S[a].title.localeCompare(S[b].title)); return `<div class="wrap pagehead"><h1>Sources</h1><p class="lede">${ks.length} sources, and the lessons that use each one.</p></div><div class="wrap srcs"><ul>${ks.map((k) => `<li><p><a href="${esc(S[k].url)}">${esc(S[k].title)}</a><br><span>${S[k].author ? esc(S[k].author) + ' ' : ''}${esc(S[k].org)}${S[k].year ? `, ${S[k].year}` : ''}</span></p><details><summary>${plural(use[k].length, 'lesson')}</summary><ul>${use[k].map((l) => `<li><a href="${root}${l.url}">${esc(l.title)}</a> (${bandOf[l.band].name})</li>`).join('')}</ul></details></li>`).join('')}</ul></div>`; });
page('404.html', 'Page not found', (root) => `<div class="wrap pagehead"><h1>That page isn't here</h1><p class="lede">Try <a href="${root}lessons/">the lessons</a> or go <a href="${root}">home</a>.</p></div>`);

/* ---------- assets ---------- */
cpSync('lessons/images', 'dist/images', { recursive: true });
for (const f of readdirSync('site/assets')) cpSync(`site/assets/${f}`, `dist/assets/${f}`);
cpSync('site/play', 'dist/assets/play', { recursive: true }); cpSync('art/draw.mjs', 'dist/assets/play/draw.js');
for (const f of FONTS) cpSync(`node_modules/@fontsource-variable/${f}/files/${f}-latin-wght-normal.woff2`, `dist/assets/${f}.woff2`);
cpSync('node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-italic.woff2', 'dist/assets/figtree-italic.woff2');
writeFileSync('dist/assets/icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#FFDCE6"/>${D.sprout(32, 60, { h: 32, leaf: 26 })}</svg>`);
console.log(`${lessons.length} lessons, ${games.length} games, ${stories.length} stories, ${pages.length} pages`);
