import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = path.join(process.cwd(), 'dist-pages');
const PORT = Number(process.env.PORT || 3000);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

if (!fs.existsSync(ROOT_DIR)) {
  console.error('dist-pages/ not found. Run "pnpm build:pages" first.');
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const rawUrl = (req.url || '/').split('?')[0];
  let safePath;
  try {
    safePath = path.normalize(decodeURIComponent(rawUrl)).replace(/^(\.\.(\/|\\|$))+/, '');
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }

  let filePath = path.join(ROOT_DIR, safePath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && !path.extname(filePath)) {
    const asDirIndex = path.join(filePath, 'index.html');
    if (fs.existsSync(asDirIndex)) filePath = asDirIndex;
  }

  if (!filePath.startsWith(ROOT_DIR) || !fs.existsSync(filePath)) {
    const notFound = path.join(ROOT_DIR, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : 'Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`ESGAntall dist-pages preview: http://localhost:${PORT}`);
  console.log(`  - Portfolio:  http://localhost:${PORT}/`);
  console.log(`  - UI System:  http://localhost:${PORT}/ui/`);
  console.log(`  - RAG Studio: http://localhost:${PORT}/demos/ai-rag-studio/`);
  console.log(`  - Agent Flow: http://localhost:${PORT}/demos/ai-agent-flow/`);
  console.log(`  - TaskFlow:   http://localhost:${PORT}/demos/taskflow-realtime/`);
  console.log(`  - Analytics:  http://localhost:${PORT}/demos/pulse-analytics/`);
});
