import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { project } from './helpers/project-root.mjs';
const pages = readdirSync(project).filter((file) => file.endsWith('.html')).sort();
for (const page of pages) {
  const html = readFileSync(join(project, page), 'utf8');
  const header = html.match(/<header class="site-header"[\s\S]*?<\/header>/)?.[0];
  assert.ok(header, page + ' should include shared header');
  assert.ok(header.includes('<span class="wordmark">dashdrop</span>'));
  assert.ok(header.includes('href="Careers.html"'));
  assert.ok(header.includes('href="Vehicles.html"') || header.includes('href="#vehicles"'), page + ' should link ride options');
  assert.ok(header.includes('href="TransitPortal.html"'));
  assert.ok(header.includes('href="Safety.html"'));
  assert.ok(header.includes('href="Help.html"'));
  assert.ok(header.includes('https://play.google.com/store/apps/details?id=ke.dashdrop.rider'));
  assert.ok(header.includes('Get the app'));
  assert.ok(!header.includes('Why Lime'));
}
console.log('Shared header Kenya content checks passed.');
