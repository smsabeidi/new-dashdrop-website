import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { countries, DEFAULT_COUNTRY_CODE } from '../src/content/countries.mjs';
import { project, root } from './helpers/project-root.mjs';

const expectedCountries = [
  'Kenya',
  'Tanzania',
  'Uganda',
  'South Africa',
  'Gambia',
  'Mauritania',
  'Nigeria',
  'Ghana',
  'Senegal',
  'USA'
];

assert.equal(DEFAULT_COUNTRY_CODE, 'KE');
assert.deepEqual(countries.map(({ name }) => name), expectedCountries);
assert.equal(new Set(countries.map(({ code }) => code)).size, expectedCountries.length);
assert.ok(countries.every(({ flag }) => flag.length >= 4), 'every country should include a flag');

const header = readFileSync(join(root, 'src/components/Header.astro'), 'utf8');
const script = readFileSync(join(root, 'src/scripts/script.js'), 'utf8');
const styles = readFileSync(join(root, 'src/styles/styles.css'), 'utf8');
const migration = readFileSync(join(root, 'scripts/migrate-static-site.mjs'), 'utf8');

assert.ok(header.includes('renderCountrySelector'));
assert.ok(script.includes("dashdrop-country"));
assert.ok(script.includes("dashdrop:countrychange"));
assert.ok(script.includes("event.key === 'Escape'"));
assert.ok(styles.includes('.country-menu'));
assert.ok(styles.includes('.country-option[aria-checked="true"]'));
assert.ok(migration.includes('replaceCountrySelector'));

if (basename(project) === 'dist') {
  const pages = ['index.html', 'About.html', 'Privacy.html'];
  for (const page of pages) {
    const file = join(project, page);
    assert.ok(existsSync(file), `${page} should exist`);
    const html = readFileSync(file, 'utf8');
    assert.ok(html.includes('data-country-selector'), `${page} should render the country selector`);
    assert.ok(html.includes('Country: Kenya. Select country'), `${page} should default to Kenya`);
    for (const country of expectedCountries) {
      assert.ok(html.includes(`data-country-name="${country}"`), `${page} should include ${country}`);
    }
  }
}

console.log('Shared country selector checks passed.');
