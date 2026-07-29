# DashDrop App Store and Google Play legal-readiness audit

**Audit date:** 28 July 2026  
**Products reviewed:** DashDrop rider app, DashDrop Driver app, Supabase backend, and the DashDrop public website  
**Purpose:** Identify public pages, in-app controls, binary requirements, and store-console declarations needed for submission. This is a product and engineering audit, not Kenyan or regional legal advice.

## Executive finding

DashDrop did not have a working public account-deletion URL, the Driver app did not expose in-app account deletion, the live privacy notice predated current app behavior, and the website support journey did not provide an actual contact action. The local implementation now closes those product gaps:

- public account-deletion instructions for riders and drivers;
- an updated privacy notice covering both apps, AI support, M-Pesa, foreground rider location, background driver location, KYC, proof photos, diagnostics, and deletion;
- a community-guidelines page for conduct, communications, reporting, enforcement, and appeals;
- a working support email action;
- clean `/legal/...` and `/support` routes for store metadata;
- Driver Settings links to Driver Terms and Privacy;
- in-app Driver account deletion;
- deletion-backend handling for rider and driver records and active services; and
- explicit choice between OpenAI-assisted support and human support before a message is sent to the AI provider.

These changes are in source, tested locally, and deployed to the website project's Vercel production alias at `https://project-nine-rho-57.vercel.app`. The public deletion, community-guidelines, privacy, and support routes return HTTPS 200 there. They do **not** make the apps ready to submit until the `dashdrop.ke` domain, backend, legal, console, and binary blockers below are closed.

## What the stores actually require

| Requirement | Apple App Store | Google Play | Public page needed? | DashDrop status |
|---|---|---|---|---|
| Privacy policy | Required in App Store Connect and easily accessible in the app. It must cover collection, uses, third parties, retention/deletion, and consent choices. | Required in Play Console and in the app. It must be comprehensive, identify the app/developer and contact, and use a public, active, non-geofenced, non-PDF, non-editable URL. | **Yes** | Implemented at `/legal/privacy`; live-domain publication and legal sign-off remain. |
| Account deletion | Every app that supports account creation must make deletion easy to find and initiable in the app. Deactivation alone is insufficient. | Apps with account creation need both an in-app deletion path and a public web resource where deletion can be requested. | **Google: yes. Apple: optional but useful.** | Rider and Driver paths implemented. Public page is live on the website project's Vercel alias; `dashdrop.ke` still needs the route deployed. |
| Support contact | The app and Support URL must make it easy to contact the developer. | A verified developer contact and accurate store-listing contact are required; restricted-app review also needs access instructions. | **Yes for Apple Support URL** | `/support` maps to Help and now opens `info@dashdrop.ke`. Confirm the inbox is monitored. |
| Terms/EULA | Apple’s standard EULA applies unless a custom EULA is supplied. Product terms are not a substitute for privacy disclosures. | No general Play requirement for a standalone terms page, but any in-app acceptance claim and service contract must be truthful and available. | Usually | Package and driver terms exist. Passenger Ride Terms are still only a status notice and require Kenyan legal approval before ride launch. |
| Community standards / UGC moderation | Apps with user-generated content need filtering, reporting, blocking of abusive users, timely response, and published contact information. | User interaction must be declared accurately in content rating; illegal/abusive content and AI-generated content policies still apply. | Helpful evidence; not sufficient alone | Guidelines and reporting paths exist. A true user-blocking capability was not found and needs product review if App Review treats trip chat as Guideline 1.2 UGC. |
| Privacy labels / Data Safety | App Privacy answers must include the app and integrated third parties. | Data Safety is mandatory for published apps, including closed/open testing, and must include SDK behavior. | **No; console declaration** | Draft mapping exists in the mobile repo. Reconcile after final provider and retention decisions. |
| AI data sharing | Apple requires clear disclosure and explicit permission before personal data is shared with third-party AI. | Declare AI-generated content where requested and accurately disclose AI data handling. | Privacy page plus in-app permission | Implemented as an explicit AI-or-human choice; backend defaults to no AI processing unless `allowAi` is true. |
| Background location | Permission purpose must be relevant, minimal, disclosed, and consented. | Driver background location needs the Permissions Declaration Form, a review video, prominent in-app disclosure, privacy coverage, and core-feature justification. | Privacy page plus in-app disclosure | Privacy page updated. Driver submission artifacts and final real-device evidence remain. Rider app must continue to exclude background location. |
| Privacy manifests / SDK signatures | Valid privacy manifests and required SDK signatures are app-bundle requirements. | Not applicable under this name; Android permissions and SDK declarations apply. | No | Must be verified from the final iOS archive, not assumed from source. |

