# Dashdrop Partners Page

`project/Partners.html` recreates Lime's live `https://www.li.me/about/partners` page for Dashdrop.

## Source Notes

The live browser-rendered page includes:

- `Partner with Lime` hero copy.
- `Our Partner Programs`.
- Three program cards: Logistics Providers, Transit Partners, and Lime Advertising.
- Latest news.
- Download-the-app CTA and the standard Lime footer.

Cloudflare blocked raw `curl` HTML for the page, so the source hierarchy and media list were verified through the rendered page in the browser. The production Lime CDN media URLs for the Partners hero and program cards returned `200` and are used directly, with Dashdrop copy and Apple-blue `#0191ff` styling.

## Files

- `project/Partners.html` — page markup and route target.
- `project/partners.css` — Partners-specific layout and responsive behavior.
- `project/partners/index.html` — lowercase `/partners` redirect.
- `project/about/partners/index.html` — source-compatible `/about/partners` redirect.
- `tests/partners-page.test.mjs` — static assertions for route, sections, media, footer/nav wiring and brand token use.

## Verify

```sh
node tests/partners-page.test.mjs
node tests/careers-page.test.mjs
node tests/about-page.test.mjs
node tests/blog-page.test.mjs
node tests/help-page.test.mjs
node tests/locations-page.test.mjs
```
