import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { project } from './helpers/project-root.mjs';
const html = readFileSync(join(project, 'Help.html'), 'utf8');
assert.ok(html.includes('<title>DashDrop — Help Center</title>'));
for (const copy of ['Pickup and cancellation', 'Payments and M-Pesa', 'Active trip or urgent safety', 'Package handoff and delivery', 'Accessibility and other help', 'Need a human review?']) assert.ok(html.includes(copy));
console.log('Help page Kenya content checks passed.');
