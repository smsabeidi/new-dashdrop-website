import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, relative } from 'node:path';
import { legalPages } from '../src/content/legal-pages.mjs';

const root = new URL('..', import.meta.url).pathname;
const legacyRoot = join(root, 'project');
const publicRoot = join(root, 'public');
const generatedRoot = join(root, 'src', 'generated');
const contentRoot = join(generatedRoot, 'static-pages');
const fragmentRoot = join(generatedRoot, 'fragments');
const pagesRoot = join(root, 'src', 'pages');
const stylesRoot = join(root, 'src', 'styles');
const scriptsRoot = join(root, 'src', 'scripts');

const projectSupportFiles = [
  '.image-slots.state.json',
  '.thumbnail',
  'vercel.json'
];

const styleFiles = [
  'app-showcase.css',
  'about.css',
  'blog.css',
  'careers.css',
  'help.css',
  'leadership.css',
  'legal.css',
  'locations.css',
  'pages.css',
  'partners.css',
  'press.css',
  'styles.css',
  'transit-portal.css',
  'typography.css',
  'why-content.css'
];

const scriptFiles = [
  'image-slot.js',
  'locations-data.js',
  'locations.js',
  'script.js',
  'tweaks-app.jsx',
  'tweaks-panel.jsx'
];

const supportDirs = ['scraps'];

const uploadFiles = [
  'dashdrop-app-courier.png',
  'dashdrop-app-home.png',
  'dashdrop-app-rides.png'
];

const appShowcaseIds = new Set([
  'about-app-art',
  'blog-app-art',
  'careers-app-art',
  'help-app-art',
  'leadership-app-art',
  'locations-app-art',
  'partners-app-art',
  'press-app-art',
  'transit-app-art',
  'app-phones-safety',
  'app-phones-veh',
  'app-phones-why'
]);

const appShowcaseMarkup = `
<div class="dashdrop-app-showcase" role="img" aria-label="DashDrop app screens for finding rides, choosing a vehicle, and sending packages">
  <img class="dashdrop-app-showcase__screen dashdrop-app-showcase__screen--home" src="/uploads/dashdrop-app-home.png" width="801" height="1600" alt="" loading="lazy" decoding="async">
  <img class="dashdrop-app-showcase__screen dashdrop-app-showcase__screen--courier" src="/uploads/dashdrop-app-courier.png" width="767" height="1600" alt="" loading="lazy" decoding="async">
  <img class="dashdrop-app-showcase__screen dashdrop-app-showcase__screen--rides" src="/uploads/dashdrop-app-rides.png" width="769" height="1600" alt="" loading="lazy" decoding="async">
</div>`.trim();

function replaceAppShowcase(source) {
  return source.replace(
    /<image-slot\b[^>]*\bid="([^"]+)"[^>]*><\/image-slot>/gi,
    (match, id) => appShowcaseIds.has(id) ? appShowcaseMarkup : match
  );
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    const stat = statSync(file);
    if (stat.isDirectory()) out.push(...walk(file));
    else out.push(file);
  }
  return out;
}

function ensureClean(dir) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}

function ensureParent(file) {
  mkdirSync(dirname(file), { recursive: true });
}

function pageOutputPath(relativeHtmlPath) {
  if (relativeHtmlPath === 'index.html') return join(pagesRoot, 'index.astro');
  return join(pagesRoot, relativeHtmlPath.replace(/\.html$/, '.astro'));
}

function contentFileName(relativeHtmlPath) {
  return relativeHtmlPath.replaceAll('/', '__');
}

