// Validates every lesson and regenerates its "Learn more" and "Sources" sections from data/sources.json.
// Usage: node tools/finalize.mjs [--check] [idPrefix]    (--check validates without writing)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { pick } from './pick.mjs';
import matter from 'gray-matter';
const args = process.argv.slice(2), check = args.includes('--check'), pre = args.find((a) => !a.startsWith('--')) || '';
const J = (f) => JSON.parse(readFileSync(f, 'utf8'));
const S = J('data/sources.json'), cur = J('data/curriculum.json'), STD = J('data/standards.json');
const H = ['Learning goals', 'Words to know', 'Materials', 'Before class', 'Steps', 'What is happening', 'Record and discuss', 'Check for understanding', 'Adapt it', 'Safety'];
const RANGE = { 'pre-k': [320, 750], 'k-2': [450, 950], '3-5': [580, 1200], '6-8': [680, 1450], '9-12': [800, 1900] };
export const cite = (s) => `${s.author ? s.author.replace(/\.$/, '') + '. ' : ''}${s.org}. “${s.title}.”${s.year ? ` ${s.year}.` : ''} <${s.url}>`;
const AUTO = '<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->';
let errs = 0, n = 0; const words = {};
for (const L of cur.lessons.filter((l) => pick(pre)(l.id))) {
  const e = []; if (!existsSync(L.file)) { console.log(`${L.id}: MISSING ${L.file}`); errs++; continue; }
  n++; const raw = readFileSync(L.file, 'utf8'); let m; try { m = matter(raw, {}); } catch (x) { console.log(`${L.id}: bad front matter: ${x.message}`); errs++; continue; }
  const d = m.data;
  for (const k of ['id', 'title', 'topic', 'phase']) if (d[k] !== L[k]) e.push(`front matter ${k} is "${d[k]}", expected "${L[k]}"`);
  if (d.grade_band !== L.band) e.push(`grade_band is "${d.grade_band}", expected "${L.band}"`);
  for (const k of ['grades', 'minutes', 'grow_days', 'summary', 'question', 'seeds', 'standards', 'image', 'image_alt', 'learn_more']) if (d[k] === undefined || d[k] === '') e.push(`missing front matter: ${k}`);
  if (String(d.summary || '').length > 170) e.push('summary over 170 characters');
  for (const s of d.standards || []) if (!STD[s]) e.push(`unknown standard ${s}`);
  let body = m.content.split(/\n## Learn more\n/)[0].trimEnd();
  const heads = [...body.matchAll(/^## (.+)$/gm)].map((x) => x[1]);
  if (heads.join('|') !== H.join('|')) e.push(`headings must be exactly: ${H.join(', ')}\n    found: ${heads.join(', ')}`);
  if (!body.trimStart().startsWith(`# ${L.title}\n`)) e.push(`body must start with "# ${L.title}"`);
  const imgs = [...body.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)];
  if (!imgs.length || imgs[0][2] !== `../images/${L.id}.svg`) e.push(`first image must be ../images/${L.id}.svg`);
  for (const [, alt, src] of imgs) { if (alt.length < 20) e.push(`alt text too short for ${src}`); if (!existsSync('lessons/' + src.replace('../', ''))) e.push(`image not found: ${src}`); }
  if (/https?:\/\//.test(body)) e.push('raw URL in body: cite with [^key] instead');
  const keys = [...new Set([...body.matchAll(/\[\^([a-z0-9-]+)\]/g)].map((x) => x[1]))];
  if (keys.length < 2) e.push('cite at least 2 sources in the text');
  for (const k of [...keys, ...(d.learn_more || [])]) if (!S[k]) e.push(`unknown source key: ${k}`);
  if ((d.learn_more || []).length < 2) e.push('learn_more needs at least 2 keys');
  if (!/^\|/m.test(body)) e.push('needs a data-recording or reference table');
  const w = body.replace(/<!--.*?-->/gs, '').split(/\s+/).length; words[L.band] = (words[L.band] || 0) + w; const [lo, hi] = RANGE[L.band]; if (w < lo || w > hi) e.push(`${w} words, expected ${lo}-${hi}`);
  if (e.length) { errs += e.length; console.log(`${L.id} ${L.title}\n  - ${e.join('\n  - ')}`); }
  else if (!check) {
    const lm = d.learn_more.map((k) => `- [${S[k].title}](${S[k].url}) (${S[k].org})`).join('\n');
    const src = keys.map((k) => `[^${k}]: ${cite(S[k])}`).join('\n');
    const fm = raw.match(/^---\n[\s\S]*?\n---\n/)[0];
    writeFileSync(L.file, `${fm}\n${body.trimStart()}\n\n## Learn more\n\n${AUTO}\n\n${lm}\n\n## Sources\n\n${src}\n`);
  }
}
console.log(`${n} lessons read, ${errs} problems, words by band: ${JSON.stringify(words)}`);
process.exitCode = errs ? 1 : 0;
