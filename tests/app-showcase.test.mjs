import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './helpers/project-root.mjs';

const assets = [
  'dashdrop-app-home.png',
  'dashdrop-app-rides.png',
  'dashdrop-app-courier.png'
];

for (const asset of assets) {
  assert.ok(
    existsSync(join(root, 'project/uploads', asset)),
    `${asset} should be stored with the site's source assets`
  );
}

const stylesheet = readFileSync(join(root, 'src/styles/app-showcase.css'), 'utf8');
const layout = readFileSync(join(root, 'src/layouts/PageShell.astro'), 'utf8');
const migration = readFileSync(join(root, 'scripts/migrate-static-site.mjs'), 'utf8');

assert.ok(layout.includes('href="/app-showcase.css"'), 'PageShell should load the shared app showcase styles');
assert.ok(migration.includes("'app-showcase.css'"), 'the build should publish the app showcase stylesheet');
assert.ok(migration.includes('replaceAppShowcase'), 'the migration should replace shared app artwork server-side');

for (const asset of assets) {
  assert.ok(migration.includes(`/uploads/${asset}`), `the shared showcase should render ${asset}`);
}

for (const id of [
  'about-app-art',
  'careers-app-art',
  'app-phones-safety',
  'app-phones-veh',
  'app-phones-why'
]) {
  assert.ok(migration.includes(`'${id}'`), `${id} should be covered by the shared replacement`);
}

assert.ok(
  !stylesheet.includes('image-slot'),
  'the visual layer should not alter unrelated editable image slots'
);

console.log('Shared DashDrop app showcase coverage checks passed.');
