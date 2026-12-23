import { execSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const dist = resolve(root, 'dist');
if (!existsSync(dist)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

const remoteUrl = execSync('git remote get-url origin', { cwd: root, encoding: 'utf8' }).trim();
const gitDir = resolve(dist, '.git');
if (existsSync(gitDir)) {
  rmSync(gitDir, { recursive: true, force: true });
}

const run = (cmd) => execSync(cmd, { cwd: dist, stdio: 'inherit' });

run('git init -b gh-pages');
run('git add -A');
run('git commit -m "deploy: update GitHub Pages"');
run(`git push -f "${remoteUrl}" gh-pages`);

rmSync(gitDir, { recursive: true, force: true });
console.log('\nDeployed dist/ to gh-pages branch -> https://demian82.github.io');
