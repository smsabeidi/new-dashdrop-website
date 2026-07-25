import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { project } from './helpers/project-root.mjs';
const html = readFileSync(join(project, 'Partners.html'), 'utf8');
assert.ok(html.includes('<title>DashDrop — Partners</title>'));
for (const copy of ['Move customers, teams and goods.', 'Driver and fleet partners', 'Business rides and deliveries', 'Community and place partners', 'Start with one useful outcome']) assert.ok(html.includes(copy));
assert.ok(!html.includes('scale worldwide'));
console.log('Partners page Kenya content checks passed.');
