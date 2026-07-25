# Dashdrop Transit Portal page

## Source

- Live reference: `https://www.li.me/about/partners/transit-portal`.
- Direct HTML fetch is Cloudflare-protected in this environment, and Firecrawl was unavailable (`firecrawl` command missing; `npx firecrawl` had no executable). Implementation uses the verified public reference structure and visible copy themes: About subnav, Mobility Service Provider explanation, Transit Portal integration types, Deep Linking, GBFS, contact form, latest news, app download, and footer.

## Implementation

- Canonical page: `project/TransitPortal.html`.
- Clean aliases: `project/transit-portal/index.html` and `project/about/partners/transit-portal/index.html`.
- Page CSS: `project/transit-portal.css`.
- About-family subnav links now route to `TransitPortal.html`.

## QA

- Run `node tests/transit-portal-page.test.mjs`.
- Production routes to smoke after deploy: `/TransitPortal`, `/transit-portal`, `/about/partners/transit-portal`.
