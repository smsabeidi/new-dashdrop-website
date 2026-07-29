import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { legalNavigation, legalPages } from '../src/content/legal-pages.mjs';
import { project, root } from './helpers/project-root.mjs';

const expected = [
  ['RideTerms', 'Ride Terms'],
  ['PackageTerms', 'Package Delivery Terms'],
  ['Privacy', 'Privacy Notice'],
  ['DeleteAccount', 'Delete your DashDrop account'],
  ['CommunityGuidelines', 'Community Guidelines'],
  ['Accessibility', 'Accessibility Statement'],
  ['Complaints', 'Complaints and Appeals'],
  ['DriverTerms', 'Driver and Courier Terms'],
  ['CompanyInformation', 'Company Information'],
  ['ClaimCorrections', 'Marketing Claim Corrections'],
];

assert.equal(legalPages.length, 10);
assert.equal(legalNavigation.length, 10);

for (const [slug, heading] of expected) {
  const page = legalPages.find((candidate) => candidate.slug === slug);
  assert.ok(page, `${slug} should be configured`);
  assert.equal(page.heading, heading);
  assert.ok(page.description.length >= 60, `${slug} should have a useful search description`);
  assert.ok(page.sections.length >= 4, `${slug} should contain a complete legal structure`);
  assert.equal(new Set(page.sections.map((section) => section.id)).size, page.sections.length, `${slug} section ids should be unique`);
}

const bySlug = Object.fromEntries(legalPages.map((page) => [page.slug, page]));
assert.ok(bySlug.RideTerms.effective.includes('not yet published'));
assert.ok(bySlug.RideTerms.notice.text.includes('not a passenger-transport agreement'));
assert.ok(bySlug.PackageTerms.sections.some((section) => section.html.includes('Prohibited Items') || section.title.includes('Prohibited')));
assert.ok(bySlug.Privacy.sections.some((section) => section.html.includes('Office of the Data Protection Commissioner')));
assert.ok(bySlug.Privacy.sections.some((section) => section.html.includes('OpenAI')));
assert.ok(bySlug.Privacy.sections.some((section) => section.html.includes('background location')));
assert.ok(bySlug.DeleteAccount.sections.some((section) => section.html.includes('privacy@dashdrop.ke')));
assert.ok(bySlug.DeleteAccount.sections.some((section) => section.html.includes('Data that may be retained') || section.title.includes('retained')));
assert.ok(bySlug.CommunityGuidelines.sections.some((section) => section.html.includes('Report a safety issue')));
assert.ok(bySlug.Accessibility.notice.text.includes('does not claim WCAG certification'));
assert.ok(bySlug.Complaints.sections.some((section) => section.html.includes('30 days')));
assert.ok(bySlug.DriverTerms.notice.title.includes('Delivery work only'));
assert.ok(bySlug.CompanyInformation.sections.some((section) => section.html.includes('3 Ojijo Plaza')));
assert.ok(bySlug.ClaimCorrections.sections.some((section) => section.html.includes('exact wording you are challenging')));

const footerSource = readFileSync(join(root, 'src/components/Footer.astro'), 'utf8');
for (const [label, href] of legalNavigation) {
  assert.ok(footerSource.includes(`['${label}', '${href}']`), `footer should link ${label} to ${href}`);
}

if (existsSync(join(project, 'Privacy.html'))) {
  for (const [slug, heading] of expected) {
    const html = readFileSync(join(project, `${slug}.html`), 'utf8');
    assert.ok(html.includes(`<h1>${heading}</h1>`), `${slug} should render its H1`);
    assert.ok(html.includes('href="legal.css"'), `${slug} should load the legal design system`);
    assert.ok(html.includes('class="legal-tabs"'), `${slug} should render legal navigation`);
    assert.ok(html.includes('class="legal-toc"'), `${slug} should render an on-page contents list`);
    assert.equal((html.match(/aria-current="page"/g) ?? []).length, 1, `${slug} should mark one active legal tab`);
    for (const [, href] of legalNavigation) {
      assert.ok(html.includes(`href="${href}"`), `${slug} should link ${href}`);
    }
  }
}

console.log('Legal page content, naming, navigation, and source-integrity checks passed.');
