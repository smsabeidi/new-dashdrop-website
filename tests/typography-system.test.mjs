import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './helpers/project-root.mjs';

const stylesheetPath = join(root, 'src/styles/typography.css');
assert.ok(existsSync(stylesheetPath), 'the shared typography layer should exist');

const stylesheet = readFileSync(stylesheetPath, 'utf8');
const layout = readFileSync(join(root, 'src/layouts/PageShell.astro'), 'utf8');
const migration = readFileSync(join(root, 'scripts/migrate-static-site.mjs'), 'utf8');

assert.ok(layout.includes('href="/typography.css"'), 'PageShell should load typography after page styles');
assert.ok(migration.includes("'typography.css'"), 'the build should publish the typography layer');

for (const token of [
  'font-size: 72px',
  'line-height: 79.2px',
  'font-size: 40px',
  'line-height: 56px',
  'font-size: 14px',
  'line-height: 25.2px',
  'font-size: 18px',
  'line-height: 32px',
  'font-size: 30px',
  'line-height: 42px',
  'font-size: 12px',
  'line-height: 18px'
]) {
  assert.ok(stylesheet.includes(token), `typography layer should include ${token}`);
}

const declarations = [...stylesheet.matchAll(/(?:^|[;{])\s*([-\w]+)\s*:/gm)].map((match) => match[1]);
const allowedProperties = new Set([
  'font-family',
  'font-size',
  'font-weight',
  'line-height',
  'letter-spacing'
]);

for (const property of declarations) {
  assert.ok(
    allowedProperties.has(property),
    `typography layer must not change the non-typographic property "${property}"`
  );
}

console.log('Shared Lime-calibrated typography and scope checks passed.');
