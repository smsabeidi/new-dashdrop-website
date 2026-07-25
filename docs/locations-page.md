# Dashdrop Locations Page

## Purpose

`project/Locations.html` recreates Lime's Locations page for Dashdrop's brand system. It keeps the existing Dashdrop header pattern, uses the Apple-blue accent `#0191ff`, and preserves the page flow from the live reference:

1. Locations intro
2. Large rider image
3. "Find a ride near you" CTA
4. Country and city directory
5. "Bring Dashdrop to your city" CTA
6. App download section
7. Footer

## Source Reference

The page was built from `https://www.li.me/locations` and the user-provided screenshots from June 15, 2026. The image URLs intentionally point to Lime-hosted assets for now because the current build phase is structure-first; those can be replaced later without layout changes.

## Files

- `project/Locations.html` owns the page markup.
- `project/locations.css` owns page-specific layout, responsive behavior, and directory styling.
- `project/locations-data.js` owns the country/city list.
- `project/locations.js` renders the directory and powers search/filtering.
- `tests/locations-page.test.mjs` validates that the page contract stays intact.

## Maintenance Notes

- Do not change the shared header visual system for this page. Keep changes scoped to links, active state, and page content.
- The location data is deliberately separate from markup so future updates do not require editing HTML structure.
- The city directory uses native `details` and `summary` elements for accessible disclosure behavior.
- The search field is progressive enhancement: without JavaScript, the rest of the page still loads, but the directory requires `locations-data.js` and `locations.js`.
- When replacing images, keep the same `image-slot` IDs and aspect-ratio constraints unless the page art direction changes.

## Test Command

Run:

```sh
node tests/locations-page.test.mjs
```
