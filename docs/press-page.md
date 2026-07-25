# Dashdrop Press page

## Source

- Live reference researched from `https://www.li.me/about/press` before implementation.
- The captured structure: about subnav, press-card grid, press-kit band, regional press contacts, latest-news dark section, app download CTA, and standard footer.

## Implementation

- `project/Press.html` is the canonical static page.
- `project/press/index.html` supports `/press`.
- `project/about/press/index.html` supports `/about/press`.
- `project/press.css` owns page-specific layout and uses `var(--lime)` for Dashdrop blue.
- Header/footer match the existing Dashdrop pages; Press links across existing pages should resolve to `Press.html`.

## QA

- Run `node tests/press-page.test.mjs`.
- Production routes to smoke after deploy: `/Press.html`, `/Press`, `/press`, `/about/press`.
