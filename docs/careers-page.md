# Dashdrop Careers Page

`project/Careers.html` recreates the live Lime Careers surface for Dashdrop.

## Source Notes

Firecrawl was checked first:

```sh
npx -y firecrawl-cli@1.8.0 --status
```

The CLI remains installed but unauthenticated. The public browser-accessible Lime Careers route is `https://www.li.me/careers`, which redirects to `https://www.li.me/about/careers`. The source page structure includes a Careers/Join Us hero, benefits, recruitment transparency notice, "How we Lime" values, employee resource groups, social proof, and open roles CTA. This Dashdrop page mirrors that structure with the existing shared header/footer system and Apple-blue `#0191ff` brand token.

The exact Careers hero assets discovered from the production page returned 403 from the static local/Vercel build context, so the page uses verified Lime CDN imagery that already renders in this project. The slots remain isolated in `Careers.html` for a clean final asset swap once the approved Dashdrop media is available.

## Files

- `project/Careers.html` — route target and page markup.
- `project/careers.css` — page-specific layout, values, benefits, jobs and responsive behavior.
- `project/careers/index.html` — lowercase `/careers` redirect.
- `tests/careers-page.test.mjs` — static assertions for route, sections, media, navigation and brand token use.

`Careers.html` cache-busts its CSS links with `v=20260616-careers` so local preview and production deploys pick up the mobile header and text containment fixes immediately.

## Verify

```sh
node tests/careers-page.test.mjs
node tests/help-page.test.mjs
node tests/blog-page.test.mjs
node tests/about-page.test.mjs
node tests/locations-page.test.mjs
```
