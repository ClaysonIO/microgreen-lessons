// Requests every URL in data/sources.json. Exits 1 only for links that are clearly gone (404, 410, no such host).
// Sites that refuse automated requests are listed so a person can open them.
import { readFileSync, appendFileSync } from 'node:fs';
const S = JSON.parse(readFileSync('data/sources.json', 'utf8')), rows = [];
const get = async (url) => { const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(30000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; lesson-link-check/1.0)', accept: 'text/html,application/pdf,*/*' } }); const html = /html/.test(r.headers.get('content-type') || '') ? await r.text() : (await r.body?.cancel(), ''); return { status: r.status, final: r.url, title: (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '').replace(/\s+/g, ' ').trim().slice(0, 110) }; };
const q = Object.entries(S);
await Promise.all(Array.from({ length: 8 }, async () => { for (let e; (e = q.shift()); ) { const [k, s] = e; let r; for (let i = 0; i < 2; i++) { try { r = await get(s.url); if (r.status < 500) break; } catch (x) { r = { status: x.cause?.code || x.name, title: '' }; } await new Promise((f) => setTimeout(f, 1500)); } const kind = r.status >= 200 && r.status < 300 ? 'ok' : [404, 410, 'ENOTFOUND'].includes(r.status) ? 'DEAD' : 'refused'; rows.push({ k, kind, ...r, url: s.url, want: s.title }); } }));
rows.sort((a, b) => a.kind.localeCompare(b.kind) || a.k.localeCompare(b.k));
for (const r of rows) console.log(`${r.kind.padEnd(8)}${String(r.status).padEnd(10)}${r.k.padEnd(18)}${r.url}${r.final && r.final !== r.url ? `\n${' '.repeat(36)}-> ${r.final}` : ''}${r.title ? `\n${' '.repeat(36)}page title: ${r.title}` : ''}`);
const n = (k) => rows.filter((r) => r.kind === k).length, sum = `${n('ok')} open, ${n('refused')} refuse automated checks, ${n('DEAD')} dead`;
console.log('\n' + sum);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Source links\n\n${sum}\n\n| Result | Source | URL |\n| --- | --- | --- |\n${rows.filter((r) => r.kind !== 'ok').map((r) => `| ${r.kind} ${r.status} | ${r.k} | ${r.url} |`).join('\n')}\n`);
process.exitCode = n('DEAD') ? 1 : 0;
