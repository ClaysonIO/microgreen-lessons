// Serves dist/ at http://localhost:4173/microgreen-lessons/ , the same path GitHub Pages uses.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const B = '/microgreen-lessons/', port = process.env.PORT || 4173;
createServer(async (q, r) => {
  let u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (!u.startsWith(B)) { r.writeHead(302, { location: B }); return r.end(); }
  let f = path.join('dist', path.normalize('/' + u.slice(B.length))); if (u.endsWith('/')) f = path.join(f, 'index.html');
  try { const d = await readFile(f); r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404, { 'content-type': 'text/html' }); r.end(await readFile('dist/404.html').catch(() => 'not found')); }
}).listen(port, () => console.log(`http://localhost:${port}${B}`));
