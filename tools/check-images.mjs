// Renders lesson SVGs in Chromium, flags text that is clipped, tiny or overlapping, and writes contact sheets.
// Usage: node tools/check-images.mjs [idPrefix] [outDir]
import { createRequire } from 'node:module';
import { pick } from './pick.mjs';
import { readdirSync, readFileSync, mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const pre = process.argv[2] || '', out = process.argv[3] || '/tmp/sheets'; mkdirSync(out, { recursive: true });
const files = readdirSync('lessons/images').filter((f) => f.endsWith('.svg') && pick(pre)(f.replace('.svg', ''))).sort();
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 700 } });
let bad = 0;
for (const f of files) {
  await p.setContent(`<body style="margin:0">${readFileSync('lessons/images/' + f, 'utf8')}`);
  const issues = await p.evaluate(() => {
    const s = document.querySelector('svg'), vb = s.viewBox.baseVal, o = s.getBoundingClientRect(), r = [];
    const t = [...s.querySelectorAll('text')].flatMap((e) => { const ts = [...e.querySelectorAll('tspan')]; return (ts.length ? ts : [e]).map((n) => { const rg = document.createRange(); rg.selectNodeContents(n); const q = rg.getBoundingClientRect(); return { s: n.textContent, x: q.x - o.x, y: q.y - o.y + q.height * 0.16, w: q.width, h: q.height * 0.68, f: Math.min(q.height, q.width + 99), e, fs: +e.getAttribute('font-size') }; }); });
    for (const a of t) { if (a.x < 4 || a.y < 2 || a.x + a.w > vb.width - 4 || a.y + a.h > vb.height - 2) r.push(`clipped: "${a.s}"`); if (a.fs < 16) r.push(`tiny (${a.fs}): "${a.s}"`); }
    for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) { const a = t[i], c = t[j]; if (Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x) > 2 && Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y) > 2) r.push(`overlap: "${a.s}" / "${c.s}"`); }
    for (const a of t) { let cov = 0; const N = 7; for (let k = 0; k < N; k++) { const el = document.elementFromPoint(a.x + o.x + a.w * (k + 0.5) / N, a.y + o.y + a.h * 0.55); if (el && !el.closest('text') && (a.e.compareDocumentPosition(el) & 4)) cov++; } if (cov) r.push(`covered by a later shape: "${a.s}"`); }
    if (/NaN|undefined/.test(s.outerHTML)) r.push('contains NaN/undefined');
    return r;
  });
  if (issues.length) { bad++; console.log(f + '\n  ' + issues.join('\n  ')); }
}
for (let i = 0; i < files.length; i += 6) {
  await p.setViewportSize({ width: 1500, height: 900 });
  await p.setContent(`<body style="margin:8px;font:16px sans-serif;display:grid;grid-template-columns:1fr 1fr;gap:10px;align-content:start">${files.slice(i, i + 6).map((f) => `<div>${f}<br><img style="width:100%" src="data:image/svg+xml;base64,${readFileSync('lessons/images/' + f).toString('base64')}"></div>`).join('')}`);
  await p.waitForTimeout(150);
  const n = `${out}/sheet-${(pre || 'all').replace(/\W+/g, '_')}-${String(i / 6 + 1).padStart(2, '0')}.png`; await p.screenshot({ path: n, fullPage: true }); console.log(n);
}
await b.close(); console.log(`${files.length} checked, ${bad} with issues`); process.exitCode = bad ? 1 : 0;
