# Dashdrop Help Center Page

`project/Help.html` turns the top-level Help navigation item into a first-class page.

## Source Notes

Firecrawl was checked first:

```sh
npx -y firecrawl-cli@1.8.0 --status
```

The CLI is installed but not authenticated in this environment. The reachable Lime support surface is `https://help.li.me/hc/en-us`, which uses a help-center pattern: a large help title, search, topic categories, promoted articles, and request/support entry points. This implementation adapts that surface into the Dashdrop static site while preserving the shared Dashdrop header, Apple-blue brand token, app-download CTA, and default footer.

## Files

- `project/Help.html` — route target and page markup.
- `project/help.css` — help-center layout, search, category cards, article rows, CTA and responsive styles.
- `project/help/index.html` — lowercase `/help` redirect.
- `tests/help-page.test.mjs` — static assertions for page structure, route, navigation and brand token use.

## Verify

```sh
node tests/help-page.test.mjs
node tests/blog-page.test.mjs
node tests/about-page.test.mjs
node tests/locations-page.test.mjs
```
