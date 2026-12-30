import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const isWin = process.platform === 'win32';
const pnpmCmd = isWin ? 'pnpm.cmd' : 'pnpm';

// Ensure @esgantall/types dist/ exists before booting root & api
const typesEntry = path.join(ROOT, 'packages/types/dist/index.js');
if (!fs.existsSync(typesEntry)) {
  console.log('[dev-fast] Building @esgantall/types once...');
  const buildRes = spawnSync(pnpmCmd, ['--filter', '@esgantall/types', 'build'], {
    stdio: 'inherit',
    shell: isWin,
  });
  if (buildRes.status !== 0) {
    process.exit(buildRes.status ?? 1);
  }
}

console.log('');
console.log('==============================================================');
console.log('  ESGAntall Fast Dev Mode');
console.log('  - Portfolio (Live HMR):    http://localhost:3000/');
console.log('  - API + Swagger (SWC):     http://localhost:4000/docs');
console.log('  - /ui/ & /demos/*/:        Instant fallback (dist-pages/)');
console.log('                             OR auto-proxies live dev if running!');
console.log('');
console.log('  Edit a sub-app with live HMR in a 2nd terminal:');
console.log('    pnpm dev:ui | dev:rag | dev:agent | dev:taskflow | dev:analytics');
console.log('  Run ALL 7 live compilers at once:  pnpm dev:all');
console.log('==============================================================');
console.log('');

const env = {
  ...process.env,
  NEXT_TELEMETRY_DISABLED: '1',
};

const children = [
  spawn('node', ['scripts/dev-fallback-proxy.mjs'], {
    stdio: 'inherit',
    env,
  }),
  spawn(pnpmCmd, ['--filter', '@esgantall/root', 'dev'], {
    stdio: 'inherit',
    shell: isWin,
    env,
  }),
  spawn(pnpmCmd, ['--filter', '@esgantall/api', 'dev'], {
    stdio: 'inherit',
    shell: isWin,
    env,
  }),
];

let shuttingDown = false;
function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`\n[dev-fast] Stopping processes (${signal})...`);
  for (const child of children) {
    if (!child.pid) continue;
    try {
      if (isWin) {
        spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
          stdio: 'ignore',
        });
      } else {
        child.kill('SIGTERM');
      }
    } catch {
      // Ignore already exited processes
    }
  }
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
