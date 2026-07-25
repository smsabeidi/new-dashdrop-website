import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import { project, root } from './helpers/project-root.mjs';

const component = readFileSync(join(root, 'src/components/Footer.astro'), 'utf8');
const stylesheet = readFileSync(join(root, 'src/styles/styles.css'), 'utf8');
const migration = readFileSync(join(root, 'scripts/migrate-static-site.mjs'), 'utf8');

for (const heading of ['Services', 'Earn', 'Company', 'Support', 'Safety', 'Locations', 'Business']) {
  assert.ok(component.includes(`title: '${heading}'`), `shared footer should include the ${heading} directory`);
}

for (const link of [
  'Vehicles.html',
  'Careers.html',
  'About.html',
  'WhyDashDrop.html',
  'Help.html#contact',
  'Safety.html',
  'Locations.html#find-a-ride',
  'TransitPortal.html',
  'Partners.html#partner-programs'
]) {
  assert.ok(component.includes(`'${link}'`), `shared footer should link to ${link}`);
}

for (const legalPage of [
  'RideTerms.html',
  'PackageTerms.html',
  'Privacy.html',
  'Accessibility.html',
  'Complaints.html',
  'DriverTerms.html',
  'CompanyInformation.html',
  'ClaimCorrections.html'
]) {
  assert.ok(component.includes(`'${legalPage}'`), `shared footer should preserve ${legalPage}`);
}

const internalTargets = [
  ...component.matchAll(/\['[^']+', '([^']+\.html(?:#[^']+)?)'\]/g)
].map((match) => match[1]);

for (const target of new Set(internalTargets)) {
  const [file, fragment] = target.split('#');
  const legacyPath = join(root, 'project', file);
  const astroPath = join(root, 'src/pages', file.replace(/\.html$/, '.astro'));
  const filePath = existsSync(legacyPath) ? legacyPath : astroPath;
  assert.ok(existsSync(filePath), `footer target ${file} should exist`);

  if (fragment) {
    const targetSource = readFileSync(filePath, 'utf8');
    assert.ok(
      targetSource.includes(`id="${fragment}"`),
      `footer target ${target} should resolve to an existing section`
    );
  }
}

assert.ok(component.includes('Ride. Send. Earn. One app built for Kenya.'));
assert.ok(component.includes('© 2026 DashDrop'));
assert.ok(component.includes('Get DashDrop'));
assert.ok(component.includes('Drive with us'));
assert.ok(component.includes('data-footer-group'), 'mobile footer groups should use native details controls');
assert.ok(stylesheet.includes('grid-template-columns: repeat(7, minmax(0, 1fr))'), 'desktop footer should use seven columns');
assert.ok(stylesheet.includes('.footer-rule'), 'footer should separate the directory and utility tiers');
assert.ok(migration.includes('PageShell'), 'the migration should continue using shared page chrome');

if (basename(project) === 'dist' && existsSync(project)) {
  const pages = readdirSync(project).filter((file) => file.endsWith('.html')).sort();

  for (const page of pages) {
    const html = readFileSync(join(project, page), 'utf8');
    const footer = html.match(/<footer class="footer"[\s\S]*?<\/footer>/)?.[0] ?? '';
    assert.ok(footer, `${page} should include the shared footer`);
    assert.equal((html.match(/<footer class="footer"/g) ?? []).length, 1, `${page} should include one footer`);
    assert.ok(footer.includes('aria-label="DashDrop directory"'), `${page} should use the new directory layout`);
    assert.ok(footer.includes('Get DashDrop'), `${page} should include the rider app action`);
    assert.ok(footer.includes('© 2026 DashDrop'), `${page} should include DashDrop copyright`);
  }
}

console.log('Shared DashDrop footer architecture checks passed.');
