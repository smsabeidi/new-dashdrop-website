import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');
const SITE = 'https://www.dashdrop.ke';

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

// ---- Sitemap + robots ----
function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) out.push(...walk(file));
    else out.push(file);
  }
  return out;
}

function cleanUrl(rel) {
  let path = '/' + rel.replace(/index\.html$/i, '').replace(/\.html$/i, '').replace(/\/+$/, '');
  return path === '/' ? '/' : path;
}

const urls = new Map();
for (const file of walk(dist)) {
  if (!file.endsWith('.html')) continue;
  const rel = relative(dist, file);
  // Skip old-brand duplicates (space in filename) and client-side redirect stubs.
  if (rel.includes(' ')) continue;
  const html = readFileSync(file, 'utf8');
  if (/http-equiv=["']refresh["']/i.test(html)) continue;
  urls.set(cleanUrl(rel), true); // Map dedupes flat vs nested mirrors
}

const sorted = [...urls.keys()].sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  sorted.map((u) => `  <url><loc>${SITE}${u === '/' ? '/' : u}</loc></url>`).join('\n') +
  '\n</urlset>\n';
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

writeFileSync(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
);

console.log(`Finalized ${cleanRouteMirrors.length} clean-route mirrors, ${sorted.length} sitemap URLs, robots.txt.`);
