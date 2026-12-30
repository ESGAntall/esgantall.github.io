import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'dist-pages');

const APP_MAP = [
  { src: 'apps/root/out', dest: '' },
  { src: 'apps/ui-showcase/out', dest: 'ui' },
  { src: 'apps/demos/ai-rag-studio/out', dest: 'demos/ai-rag-studio' },
  { src: 'apps/demos/ai-agent-flow/out', dest: 'demos/ai-agent-flow' },
  { src: 'apps/demos/taskflow-realtime/out', dest: 'demos/taskflow-realtime' },
  { src: 'apps/demos/pulse-analytics/out', dest: 'demos/pulse-analytics' },
];

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

for (const app of APP_MAP) {
  const srcDir = path.join(ROOT, app.src);
  if (!fs.existsSync(srcDir)) {
    throw new Error(`Missing static export output: ${srcDir}`);
  }
  const destDir = app.dest ? path.join(OUT_DIR, app.dest) : OUT_DIR;
  fs.mkdirSync(destDir, { recursive: true });
  fs.cpSync(srcDir, destDir, { recursive: true, force: true });
  console.log(`Copied ${app.src} -> dist-pages/${app.dest}`);
}

const REQUIRED = [
  'index.html',
  'chat/index.html',
  'ui/index.html',
  'demos/ai-rag-studio/index.html',
  'demos/ai-agent-flow/index.html',
  'demos/taskflow-realtime/index.html',
  'demos/pulse-analytics/index.html',
  'robots.txt',
  'sitemap.xml',
  'og-image.png',
  'favicon.svg',
  'llms.txt',
  '.nojekyll',
];

for (const rel of REQUIRED) {
  const full = path.join(OUT_DIR, rel);
  if (!fs.existsSync(full)) {
    throw new Error(`Required assembled file missing: dist-pages/${rel}`);
  }
}

console.log(`Assembly complete: all ${REQUIRED.length} required artifacts verified in dist-pages/.`);
