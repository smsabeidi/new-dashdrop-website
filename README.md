# DashDrop Public Website

DashDrop's regional ride and delivery marketing website, built with Astro and
deployed as a static site.

## Repository structure

```text
.
├── docs/          Product, content, legal, and launch documentation
├── project/       Canonical page markup and media used by the migration compiler
├── scripts/       Static migration and build-finalization utilities
├── src/
│   ├── components/ Shared Astro navigation, footer, legal, and brand components
│   ├── content/    Structured legal content
│   ├── layouts/    Shared page shells
│   ├── scripts/    Browser-side behavior
│   └── styles/     Site-wide and page-specific styles
└── tests/          Source, architecture, content, and production-output checks
```

The following folders are generated locally and intentionally not committed:

- `src/pages/` and `src/generated/` are rebuilt from the canonical source.
- `public/` is the generated Astro public directory.
- `dist/` is the deployable production build.
- `.astro/`, `.vercel/`, and `node_modules/` contain local tool state.

Do not edit generated folders directly. Update `project/`, shared files under
`src/`, or structured content, then run the migration or build command.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

`npm run dev` regenerates the site routes and public assets before starting
Astro.

## Quality checks

```bash
npm test
npm run test:legacy
npm run test:dist
```

`npm run test:dist` performs a fresh production build before validating the
deployable output.

## Production build

```bash
npm run build
```

The generated static website is written to `dist/`. Vercel configuration lives
in `vercel.json`.

For architecture and migration details, see
[`docs/frontend-architecture.md`](docs/frontend-architecture.md).
