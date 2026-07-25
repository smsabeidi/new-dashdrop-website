import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { project } from './helpers/project-root.mjs';
const pages = [
  ['Safety.html', ['why','safety','index.html'], 'Check the details. Take the trip.'],
  ['Sustainability.html', ['why','sustainability','index.html'], 'Every kilometre should count.'],
  ['Community.html', ['why','community','index.html'], 'Built for the way Kenya moves.'],
  ['Innovation.html', ['why','innovation','index.html'], 'Less guesswork. Better trips.'],
];
for (const [file, route, h1] of pages) {
  const html = readFileSync(join(project, file), 'utf8');
  const alias = readFileSync(join(project, ...route), 'utf8');
  assert.ok(existsSync(join(project, ...route)));
  assert.ok(html.includes(h1));
  assert.ok(alias.includes(h1));
  assert.ok(alias.includes('<base href="../../" />'));
  assert.ok(!alias.includes('http-equiv="refresh"'));
}
const why = readFileSync(join(project, 'Why Lime.html'), 'utf8');
assert.ok(why.includes('Better value on both sides.'));
assert.ok(why.includes('More stays with the driver.'));
const vercel = readFileSync(join(project, 'vercel.json'), 'utf8');
assert.ok(vercel.includes('"destination": "/index.html"'));
console.log('Why content Kenya checks passed.');
