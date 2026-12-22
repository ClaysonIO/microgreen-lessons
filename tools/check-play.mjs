// Opens every game and story in Chromium at phone and desktop widths, starts it, and reports script errors,
// sideways scrolling and controls that are too small to tap. Needs `npm run build` and `npm run serve` first.
// Usage: node tools/check-play.mjs [id] [folder for screenshots]
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const only = process.argv[2] || '', out = process.argv[3] || '', base = `http://localhost:${process.env.PORT || 4173}/microgreen-lessons/play/`;
const play = JSON.parse(readFileSync('data/play.json', 'utf8'));
const ids = [...play.games.map((g) => [g.id, '.g-stage']), ...play.stories.map((s) => [s.id, '.s-page'])].filter(([id]) => !only || id === only);
if (out) mkdirSync(out, { recursive: true });
const b = await chromium.launch(); let bad = 0;
for (const [id, stage] of ids) for (const w of [380, 1280]) {
  const p = await b.newPage({ viewport: { width: w, height: w < 600 ? 760 : 800 } }), errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto(`${base}${id}/`); await p.click('.g-intro button, .s-intro button'); await p.waitForTimeout(900);
  const r = await p.evaluate((sel) => {
    const st = document.querySelector(sel), small = [...st.querySelectorAll('button, input, select, a')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.height < 40 || b.width < 40) && !e.closest('.s-tools'); }).length;
    return { shown: !st.hidden, wide: document.documentElement.scrollWidth - innerWidth, small, h: Math.round(st.getBoundingClientRect().height) };
  }, stage);
  const issues = [...errs, !r.shown && 'did not start', r.wide > 1 && `scrolls sideways by ${r.wide}px`, r.small && `${r.small} controls under 40px`].filter(Boolean);
  if (out) await p.screenshot({ path: `${out}/${id}-${w}.png`, fullPage: true });
  console.log(`${issues.length ? 'FAIL' : 'ok  '} ${id} at ${w}px${issues.length ? ': ' + issues.join('; ') : ''}`); bad += issues.length; await p.close();
}
await b.close(); process.exitCode = bad ? 1 : 0;
