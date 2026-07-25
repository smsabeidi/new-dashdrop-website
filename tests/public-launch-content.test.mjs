import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import vm from 'node:vm';
import { project } from './helpers/project-root.mjs';

const root = new URL('..', import.meta.url).pathname;
const beforeProject = '/private/tmp/dashdrop-project-before-content';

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

function read(file) {
  return readFileSync(join(project, file), 'utf8');
}

const publicFiles = walk(project).filter((file) => /\.(html|js|json)$/.test(file));
const publicText = publicFiles.map((file) => readFileSync(file, 'utf8')).join('\n');

for (const forbidden of [
  'Developed by Apple',
  'Powered by Apple',
  'Apple-backed',
  'Apple-grade',
  'Uber',
  'Lyft',
  'Bolt',
  'DoorDash',
  'Instacart',
  "world's largest",
  'hundreds of millions',
  'nearly 30 countries',
  'five continents',
  'North America',
  'cheapest',
  'lowest',
  'Transit Portal',
  'GBFS',
]) {
  assert.ok(!publicText.includes(forbidden), `public content should not include: ${forbidden}`);
}

const home = read('index.html');
assert.ok(home.includes('<title>DashDrop | Affordable rides, delivery and driver opportunities in Kenya</title>'));
assert.ok(home.includes('Move for less. Earn more.'));
assert.ok(home.includes('Get the rider app'));
assert.ok(home.includes('Drive with DashDrop'));
assert.ok(home.includes('Send a package'));
assert.ok(home.includes('Ride, drive or send'));
assert.ok(home.includes('Your time. Your vehicle. More opportunity.'));

const vehicles = read('Vehicles.html');
for (const option of ['Boda', 'Economy', 'Comfort', 'Premium', 'Courier']) {
  assert.ok(vehicles.includes(`<h1 class="veh-title" style="font-size: 85px">${option}</h1>`), `Vehicles page should keep ${option}`);
}
assert.ok(vehicles.includes('Send documents, customer orders and eligible personal items.'));

const help = read('Help.html');
for (const topic of [
  'Pickup and cancellation',
  'Payments and M-Pesa',
  'Active trip or urgent safety',
  'Package handoff and delivery',
  'Accessibility and other help',
]) {
  assert.ok(help.includes(topic), `Help page should cover ${topic}`);
}

const locationsData = readFileSync(join(project, 'locations-data.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(locationsData, sandbox);
assert.equal(JSON.stringify(sandbox.window.DASHDROP_LOCATIONS), JSON.stringify([
  {
    country: 'Kenya',
    cities: [
      'Rides near you',
      'Boda near you',
      'Courier near you',
      'Driver opportunities',
    ],
  },
]));

const why = read('Why Lime.html');
assert.ok(why.includes('Better value on both sides.'));
assert.ok(why.includes('More stays with the driver.'));
assert.ok(why.includes('Records when plans change.'));

const partnerPortal = read('TransitPortal.html');
assert.ok(partnerPortal.includes('<h1>DashDrop for Business</h1>'));
assert.ok(partnerPortal.includes('Start with one job to be done'));

for (const unsupported of [
  'dashdrop.example',
  '#BreakUpWithCars',
  'shared electric mobility',
  'better earnings',
  'June 18',
  'May 27',
]) {
  assert.ok(!publicText.includes(unsupported), `public content should not include unsupported copy: ${unsupported}`);
}

const vercel = read('vercel.json');
assert.ok(vercel.includes('"destination": "/index.html"'), 'root should serve index.html');

if (existsSync(beforeProject)) {
  for (const file of walk(project).filter((candidate) => candidate.endsWith('.html'))) {
    const rel = relative(project, file);
    const beforeFile = join(beforeProject, rel);
    if (!existsSync(beforeFile)) continue;
    const beforeSrcs = [...readFileSync(beforeFile, 'utf8').matchAll(/\ssrc="([^"]*)"/g)].map((match) => match[1]);
    const afterSrcs = [...readFileSync(file, 'utf8').matchAll(/\ssrc="([^"]*)"/g)].map((match) => match[1]);
    assert.deepEqual(afterSrcs, beforeSrcs, `${rel} image/script src attributes should remain unchanged`);
  }
}

console.log(`Public launch content checks passed across ${publicFiles.length} public files.`);
