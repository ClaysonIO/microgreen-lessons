// Renders every scene in art/scenes/*.mjs to lessons/images/<id>.svg
// Usage: node art/build.mjs [ids]   (ids: prefix, list a,b or range a..b)
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { pick } from '../tools/pick.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '../lessons/images');
mkdirSync(out, { recursive: true });
const want = pick(process.argv[2]); let n = 0;
for (const f of readdirSync(path.join(here, 'scenes')).filter((f) => f.endsWith('.mjs')).sort()) {
  let scenes; try { scenes = (await import(path.join(here, 'scenes', f))).default; } catch (e) { console.error(`${f}: ${e.stack.split('\n').slice(0, 4).join('\n')}`); process.exitCode = 1; continue; }
  for (const [id, svg] of Object.entries(scenes)) if (want(id)) { writeFileSync(path.join(out, id + '.svg'), typeof svg === 'function' ? svg() : svg); n++; }
}
console.log(`${n} images written`);