## Public pages and routes

| Store-facing URL | Local destination | Purpose |
|---|---|---|
| `/legal/privacy` | `Privacy.html` | Apple Privacy Policy URL and Google Play privacy-policy URL |
| `/legal/delete-account` | `DeleteAccount.html` | Google Play account-deletion web resource; optional Apple User Privacy Choices URL |
| `/legal/terms` | `RideTerms.html` | Rider app Terms link; currently a publication-status notice, not a passenger agreement |
| `/legal/driver-terms` | `DriverTerms.html` | Driver app legal link |
| `/legal/community-guidelines` | `CommunityGuidelines.html` | Conduct, reporting, enforcement, contact, and appeal standards |
| `/support` | `Help.html` | Apple Support URL and public support contact path |

The deletion page names DashDrop, covers both apps, provides in-app steps, offers a verified request path without the app, and explains categories deleted/anonymised and categories retained. It intentionally does not expose an unauthenticated destructive API.

## App and backend findings

### Closed in this change

1. **Driver in-app deletion:** Driver Settings now includes a destructive account-deletion control, confirmation, privacy link, active-job guard, background-location shutdown, backend call, and sign-out.
2. **Dual-role deletion:** The backend checks active rider trips and active driver jobs, stops driver dispatch, removes live coordinates and transient account data, disables payment credentials, anonymises rider and driver identity rows, replaces authentication contacts, bans the tombstone identity, revokes sessions, and records the deletion event.
3. **Truthful deletion result:** The API no longer promises an unimplemented 14-day purge job. It returns the deletion effective timestamp.
4. **Third-party AI permission:** Support chat sends `allowAi: true` only after the user affirmatively chooses the AI assistant. Human support sends `allowAi: false`; the backend skips routing, response, and summary model calls and queues a human-support case.
5. **Driver legal access:** Driver Settings exposes Driver Terms and Privacy.

### Still blocking submission

1. **Custom-domain deployment:** On 28 July 2026, `https://www.dashdrop.ke/legal/delete-account` returned HTTP 404. The page is live at `https://project-nine-rho-57.vercel.app/legal/delete-account`, but the exact `dashdrop.ke` domain used by the apps and store consoles must serve it before submission.
2. **Backend deployment and migration verification:** The revised Edge Functions must be deployed to the production Supabase project and tested against the production schema with rider-only, driver-only, dual-role, active-service, and retry cases.
3. **Store builds:** New rider and driver binaries must be built and tested. The website cannot compensate for an old Driver binary without in-app deletion.
4. **Passenger ride contract:** The current Ride Terms page explicitly says passenger terms are not published. Do not launch passenger rides while the app claims acceptance of a missing passenger agreement.
5. **Retention schedule:** Existing DashDrop privacy materials contain inconsistent retention periods. Legal/business owners must approve one schedule and ensure deletion operations, provider retention, privacy copy, App Privacy, and Data Safety all match it.
6. **Sign in with Apple deletion:** Apple says apps using Sign in with Apple should revoke Apple user tokens when an account is deleted. The current architecture signs the user out and bans the Supabase identity, but no Apple token-revocation exchange was found. Confirm whether Supabase performs this; otherwise implement and test Apple REST API revocation.
7. **UGC blocking:** Safety reporting exists, but no user-level block control was found. Decide with App Review counsel whether trip-limited rider/driver chat falls under Guideline 1.2. If it does, implement an effective block/contact-limiting control in addition to reporting.
8. **Provider contracts and retention:** Confirm DPAs, processing locations, provider-purpose limitations, and deletion behavior for Supabase, Google/Firebase, Safaricom Daraja, the SMS provider, Didit, OpenAI, media storage, and diagnostics.
9. **Legal identity:** The public legal materials do not show a company registration number. Confirm the registered entity, public address, monitored contacts, developer-account entity, and store-listing developer name all match.

