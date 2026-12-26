import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const outDir = resolve(process.cwd(), 'out');
const port = Number(process.env.PORT || 4174);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function resolveFile(urlPath) {
  const clean = urlPath.split('?')[0].replace(/^\/+/, '');
  const candidates = [
    join(outDir, clean || 'index.html'),
    join(outDir, `${clean}.html`),
    join(outDir, clean, 'index.html'),
  ];
  for (const candidate of candidates) {
    if (!candidate.startsWith(outDir)) continue;
    try {
      if (statSync(candidate).isFile()) return candidate;
    } catch {
      // try next candidate
    }
  }
  return null;
}

createServer((req, res) => {
  const filePath = resolveFile(req.url || '/');
  if (!filePath) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  const type = MIME[extname(filePath)] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': type });
  res.end(readFileSync(filePath));
}).listen(port, '127.0.0.1', () => {
  console.log(`Serving Next.js export on http://127.0.0.1:${port}`);
});
