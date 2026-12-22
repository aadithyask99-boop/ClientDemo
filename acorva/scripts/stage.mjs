// Builds the site for the shared demo deploy, served under /acorva.
// Output goes to ../site/acorva. ../site is what wrangler.jsonc at the repo root serves.
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const build = spawnSync('npx', ['astro', 'build'], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, BASE_PATH: '/acorva' },
});
if (build.status !== 0) process.exit(build.status ?? 1);

rmSync('../site/acorva', { recursive: true, force: true });
mkdirSync('../site/acorva', { recursive: true });
cpSync('dist', '../site/acorva', { recursive: true });
console.log('Staged ../site/acorva');
