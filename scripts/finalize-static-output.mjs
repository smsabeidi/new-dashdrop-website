import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');

const cleanRouteMirrors = [
  ['why.html', 'why/index.html'],
  ['why/safety.html', 'why/safety/index.html'],
  ['why/sustainability.html', 'why/sustainability/index.html'],
  ['why/community.html', 'why/community/index.html'],
  ['why/innovation.html', 'why/innovation/index.html']
];

for (const [sourceRel, targetRel] of cleanRouteMirrors) {
  const source = join(dist, sourceRel);
  const target = join(dist, targetRel);
  if (!existsSync(source)) continue;
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(source, target);
}

console.log(`Finalized ${cleanRouteMirrors.length} clean-route mirrors.`);