## Store-console checklist

### Apple App Store Connect — complete for both binaries

- Privacy Policy URL: `https://dashdrop.ke/legal/privacy`
- Optional User Privacy Choices URL: `https://dashdrop.ke/legal/delete-account`
- Support URL: `https://dashdrop.ke/support`
- App Privacy nutrition-label answers, including third-party partners
- Age rating and user-interaction answers
- Review contact and fully functional demo/reviewer access
- Detailed review notes for phone OTP, M-Pesa physical-service payment, AI/human support choice, location behavior, account deletion, driver KYC, and background location
- Export-compliance answers
- Standard EULA or legally approved custom EULA decision
- Final archive privacy report, privacy manifests, required-reason APIs, and required SDK signatures
- Sign in with Apple token-revocation verification

### Google Play Console — complete for both packages

- Privacy policy and Data Safety form
- Account deletion answers and public deletion URL
- App access/reviewer credentials
- Ads declaration: no ads, if the final binaries still contain no ad SDK
- Target audience: 18+; not Designed for Families
- IARC content rating, including user communication
- AI-generated-content declaration for support
- Financial-features declaration: payment for physical transport/delivery, not a financial product
- Sensitive-permission declarations
- Driver-only background-location declaration, demonstration video, and prominent-disclosure evidence
- Foreground-service declaration if present in the final Driver manifest
- Developer identity and package-name verification; Google’s currently announced Play package registration deadline is 30 September 2026

## Release order

1. Legal/business approves the entity name, contacts, passenger terms, provider list, and retention schedule.
2. Deploy the website to `dashdrop.ke`; verify every store-facing URL returns HTTPS 200 without authentication or a redirect loop.
3. Deploy the deletion and support-chat Edge Functions.
4. Run production-schema deletion tests with disposable reviewer accounts.
5. Build Rider and Driver release candidates.
6. Inspect final manifests, permissions, privacy manifests, SDKs, and network behavior.
7. Run real-device tests for denial/grant of location, Driver background behavior, AI opt-in, human-only support, account deletion, and post-deletion sign-in.
8. Reconcile privacy copy, Apple App Privacy, Google Data Safety, and reviewer notes from the final builds.
9. Submit only after every P0 above has evidence.

## Official sources

- Apple, [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- Apple, [Offering account deletion in your app](https://developer.apple.com/support/offering-account-deletion-in-your-app/)
- Apple, [Manage app privacy](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/)
- Apple, [App privacy reference](https://developer.apple.com/help/app-store-connect/reference/app-information/app-privacy/)
- Apple, [App information and standard EULA](https://developer.apple.com/help/app-store-connect/reference/app-information/app-information/)
- Apple, [Third-party SDK requirements](https://developer.apple.com/support/third-party-SDK-requirements/)
- Apple, [Privacy manifest files](https://developer.apple.com/documentation/bundleresources/privacy-manifest-files)
- Google Play, [User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311)
- Google Play, [App account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111)
- Google Play, [Data Safety section](https://support.google.com/googleplay/android-developer/answer/10787469)
- Google Play, [Background location permissions](https://support.google.com/googleplay/android-developer/answer/9799150)
- Google Play, [Prepare your app for review](https://support.google.com/googleplay/android-developer/answer/9859455)
- Google Play, [Permissions and APIs that access sensitive information](https://support.google.com/googleplay/android-developer/answer/16558241)
- Google Play, [Registering Play package names](https://support.google.com/googleplay/android-developer/answer/16984799)
