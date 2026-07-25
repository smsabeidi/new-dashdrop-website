import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './helpers/project-root.mjs';

const requiredFiles = [
  'astro.config.mjs',
  'package.json',
  'src/components/BrandMark.astro',
  'src/components/Header.astro',
  'src/components/MobileDrawer.astro',
  'src/components/Footer.astro',
  'src/layouts/PageShell.astro',
  'src/styles/styles.css',
  'src/scripts/script.js',
  'scripts/migrate-static-site.mjs'
];

for (const file of requiredFiles) {
  assert.ok(existsSync(join(root, file)), `${file} should exist`);
}

const pageFiles = readdirSync(join(root, 'src/pages')).filter((file) => file.endsWith('.astro'));
assert.ok(pageFiles.length >= 18, 'Astro should own the top-level public pages');

for (const page of pageFiles) {
  const source = readFileSync(join(root, 'src/pages', page), 'utf8');
  assert.ok(source.includes('PageShell'), `${page} should use the shared PageShell`);
}

const fragmentFiles = readdirSync(join(root, 'src/generated/fragments')).filter((file) => file.endsWith('.body.html'));
for (const fragment of fragmentFiles) {
  const source = readFileSync(join(root, 'src/generated/fragments', fragment), 'utf8');
  assert.ok(!source.includes('<header class="site-header"'), `${fragment} should not contain copied header chrome`);
  assert.ok(!source.includes('<footer class="footer"'), `${fragment} should not contain copied footer chrome`);
  assert.ok(!source.includes('<aside class="drawer"'), `${fragment} should not contain copied drawer chrome`);
}

console.log('Astro architecture checks passed.');
