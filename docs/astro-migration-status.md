# Astro Migration Status

Updated: 2026-06-18

## Completed

- Added an Astro static-site source layer with `package.json`, `astro.config.mjs`, and `package-lock.json`.
- Added reusable shared chrome:
  - `src/components/BrandMark.astro`
  - `src/components/Header.astro`
  - `src/components/MobileDrawer.astro`
  - `src/components/Footer.astro`
  - `src/layouts/PageShell.astro`
- Moved shared CSS source files into `src/styles/`.
- Moved shared browser scripts into `src/scripts/`.
- Added `scripts/migrate-static-site.mjs` to regenerate Astro compatibility routes and static public assets from the current verified design.
- Added `scripts/finalize-static-output.mjs` to preserve clean `/why/.../index.html` route mirrors after Astro's static build.
- Added root `vercel.json` configured to build `dist/` with `npm run build`.
- Updated tests so the same launch checks can run against either `project/` or `dist/`.
- Deployed the Astro root build to Vercel production:
  - `https://project-nine-rho-57.vercel.app`
  - deployment id `dpl_2ydtx5WXrULrTHpcebP416SVR9XD`

## Verified

- `npm run build`
- `npm run test:legacy`
- `npm run test:dist`
- DOM invariant comparison between `project/` and `dist/` for all 18 top-level pages:
  - page titles
  - body classes
  - stylesheet references
  - script references
  - `image-slot` source URLs
  - H1 text
  - site header count
  - mobile drawer count
- Footer invariant comparison between `project/` and `dist/` for all 18 top-level pages:
  - footer IDs
  - footer section headings
  - footer links
  - social block counts
  - one footer per page
- Live production HTTP checks returned `200` for:
  - `/`
  - `/About.html`
  - `/why`
  - `/why/safety`
- Live in-app browser checks passed on production:
  - desktop 1280 x 900 for `/`, `/About.html`, `/why`, `/why/safety`, and `/Locations.html`
  - mobile 390 x 844 homepage layout
  - mobile drawer opens, backdrop opens, body scroll locks, and horizontal overflow is absent
  - no post-deployment browser console errors after `2026-06-18T19:28:30Z`

## Remaining Gates

- The unique page body sections are still generated compatibility fragments. Header, drawer, footer, shared CSS, shared scripts, and the Why clean-route cluster are now framework-owned, but deeper body-section component extraction remains before the migration is philosophically complete.
- `npm audit --json` could not be completed because registry access was rejected by the environment approval system after the first sandboxed request failed. The install reported two advisories, but their details were not available in this run.

## Notes

The current migration intentionally preserves the legacy `project/` folder as the verified design/export reference. The new `dist/` output is generated from the Astro source layer and is what Vercel now builds and serves in production.