function extractPageParts(source) {
  const head = source.match(/<head>([\s\S]*?)<\/head>/i)?.[1]?.trim();
  const bodyOpen = source.match(/<body([^>]*)>/i);
  const bodyClass = bodyOpen?.[1].match(/\bclass="([^"]*)"/)?.[1] ?? '';
  const bodyStart = bodyOpen ? bodyOpen.index + bodyOpen[0].length : -1;
  const bodyEnd = source.lastIndexOf('</body>');

  if (!head || !bodyOpen || bodyStart < 0 || bodyEnd < 0) {
    throw new Error('Unable to split HTML document into head/body parts.');
  }

  const body = replaceAppShowcase(source
    .slice(bodyStart, bodyEnd)
    .replace(/\s*<header class="site-header">[\s\S]*?<\/header>\s*/i, '\n')
    .replace(/\s*<footer class="footer"[\s\S]*?<\/footer>\s*/i, '\n')
    .replace(/\s*<div class="drawer-backdrop"><\/div>\s*<aside class="drawer"[\s\S]*?<\/aside>\s*/gi, '\n')
    .trim());

  return { head, body, bodyClass };
}

function headerVariant(relativeHtmlPath) {
  return ['index.html', 'Lime Home.html'].includes(relativeHtmlPath) ? 'home' : 'inner';
}

function footerConfig(relativeHtmlPath) {
  const config = {};

  if (['index.html', 'Lime Home.html'].includes(relativeHtmlPath)) {
    Object.assign(config, {
      id: 'download',
      brandHref: '#top',
      vehicleHref: '#vehicles',
      sitemapHref: '#top',
      social: 'icons'
    });
  }

  if (relativeHtmlPath === 'About.html') {
    Object.assign(config, { id: 'transit', programHref: '#transit', social: 'text' });
  }

  if (['Community.html', 'Innovation.html', 'Safety.html', 'Sustainability.html'].includes(relativeHtmlPath)) {
    Object.assign(config, { programHref: 'Partners.html#partner-programs', social: 'none' });
  }

  if (relativeHtmlPath.startsWith('why/') && relativeHtmlPath !== 'why/index.html') {
    Object.assign(config, { programHref: 'Partners.html#partner-programs', social: 'none' });
  }

  if (relativeHtmlPath === 'why/index.html') {
    Object.assign(config, { social: 'icons' });
  }

  if (['Leadership.html', 'Press.html'].includes(relativeHtmlPath)) {
    Object.assign(config, { programHref: 'Partners.html#partner-programs', social: 'text' });
  }

  if (relativeHtmlPath === 'Partners.html') {
    Object.assign(config, {
      programPartnersHref: '#advertising',
      programHref: '#partner-programs',
      social: 'text'
    });
  }

  if (relativeHtmlPath === 'TransitPortal.html') {
    Object.assign(config, { programHref: 'TransitPortal.html', social: 'text' });
  }

  if (relativeHtmlPath === 'Careers.html') {
    Object.assign(config, { programPartnersHref: '#download', programHref: '#download', social: 'text' });
  }

  if (relativeHtmlPath === 'Locations.html') {
    Object.assign(config, {
      programPartnersHref: '#bring-dashdrop',
      programHref: '#bring-dashdrop',
      availabilityHref: '#locations-directory-title',
      availabilityBigHref: '#find-a-ride',
      social: 'icons'
    });
  }

  if (['Vehicles.html', 'Why Lime.html', 'WhyDashDrop.html'].includes(relativeHtmlPath)) {
    Object.assign(config, { social: 'icons' });
  }

  return config;
}

