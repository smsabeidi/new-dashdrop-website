import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './helpers/project-root.mjs';

const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));
const rewrites = Object.fromEntries(vercel.rewrites.map(({ source, destination }) => [source, destination]));

assert.equal(rewrites['/support'], '/Help');
assert.equal(rewrites['/legal/privacy'], '/Privacy');
assert.equal(rewrites['/legal/terms'], '/RideTerms');
assert.equal(rewrites['/legal/delete-account'], '/DeleteAccount');
assert.equal(rewrites['/legal/community-guidelines'], '/CommunityGuidelines');
assert.equal(rewrites['/legal/driver-terms'], '/DriverTerms');

const help = readFileSync(join(root, 'project/Help.html'), 'utf8');
assert.ok(help.includes('mailto:info@dashdrop.ke?subject=DashDrop%20support%20request'));
assert.ok(help.includes('Email DashDrop support'));

console.log('Store-facing legal routes and support contact checks passed.');
