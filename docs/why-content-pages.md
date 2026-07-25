# Why Content Pages

Implemented pages:

- `project/Safety.html` mirrored at `project/why/safety/index.html` for `/why/safety`
- `project/Sustainability.html` mirrored at `project/why/sustainability/index.html` for `/why/sustainability`
- `project/Community.html` mirrored at `project/why/community/index.html` for `/why/community`
- `project/Innovation.html` mirrored at `project/why/innovation/index.html` for `/why/innovation`

Design contract:

- Uses the shared Dashdrop header from the home page.
- Uses Apple-blue `#0191ff` through the existing `--lime` token.
- Keeps the inner-page secondary subnav pattern from `Why Lime.html`.
- Reuses the current Lime reference imagery already present in the project while keeping copy adapted for Dashdrop.
- Includes proof cards, alternating editorial story sections, cross-links to the other Why pages, download CTA, and the shared footer.
- Clean-route mirror files include `<base href="../../" />` so shared CSS, JS, and same-directory page links resolve correctly from nested paths.

Reference notes:

- Live target URLs: `https://www.li.me/why/safety`, `https://www.li.me/why/sustainability`, `https://www.li.me/why/community`, and `https://www.li.me/why/innovation`.
- Direct `curl -L` to `https://www.li.me/why/safety` returned a Cloudflare challenge, so exact hidden page copy was not extracted. Layout and imagery follow the local cloned Lime reference structure and project-held image URLs.

Verification:

- `node tests/why-content-pages.test.mjs`
- `node tests/shared-header.test.mjs`
