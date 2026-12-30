import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const PORT = Number(process.env.DEV_PROXY_PORT || 3099);
const DIST_DIR = path.join(process.cwd(), 'dist-pages');

const ROUTE_TARGETS = [
  { prefix: '/ui', port: 3001, cmd: 'pnpm dev:ui' },
  { prefix: '/demos/ai-rag-studio', port: 3002, cmd: 'pnpm dev:rag' },
  { prefix: '/demos/ai-agent-flow', port: 3003, cmd: 'pnpm dev:agent' },
  { prefix: '/demos/taskflow-realtime', port: 3004, cmd: 'pnpm dev:taskflow' },
  { prefix: '/demos/pulse-analytics', port: 3005, cmd: 'pnpm dev:analytics' },
];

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

function serveStaticFallback(reqUrl, res, target) {
  const pathname = (reqUrl || '/').split('?')[0];
  let safePath;
  try {
    safePath = path.normalize(decodeURIComponent(pathname)).replace(/^(\.\.(\/|\\|$))+/, '');
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }

  let filePath = path.join(DIST_DIR, safePath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && !path.extname(filePath)) {
    const dirIndex = path.join(filePath, 'index.html');
    if (fs.existsSync(dirIndex)) filePath = dirIndex;
  }

  if (filePath.startsWith(DIST_DIR) && fs.existsSync(filePath)) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'X-ESG-Dev-Source': 'dist-pages-fallback',
    });
    fs.createReadStream(filePath).pipe(res);
    return;
  }

  res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(
    `<!doctype html><html><body style="font-family:system-ui;padding:2rem;line-height:1.6">` +
      `<h2>Sub-app is not running yet (${target?.prefix ?? pathname})</h2>` +
      `<p>Run <code>${target?.cmd ?? 'pnpm build:pages'}</code> in a second terminal for live HMR, ` +
      `or run <code>pnpm build:pages</code> once to enable instant static fallback.</p>` +
      `<p><a href="/">← Back to Portfolio</a></p></body></html>`
  );
}

const server = http.createServer((req, res) => {
  const url = req.url || '/';
  const pathname = url.split('?')[0];
  const target = ROUTE_TARGETS.find(
    (entry) => pathname === entry.prefix || pathname.startsWith(`${entry.prefix}/`)
  );

  if (!target) {
    res.writeHead(404);
    res.end('Unknown dev route');
    return;
  }

  const proxyReq = http.request(
    {
      hostname: '127.0.0.1',
      port: target.port,
      path: url,
      method: req.method,
      headers: {
        ...req.headers,
        host: `127.0.0.1:${target.port}`,
      },
      timeout: 2000,
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode || 200, proxyRes.headers);
      proxyRes.pipe(res);
    }
  );

  proxyReq.on('error', () => {
    serveStaticFallback(url, res, target);
  });

  proxyReq.on('timeout', () => {
    proxyReq.destroy();
    serveStaticFallback(url, res, target);
  });

  req.pipe(proxyReq);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[dev-proxy] Smart fallback proxy ready on http://127.0.0.1:${PORT}`);
});