function writeAstroPage(relativeHtmlPath) {
  const contentFile = contentFileName(relativeHtmlPath);
  const source = readFileSync(join(legacyRoot, relativeHtmlPath), 'utf8');
  const parts = extractPageParts(source);
  const headFile = `${contentFile}.head.html`;
  const bodyFile = `${contentFile}.body.html`;
  const out = pageOutputPath(relativeHtmlPath);
  let layoutImport = relative(dirname(out), join(root, 'src', 'layouts', 'PageShell.astro')).replaceAll('\\', '/');
  if (!layoutImport.startsWith('.')) layoutImport = `./${layoutImport}`;
  ensureParent(out);
  writeFileSync(join(fragmentRoot, headFile), parts.head);
  writeFileSync(join(fragmentRoot, bodyFile), parts.body);
  writeFileSync(out, `---\n// Generated by scripts/migrate-static-site.mjs from project/${relativeHtmlPath}.\n// Shared document chrome lives in src/layouts and src/components.\nimport { readFileSync } from 'node:fs';\nimport { join } from 'node:path';\nimport PageShell from '${layoutImport}';\n\nconst headHtml = readFileSync(join(process.cwd(), 'src/generated/fragments/${headFile}'), 'utf8');\nconst bodyHtml = readFileSync(join(process.cwd(), 'src/generated/fragments/${bodyFile}'), 'utf8');\nconst bodyClass = ${JSON.stringify(parts.bodyClass)};\nconst headerVariant = ${JSON.stringify(headerVariant(relativeHtmlPath))};\nconst footerConfig = ${JSON.stringify(footerConfig(relativeHtmlPath))};\n---\n<PageShell headHtml={headHtml} bodyClass={bodyClass} headerVariant={headerVariant} footerConfig={footerConfig}>\n  <Fragment set:html={bodyHtml} />\n</PageShell>\n`);
}

function writeLegalPage(page) {
  const out = join(pagesRoot, `${page.slug}.astro`);
  const source = `---
// Generated by scripts/migrate-static-site.mjs from src/content/legal-pages.mjs.
import PageShell from '../layouts/PageShell.astro';
import LegalDocument from '../components/LegalDocument.astro';
import { legalPages } from '../content/legal-pages.mjs';

const page = legalPages.find((candidate) => candidate.slug === ${JSON.stringify(page.slug)});
const headHtml = \`
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>\${page.title}</title>
<meta name="description" content="\${page.description}" />
<link rel="stylesheet" href="styles.css" />
<link rel="stylesheet" href="legal.css" />
<script src="script.js" defer></script>
<link id="gfont-Poppins" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&amp;display=swap" />
\`;
---
<PageShell headHtml={headHtml} bodyClass="inner legal-body" headerVariant="inner" footerConfig={{ social: 'text' }}>
  <LegalDocument page={page} />
</PageShell>
`;
  writeFileSync(out, source);
}

ensureClean(publicRoot);
ensureClean(generatedRoot);
mkdirSync(contentRoot, { recursive: true });
mkdirSync(fragmentRoot, { recursive: true });
ensureClean(pagesRoot);

for (const file of projectSupportFiles) {
  const source = join(legacyRoot, file);
  if (!existsSync(source)) continue;
  const target = join(publicRoot, basename(file));
  copyFileSync(source, target);
}

for (const file of styleFiles) {
  copyFileSync(join(stylesRoot, file), join(publicRoot, file));
}

for (const file of scriptFiles) {
  copyFileSync(join(scriptsRoot, file), join(publicRoot, file));
}

for (const dir of supportDirs) {
  const source = join(legacyRoot, dir);
  if (!existsSync(source)) continue;
  cpSync(source, join(publicRoot, dir), { recursive: true });
}

for (const file of uploadFiles) {
  const source = join(legacyRoot, 'uploads', file);
  if (!existsSync(source)) continue;
  const target = join(publicRoot, 'uploads', file);
  ensureParent(target);
  copyFileSync(source, target);
}

const htmlFiles = walk(legacyRoot)
  .filter((file) => extname(file) === '.html')
  .filter((file) => !relative(legacyRoot, file).startsWith('scraps/'))
  .sort();

for (const file of htmlFiles) {
  const rel = relative(legacyRoot, file);
  copyFileSync(file, join(contentRoot, contentFileName(rel)));

  if (rel.startsWith('why/')) {
    writeAstroPage(rel);
  } else if (rel.includes('/')) {
    const publicTarget = join(publicRoot, rel);
    ensureParent(publicTarget);
    copyFileSync(file, publicTarget);
  } else {
    writeAstroPage(rel);
  }
}

for (const page of legalPages) {
  writeLegalPage(page);
}

console.log(`Migrated ${htmlFiles.length} static HTML routes and generated ${legalPages.length} legal routes.`);
