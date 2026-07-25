# Dashdrop Blog Page

`project/Blog.html` turns the top-level Blog navigation item into a real page instead of sending users to the home page news section.

## Source Notes

Firecrawl was checked first with:

```sh
npx -y firecrawl-cli@1.8.0 --status
```

The CLI is installed but not authenticated in this environment. Lime's `robots.txt` was reachable and confirmed the live site exposes public sitemaps, while `sitemap.xml` and direct page HTML are currently behind Cloudflare challenge pages from this environment. The Blog page therefore follows the verified Lime/Dashdrop visual language already present in the Home and About news sections: dark Lime Times editorial surface, blue category accents, rounded image cards, topic pills, guidance CTA, app download block, and default footer.

## Files

- `project/Blog.html` — route target and page markup.
- `project/blog.css` — page-specific editorial layout and responsive behavior.
- `project/blog/index.html` — lowercase `/blog` redirect.
- `tests/blog-page.test.mjs` — static assertions for route, sections, links, media and color token usage.

## Verify

```sh
node tests/blog-page.test.mjs
node tests/about-page.test.mjs
node tests/locations-page.test.mjs
```
