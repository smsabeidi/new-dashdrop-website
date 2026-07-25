# Dashdrop Leadership Page

`project/Leadership.html` recreates Lime's live `https://www.li.me/about/leadership` page for Dashdrop.

## Source Notes

The live rendered page includes:

- A Leadership Team page with a wide group hero photo.
- Nine leadership entries: Wayne Ting, Joe Kraus, Ann Gugino, Emily Dancyger King, David Spielfogel, Susie Giordano, John Jacobson, Jonathan Jenkins, and Jason Famularo.
- Latest news.
- Download-the-app CTA and the standard Lime footer.

The live hero media URL returned `200` and is used directly. The page keeps the Dashdrop header and Apple-blue `#0191ff` token while preserving the source page hierarchy.

## Files

- `project/Leadership.html` — page markup and route target.
- `project/leadership.css` — Leadership-specific layout and responsive behavior.
- `project/leadership/index.html` — lowercase `/leadership` redirect.
- `project/about/leadership/index.html` — source-compatible `/about/leadership` redirect.
- `tests/leadership-page.test.mjs` — static assertions for route, roster, media, nav wiring and brand token use.

## Verify

```sh
node tests/leadership-page.test.mjs
node tests/partners-page.test.mjs
node tests/about-page.test.mjs
node tests/careers-page.test.mjs
node tests/blog-page.test.mjs
node tests/help-page.test.mjs
node tests/locations-page.test.mjs
```
