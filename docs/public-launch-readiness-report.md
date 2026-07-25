# DashDrop Website Content Transformation — Public Launch Readiness Report

> Historical report. Its earlier positioning and claim recommendations are superseded by the research-led [DashDrop Kenya Content Strategy](./kenya-content-strategy-2026.md), dated 23 July 2026. Operational and legal launch gates remain open; do not use this file as current publishing approval.

## 1. Executive summary
DashDrop now presents as an independent ride-sharing and on-demand courier delivery company starting in Kenya. The public copy centers on fair prices for customers, a smaller platform share, and better earnings for drivers and couriers without publishing unsupported percentages or absolute cheapest claims.

## 2. Routes audited
Audited all public static routes in `project/*.html`, clean route mirrors under `project/*/index.html` and `project/why/*/index.html`, plus `locations-data.js`, `vercel.json`, and public JS comments.

## 3. Existing positioning problems
The site previously read as a Lime-style shared micromobility clone with global city claims, U.S. and international market lists, scooters/e-bikes, fake leadership names, unsupported programs, and weak ride/courier positioning.

## 4. Final public positioning
DashDrop helps people request rides and send packages on demand in Kenya, with prices shown before confirmation and expansion described as responsible and gradual.

## 5. Fair-pricing and driver-first message
Core message: customers pay fair prices and drivers or couriers keep more of what customers pay. Exact commission percentages were not published because the financial model was not verified end to end.

## 6. Voice and tone system
Minimal, calm, direct, customer-centered, Kenya-aware, and claim-disciplined. Avoid superlatives, hype, competitor language, and unsupported guarantees.

## 7. Terminology system
Use: ride, delivery, package, driver, courier, pickup, drop-off, fare, delivery price, request a ride, send a package, follow progress. Avoid competitor-owned or clone terminology.

## 8. Page-by-page content changes
Homepage: reframed hero, CTAs, how-it-works, Kenya availability, fair-value cards, and guide/news cards. Vehicles: preserved Boda, Economy, Comfort, Premium, Courier and added concise descriptions. Locations: Kenya-only availability. Help: rides, packages, prices, payment failures, driver availability, restrictions, support. About/Why/Safety/Partners/Press/Careers/Partner Portal/Blog: neutralized unsupported claims and aligned to launch truth.

## 9. Before-and-after inventory
See `docs/public-launch-content-inventory.json`.

## 10. Character-count comparison
Inventory includes before/after counts and visual-risk labels. Replacements were kept short; medium risk is limited to content areas that already supported paragraph copy.

## 11. UI-fit verification
Copy stayed within existing headings, cards, CTAs, nav labels, and paragraph containers. No CSS or layout files were changed. Browser checks at desktop showed no horizontal overflow on audited routes. Mobile showed one small 6px Vehicles-page row overflow caused by the existing vehicle layout, not text overflow.

## 12. Claims verified
Verified from the brief and current site structure: brand is DashDrop; market is Kenya; services are rides and courier delivery; vehicle categories are Boda, Economy, Comfort, Premium, Courier; images remain unchanged.

## 13. Claims softened or removed
Removed/softened global scale, millions of rides, international city availability, fake leadership/founder claims, insurance/program claims, transit/API claims, and unsupported safety promises.

## 14. Cheapest-claim evidence or qualification
No absolute cheapest claim was published. The site now uses fair/affordable/value language without claiming market superiority.

## 15. Driver-retention claim verification
No exact 10% or 90% claim was published. Copy says drivers/couriers keep more or more of every payment goes to the person doing the work.

## 16. Apple-reference search results
Public scan passed for Apple affiliation phrases. No Apple ownership, development, partnership, endorsement, or backing copy remains.

## 17. Competitor-reference search results
Public scan passed for Uber, Lyft, Bolt, DoorDash, and Instacart.

## 18. Ride and courier coverage
Homepage, Vehicles, Help, About, Why, Partners, Press, Blog, and Partner Portal now mention both ride sharing and courier/package delivery where relevant.

## 19. Vehicle-page status
Vehicle categories are preserved exactly as existing page truth: Boda, Economy, Comfort, Premium, Courier. No new categories were invented.

## 20. Kenya and expansion language
Locations and metadata state Kenya first, select operating areas, and responsible expansion to more African markets over time. Unsupported city/country lists were removed.

## 21. SEO changes
Updated titles and meta descriptions for homepage, vehicles, locations, help, about, why, partner portal, and related routes with natural Kenya/rides/delivery/fair-pricing language.

## 22. Accessibility changes
Updated aria labels, placeholders, link labels, and help/search language for clearer destinations and actions.

## 23. Error and empty-state changes
Static content only. Locations empty state now says no availability notes match the search.

## 24. Legal and policy questions
Still require approval before publishing exact commission percentages, refund promises, prohibited-item policy, background-check/insurance claims, guaranteed availability, or city-level launch coverage.

## 25. Files changed
Primary changed files include `project/*.html`, `project/why/*/index.html`, `project/locations-data.js`, `project/vercel.json`, tests, and launch docs. A clean `project/WhyDashDrop.html` alias was added for public navigation.

## 26. Tests run and results
Passed: `for t in tests/*.test.mjs; do node "$t" || exit 1; done`.

## 27. Responsive verification
Static tests passed. Browser verification covered homepage, Vehicles, Locations, Help, Why DashDrop, and Partner Portal at desktop and 390px mobile. No forbidden visible strings appeared. Mobile Vehicles has a small 6px pre-existing layout overflow; no text overflow was detected and no CSS was changed.

## 28. Functionality-preservation confirmation
No CSS, form behavior, pricing logic, maps, authentication, APIs, or backend behavior changed. Public JS comments only had brand/comment cleanup.

## 29. Confirmation that images were not changed
Automated test confirmed existing HTML `src` attributes match the pre-edit snapshot.

## 30. Remaining blockers
No code blocker. Policy/legal approval is still needed for exact commission, refund, restricted items, and safety/insurance claims if the team wants to publish them later.

## 31. Final verdict
READY WITH WARNINGS

Warnings: policy/claims approvals are still needed for exact commission, refunds, restricted items, and insurance/safety claims; mobile Vehicles retains a small existing layout overflow outside the content scope.
