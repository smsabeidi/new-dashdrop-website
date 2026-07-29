import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, relative } from 'node:path';
import { renderCountrySelector } from '../src/content/countries.mjs';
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

// Dev-only editor state (.image-slots.state.json, .thumbnail) and the legacy
// per-output vercel.json are intentionally NOT shipped. Vercel reads the
// repo-root vercel.json; the image-slot editor state is compiled into static
// files at build time (see convertImageSlots).
const projectSupportFiles = [];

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

// image-slot.js (design-time editor) and the tweaks-*.jsx dev panels are no
// longer shipped. Images are compiled to static <img> at build time.
const scriptFiles = [
  'locations-data.js',
  'locations.js',
  'script.js'
];

// project/scraps holds design-scratch/QA screenshots referenced by no page and
// is no longer shipped; project/images holds the site's real webp assets.
const supportDirs = ['images'];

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
    /<image-slot\b[\s\S]*?\bid="([^"]+)"[\s\S]*?><\/image-slot>/gi,
    (match, id) => appShowcaseIds.has(id) ? appShowcaseMarkup : match
  );
}

// ---- Static image compilation ----
// The site historically rendered every image through the <image-slot> custom
// element hydrated client-side by image-slot.js (a design-time editor). That
// left images invisible to crawlers/AI and without alt text. We compile each
// slot to a real <img> at build time: inline src wins; otherwise the editor's
// saved base64 (from .image-slots.state.json) is written out as a real file;
// otherwise a labelled placeholder keeps layout + a11y without a broken image.
const slotImageDir = join(publicRoot, 'uploads', 'slots');
let slotState = {};
try {
  slotState = JSON.parse(readFileSync(join(legacyRoot, '.image-slots.state.json'), 'utf8'));
} catch {
  slotState = {};
}
const slotFileCache = new Map();
const mimeExt = { 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/avif': 'avif', 'image/gif': 'gif' };

function writeSlotImage(id) {
  if (slotFileCache.has(id)) return slotFileCache.get(id);
  const uri = slotState[id]?.u;
  const match = typeof uri === 'string' ? uri.match(/^data:([^;]+);base64,(.*)$/s) : null;
  if (!match) {
    slotFileCache.set(id, null);
    return null;
  }
  const ext = mimeExt[match[1]] || 'bin';
  mkdirSync(slotImageDir, { recursive: true });
  const fileName = `${id}.${ext}`;
  writeFileSync(join(slotImageDir, fileName), Buffer.from(match[2], 'base64'));
  const url = `/uploads/slots/${fileName}`;
  slotFileCache.set(id, url);
  return url;
}

function slotAttr(attrs, name) {
  return attrs.match(new RegExp(`\\b${name}="([^"]*)"`, 'i'))?.[1] ?? null;
}

// Responsive delivery: photos in project/images ship 640w/1024w variants
// alongside the full-size file. Emit srcset/sizes when the variants exist.
function responsiveAttrs(src) {
  const m = src.match(/^\/images\/([a-z0-9-]+)\.webp$/i);
  if (!m) return '';
  const name = m[1];
  if (!existsSync(join(legacyRoot, 'images', `${name}-640.webp`))) return '';
  const parts = [`/images/${name}-640.webp 640w`];
  if (existsSync(join(legacyRoot, 'images', `${name}-1024.webp`))) {
    parts.push(`/images/${name}-1024.webp 1024w`);
  }
  const fullWidth = name.startsWith('hero-') ? 2048 : 1600;
  parts.push(`${src} ${fullWidth}w`);
  const sizes = name.startsWith('hero-') ? '100vw' : '(min-width: 900px) 50vw, 100vw';
  return ` srcset="${parts.join(', ')}" sizes="${sizes}"`;
}

function convertImageSlots(html) {
  return html.replace(/<image-slot\b([\s\S]*?)>([\s\S]*?)<\/image-slot>/gi, (match, attrs) => {
    const id = slotAttr(attrs, 'id') || '';
    if (appShowcaseIds.has(id)) return match; // handled by replaceAppShowcase
    const cls = slotAttr(attrs, 'class') || '';
    const alt = (slotAttr(attrs, 'placeholder') || '').replace(/"/g, '&quot;');
    const width = slotAttr(attrs, 'width');
    const height = slotAttr(attrs, 'height');
    const dims = `${width ? ` width="${width}"` : ''}${height ? ` height="${height}"` : ''}`;
    const src = slotAttr(attrs, 'src') || (slotState[id] ? writeSlotImage(id) : null);
    if (src) {
      return `<img class="${cls}" src="${src}"${responsiveAttrs(src)} alt="${alt}" loading="lazy" decoding="async"${dims}>`;
    }
    return `<span class="${cls}" role="img" aria-label="${alt}"></span>`;
  });
}

// Remove the in-browser design/tweaks tooling (React/Babel from a CDN + the
// tweaks JSX panels) that must never ship to production.
function stripDevTooling(html) {
  return html
    .replace(/<!--\s*=+\s*TWEAKS\s*=+\s*-->/gi, '')
    .replace(/\s*<div id="tweaks-root"><\/div>\s*/gi, '\n')
    .replace(/\s*<script\b[^>]*\bsrc="https:\/\/unpkg\.com\/[^"]*"[^>]*><\/script>\s*/gi, '\n')
    .replace(/\s*<script\b[^>]*\btype="text\/babel"[^>]*><\/script>\s*/gi, '\n')
    .replace(/\s*<script\b[^>]*\bsrc="\/?image-slot\.js"[^>]*><\/script>\s*/gi, '\n');
}

function replaceCountrySelector(source) {
  return source.replace(
    /<button class="lang"[\s\S]*?<\/button>/i,
    renderCountrySelector()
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
  const rawHead = source.match(/<head>([\s\S]*?)<\/head>/i)?.[1]?.trim();
  const bodyOpen = source.match(/<body([^>]*)>/i);
  const bodyClass = bodyOpen?.[1].match(/\bclass="([^"]*)"/)?.[1] ?? '';
  const bodyStart = bodyOpen ? bodyOpen.index + bodyOpen[0].length : -1;
  const bodyEnd = source.lastIndexOf('</body>');

  if (!rawHead || !bodyOpen || bodyStart < 0 || bodyEnd < 0) {
    throw new Error('Unable to split HTML document into head/body parts.');
  }

  // Head: drop the <base> tag (it breaks in-page anchors on nested routes) and
  // the image-slot.js editor script, then make relative asset refs root-absolute
  // so nested routes (why/*) resolve them without a <base>.
  const head = rawHead
    .replace(/\s*<base\b[^>]*>\s*/gi, '')
    .replace(/\s*<script\b[^>]*\bsrc="\/?image-slot\.js"[^>]*><\/script>\s*/gi, '')
    .replace(/\b(href|src)="([^/"][^":]*\.(?:css|js))"/gi, '$1="/$2"')
    .trim();

  let body = stripDevTooling(convertImageSlots(replaceAppShowcase(source
    .slice(bodyStart, bodyEnd)
    .replace(/\s*<header class="site-header">[\s\S]*?<\/header>\s*/i, '\n')
    .replace(/\s*<footer class="footer"[\s\S]*?<\/footer>\s*/i, '\n')
    .replace(/\s*<div class="drawer-backdrop"><\/div>\s*<aside class="drawer"[\s\S]*?<\/aside>\s*/gi, '\n')
    .trim())));

  // Guarantee exactly one <main> landmark carrying the skip-link target id.
  if (/<main\b/i.test(body)) {
    body = body.replace(/<main\b(?![^>]*\bid=)/i, '<main id="main-content"');
  } else {
    body = `<main id="main-content">\n${body}\n</main>`;
  }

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

// Old-brand duplicate routes ('Lime Home.html' ≡ index.html, 'Why Lime.html' ≡
// WhyDashDrop.html) are not generated: they were orphan, indexable duplicates
// that leaked the pre-rebrand identity. Source files are kept for reference.
const retiredRoutes = new Set(['Lime Home.html', 'Why Lime.html']);
const htmlFiles = walk(legacyRoot)
  .filter((file) => extname(file) === '.html')
  .filter((file) => !relative(legacyRoot, file).startsWith('scraps/'))
  .filter((file) => !retiredRoutes.has(relative(legacyRoot, file)))
  .sort();

for (const file of htmlFiles) {
  const rel = relative(legacyRoot, file);
  copyFileSync(file, join(contentRoot, contentFileName(rel)));

  if (rel.startsWith('why/')) {
    writeAstroPage(rel);
  } else if (rel.includes('/')) {
    const publicTarget = join(publicRoot, rel);
    ensureParent(publicTarget);
    writeFileSync(publicTarget, replaceCountrySelector(readFileSync(file, 'utf8')));
  } else {
    writeAstroPage(rel);
  }
}

for (const page of legalPages) {
  writeLegalPage(page);
}

console.log(`Migrated ${htmlFiles.length} static HTML routes and generated ${legalPages.length} legal routes.`);
