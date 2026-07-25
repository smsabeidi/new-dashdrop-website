# Dashdrop About Page

`project/About.html` recreates the structure of `https://www.li.me/about` for the Dashdrop static site:

- Solid shared header with `About Us` active.
- About subnavigation: About Us, Partners, Leadership, Transit Portal, Press, Careers.
- Intro, hero media, "What We Do", feature grid, blue guidance CTA, latest news, app download, and the default site footer.
- Dashdrop blue is driven by the existing `--lime` token (`#0191ff`) so this page stays aligned with Home, Vehicles, Why Lime, and Locations.

## Source Pass

The requested Firecrawl pass was attempted first:

```sh
npx -y firecrawl-cli@1.8.0 --status
```

The CLI was available but unauthenticated in this environment, so the live page content was cross-checked against the provided reference screenshots and a direct fetch was attempted. The direct fetch returned Cloudflare's challenge HTML, so the exact About page CDN filenames could not be extracted programmatically in this session.

Because of that, the page uses verified Lime CDN images already used elsewhere in the project, with semantic `image-slot` placeholders on every media block. Replacing any media later is a one-line `src` change in `project/About.html`.

## Files

- `project/About.html` — page markup, route target, sections, content, footer, mobile drawer.
- `project/about.css` — page-specific layout, spacing, responsive behavior, and media treatments.
- `project/about/index.html` — lowercase `/about` redirect for Vercel clean URLs.
- `tests/about-page.test.mjs` — static assertions for page structure, routes, media, brand color, and app wiring.

## Verify

```sh
node tests/about-page.test.mjs
node tests/locations-page.test.mjs
```

Deploy from `project/` with:

```sh
npx vercel@latest deploy --prod --yes --force
```
