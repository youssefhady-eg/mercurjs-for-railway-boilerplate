# Fingerprint Removal (Medusa / Mercur / Fleek) Implementation Report

Date: 2027-01-02
Branch: `fingerprint-medusa`
Base: current `origin/master` at `f160e7f8112c1ad889f4df8bf20c0f00714ef2cd` (`f160e7f`, merge of blog-skeleton PR #19)
Commits on branch: rebased fingerprint implementation + report, plus separate Hero CTA mobile wrap commit (see "Hero CTA wrap fix"). Rebased onto `f160e7f` and all verification below re-run on the rebased tree.

No new dependencies. `node_modules` was not modified. No backend source or schema changes.

## Delivered

### Storefront cookie rename and migration

- Added `storefront/src/lib/cookie-names.ts` (new pure constants module):
  - New names: `_bidroom_jwt`, `_bidroom_cart_id`, `_bidroom_cache_id`.
  - Legacy names: `_medusa_jwt`, `_medusa_cart_id`, `_medusa_cache_id` (used only for fallback reads and deletions).
  - Max ages: auth `604800`, cart `604800`, cache `86400`.
  - Bounded value validation (`/^[A-Za-z0-9._~+/=-]{1,4096}$/`).
- `storefront/src/lib/data/cookies.ts`:
  - Read-only migration behavior: new cookie first, legacy fallback second; invalid/empty values ignored.
  - `setAuthToken` / `setCartId` write new names only.
  - `removeAuthToken` / `removeCartId` delete both new and legacy names with the same path/scope attributes.
  - Attribute parity preserved: auth `Path=/; Max-Age=604800; Secure; HttpOnly; SameSite=lax`; cart `Path=/; Max-Age=604800; Secure; HttpOnly; SameSite=strict`; cache `Path=/; Max-Age=86400`; deletions use the same attributes with `Max-Age=-1`.
- `storefront/src/middleware.ts` (single write point for legacy migration):
  - Rebase preserved the base blog public-ISR allowlist (`BLOG_POST_SLUG_PATTERN`, `route === "blog"`) alongside the cookie migration planner/applier (`planCookieMigrations`, `applyCookiePlans`) and `withDynamicCacheId`.
  - Plans auth/cart/cache migration before route handling and applies it to static short-circuit, Arabic early return, locale fast path, normal responses, and redirects.
  - New wins when both old and new exist; only the legacy cookie is deleted (new is not overwritten).
  - Legacy on any route writes the new cookie with the same value and deletes the legacy cookie (one response bypasses CDN; accepted per brief).
  - Clean public ISR pages remain Set-Cookie free. Dynamic routes set `_bidroom_cache_id` only; existing cache id value is preserved so cache tags are not orphaned.
  - Empty/malformed legacy cookies are ignored and deleted; dynamic routes then generate a fresh `_bidroom_cache_id`.
  - Removed Medusa branding from middleware error strings ("BidRoom admin", "backend URL environment variable").
- `storefront/src/lib/content-pages.ts`: Privacy cookie bullets in EN and AR interpolate `COOKIE_NAMES`, so rendered copy is `_bidroom_jwt`, `_bidroom_cart_id`, `_bidroom_cache_id` (no `_medusa_*`, no `Mercur`, no `Fleek`). Cookie descriptions/attributes unchanged.

### Visible fingerprint fixes (admin, vendor, storefront)

- Admin panel translations: 27 JSON files under `admin-panel/src/i18n/translations/` rebrand user-visible `Medusa` -> `Griffin` (supported i18n override only).
- Admin user menu (`admin-panel/src/components/layout/user-menu/user-menu.tsx`): removed external Medusa documentation/changelog menu items and their unused icon imports.
- Vendor panel translations: 19 JSON files under `vendor-panel/src/i18n/translations/` rebrand user-visible `Medusa` -> `BidRoom` (supported i18n override only).
- Storefront middleware/auth error copy checked; no remaining banned brand in rendered UI or copy.
- Privacy copy now matches the actual renamed cookies.

### Hero CTA wrap fix (separate commit)

`storefront/src/components/sections/Hero/Hero.tsx` only:

- CTA link padding: `p-6` -> `p-2.5 sm:p-6`, added `gap-1` and `text-[clamp(0.625rem,3vw,1rem)]`.
- Label span: added `whitespace-nowrap`.
- Tall boxed shape (`h-full`), hover `#`, arrow, radius, colors unchanged.

Verification for this fix is in "Hero CTA verification" below. It is committed separately from the fingerprint changes.

## Changed files

Fingerprint commit:

- `storefront/src/lib/cookie-names.ts` (new)
- `storefront/src/lib/data/cookies.ts`
- `storefront/src/middleware.ts`
- `storefront/src/lib/content-pages.ts`
- `admin-panel/src/components/layout/user-menu/user-menu.tsx`
- `admin-panel/src/i18n/translations/{ar,bg,bs,cs,de,el,en,es,fr,he,hu,id,it,ja,ko,lt,mn,nl,pl,ptBR,ro,ru,th,tr,uk,vi,zhCN}.json` (27 files)
- `vendor-panel/src/i18n/translations/{ar,bg,cs,de,el,en,es,fr,it,ja,mn,pl,ptBR,ro,ru,th,tr,uk,zhCN}.json` (19 files)
- `docs/fingerprint-medusa-report.md` (this file)
- `docs/fingerprint-medusa-screenshots/` (18 PNGs + `README.md`)

Separate Hero commit:

- `storefront/src/components/sections/Hero/Hero.tsx`

## Build and type check results

`pnpm` is broken in this environment (`untrusted mount point`), so the installed binaries were invoked directly. No dependency install was performed.

| App | Command | Result |
|---|---|---|
| storefront | `cd storefront && node node_modules/next/dist/bin/next build` | exit `0` |
| admin-panel | `cd admin-panel && node node_modules/vite/bin/vite.js build` | exit `0` |
| vendor-panel | `cd vendor-panel && node node_modules/vite/bin/vite.js build` | exit `0` |

TypeScript (`cd storefront && node node_modules/typescript/bin/tsc --noEmit`):

- Post-rebase tree exits `2` with `193` output lines; all are pre-existing errors (including middleware's existing `@medusajs/types` and region-loop implicit-any errors). No errors are reported in the changed cookie code, `content-pages.ts`, or `Hero.tsx`.
- All three production builds above were re-run after the rebase and exit `0`.

Backend tests: skipped intentionally. `git diff -- backend` is empty (`backend/static/` is pre-existing untracked output, not part of this work). The brief requires backend tests only when the backend diff is non-empty. Backend probes were run instead (see below).

## Live route and header verification

Production storefront served with `next start` on `http://localhost:3000` against local backend `http://localhost:9000`. Pattern `medusa|mercur|fleek` case-insensitive checked in response HTML, title, meta description, JSON-LD, and response headers.

| Route | Status | Set-Cookie | Banned hits |
|---|---|---|---|
| `/eg` | 200 | none | 0 |
| `/ar` | 200 | none | 0 |
| `/eg/faq` | 200 | none | 0 |
| `/ar/faq` | 200 | none | 0 |
| `/eg/privacy` | 200 | none | 0 |
| `/ar/privacy` | 200 | none | 0 |
| `/eg/products/iphone-15-pro-max-256gb-titanium-96-battery` | 200 | none | 0 |
| `/ar/products/iphone-15-pro-max-256gb-titanium-96-battery` | 200 | none | 0 |
| `/sitemap.xml` | 200 | none | 0 |
| `/robots.txt` | 200 | none | 0 |
| `/eg/auctions` (dynamic) | 200 | `_bidroom_cache_id` only | n/a |
| `/ar/auctions` (dynamic) | 200 | `_bidroom_cache_id` only | n/a |
| `/eg/does-not-exist-404` | 404 | `_bidroom_cache_id` only | 0 |
| `/ar/does-not-exist-404` | 404 | `_bidroom_cache_id` only | 0 |
| `/eg/blog` | 200 | none | 0 |
| `/ar/blog` | 200 | none | 0 |
| `/eg/blog/rss.xml` | 200 | none | 0 |
| `/ar/blog/rss.xml` | 200 | none | 0 |

Blog routes come from base `f160e7f`; both HTML pages and both RSS feeds return 200 with zero Set-Cookie and zero banned hits. Titles render as `Blog | BidRoom` and `المدونة | BidRoom`; RSS content-type is `application/rss+xml; charset=utf-8`. Home, FAQ, privacy, product, blog, and 404 matrices are covered for EN and AR.

Privacy rendered checks (headless Chromium against production build; full-page screenshots at 1440x900 desktop and 390x844 mobile):

- `/eg/privacy`, `/ar/privacy` desktop + mobile: zero horizontal overflow, zero rendered/text banned hits, all three `_bidroom_*` names present, zero `_medusa_*` names.
- Screenshots: `docs/fingerprint-medusa-screenshots/privacy-{eg,ar}-{desktop,mobile}.png`.

## Cookie migration fixture matrix

All 12 fixture cases passed with zero failed assertions. Script exercised live production server responses.

| Case | Route | Observed |
|---|---|---|
| Clean public EN | `/eg` | 200, zero Set-Cookie |
| Clean public AR | `/ar` | 200, zero Set-Cookie |
| All three legacy cookies on public EN | `/eg` | 200; writes `_bidroom_jwt`/`_bidroom_cart_id`/`_bidroom_cache_id` with same values; deletes all three `_medusa_*`; attributes match existing writes |
| All three legacy cookies on public AR | `/ar` | same as above |
| Clean dynamic EN | `/eg/auctions` | 200; `_bidroom_cache_id` only |
| Clean dynamic AR | `/ar/auctions` | 200; `_bidroom_cache_id` only |
| Legacy cookies on dynamic | `/eg/auctions` | writes new names with same values (cache value preserved exactly), deletes legacy |
| Both legacy and new cookies | `/eg` | new value wins; only legacy cookies deleted; new cookies not rewritten |
| Empty/malformed legacy on public | `/eg` | legacy cookies ignored and deleted; no new auth/cart/cache written |
| Malformed legacy on dynamic | `/eg/auctions` | legacy deleted; fresh `_bidroom_cache_id` generated |
| Legacy cookies on privacy | `/eg/privacy` | migrates same as public route |
| Legacy cookies on redirect | `/?legacy-test=1` | 307 to `/eg?legacy-test=1` with migration headers on redirect response |

Attribute parity observed in write/delete headers:

- `_bidroom_jwt`: `Path=/; Max-Age=604800; Secure; HttpOnly; SameSite=lax`; legacy delete same with `Max-Age=-1`.
- `_bidroom_cart_id`: `Path=/; Max-Age=604800; Secure; HttpOnly; SameSite=strict`; legacy delete same with `Max-Age=-1`.
- `_bidroom_cache_id`: `Path=/; Max-Age=86400`; legacy delete `Path=/; Max-Age=-1`.

## Valid session / cart migration and logout proof

Temporary customer rows were inserted in the local database for each test and deleted afterward; customer count was `0` before and after both runs.

Session proof:

- Request `/eg/user/orders` with legacy `_medusa_jwt` (valid customer JWT signed by local backend), `_medusa_cart_id=cart_fp_legacy_9f3a1c2b`, `_medusa_cache_id=cache_fp_legacy_7d4e2a`.
- Result: 200, signed-in orders page rendered (`No orders`, no login form), and migration headers wrote `_bidroom_jwt`/`_bidroom_cart_id`/`_bidroom_cache_id` with identical values while deleting all legacy cookies.
- Follow-up `/eg/user/orders` using only `_bidroom_jwt` + `_bidroom_cart_id`: 200, signed-in page persists. `/eg/user` with legacy cookies also rendered signed-in with migration headers.

Logout proof (headless Chromium, production storefront):

- Started with legacy auth/cart/cache cookies; `/eg/user/orders` migrated them to `_bidroom_*` with exact value preservation and rendered signed-in (`No orders`, zero login inputs).
- Clicked `Logout`; server action returned 303 to `/eg` with deletion headers for `_bidroom_jwt`, `_bidroom_cart_id`, `_medusa_jwt`, `_medusa_cart_id`.
- Remaining cookies after logout: `_bidroom_cache_id` only. Revisiting `/eg/user/orders` rendered the login form (1 email/password input). Cache id is intentionally retained.

## Fingerprint audit

Pattern: `medusa|mercur|fleek` case-insensitive.

### Source audit (all four apps, excluding `node_modules`, build output, and generated caches)

Total: `2905` source hits across the four apps. No hits remain in panel translation JSON files (`translation` hits = `0`) and no hits remain in `storefront/src/lib/content-pages.ts`.

| App | Imports/packages | Internal code/helpers/env/types | Comments | Docs/README | Total |
|---|---:|---:|---:|---:|---:|
| storefront | 119 | 47 | 2 | 0 | 168 |
| admin-panel | 1319 | 16 | 10 | 0 | 1345 |
| vendor-panel | 1016 | 16 | 8 | 0 | 1040 |
| backend | 116 | 152 | 11 | 73 | 352 |
| **Total** | **2570** | **231** | **31** | **73** | **2905** |

All remaining source hits are internal-only or report-only residuals:

- `@medusajs/*` and `@mercurjs/*` imports/types (`MedusaRequest`, `MedusaResponse`, `MedusaService`, `MedusaContainer`, etc.) — frozen packages/imports and API contracts.
- Frozen env names and declarations: `MEDUSA_BACKEND_URL`, `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`, `VITE_MEDUSA_ADMIN_BACKEND_URL`, `VITE_MEDUSA_STOREFRONT_URL`, `VITE_MEDUSA_V2`, `medusa-config.ts`.
- Internal helper/storage identifiers: `medusaError`, `MEDUSA_BACKEND_URL`, `MEDUSA_STOREFRONT_URL`, `medusa_auth_token`, `medusa_admin_theme`.
- Expected legacy cookie constants in `storefront/src/lib/cookie-names.ts` (server-only fallback/deletion table; not delivered in client bundles or rendered HTML).
- Backend scaffold READMEs, comments, seed scripts, import templates, and composer/package script names.
- Admin `edit-profile-form.tsx` has a `medusa-resources...` href inside a commented-out `<Form.Field>` block; the block is not rendered and is not present in the built bundle.
- Backend seed identity and URLs: `seller@mercurjs.com`, `MercurJS Store`, `https://mercur-connect.s3.eu-central-1.amazonaws.com/...`; default storage bucket `medusa-media`.

### Built browser assets — residual table

Storefront `.next/static` (production client bundles):

| Asset | Hits | Context | Classification / disposition |
|---|---:|---|---|
| `chunks/7557-c1cf2e9aab8edff0.js` | 2 | SDK internal `DEFAULT_JWT_STORAGE_KEY="medusa_auth_token"`; SDK debug string `Initiating Medusa client with default headers:` | Browser-delivered bytes from frozen `@medusajs/js-sdk` package, not rendered UI; package is read-only/frozen, reported for acceptance |
| `chunks/5030-3b6d831430311f05.js` | 1 | `env.MEDUSA_BACKEND_URL` fallback | Frozen env token; report-only |

No `_medusa_*` cookie names, privacy strings, titles, metadata, or other UI branding appear in storefront client assets.

Admin panel `dist` (full build):

| Asset | Hits | Context | Classification / disposition |
|---|---:|---|---|
| `assets/index-DTdDvqjO.js` | 19 | Product CSV import-template sample rows: `Medusa Coffee Mug`, `Medusa Sweatpants`, `https://medusa-public-images.s3.eu-west-1.amazonaws.com/...` | Import template; residual inventory report-only per brief (not rendered login/UI text; shipped when CSV template downloaded) |
| `assets/index-lNQySsDp.js` | 3 | `medusa_admin_theme` localStorage key; `medusa_auth_token` SDK key; SDK debug `Initiating Medusa client with default headers:` | Internal client storage key / frozen SDK debug string; not rendered UI; package read-only |
| `assets/plugins-Cd3RYKk7.js` | 1 | Query key `@medusajs/loyalty-plugin` | Internal plugin identifier; not rendered UI |
| `assets/shared-C-FN6YpH.js` | 1 | `medusa_auth_token` localStorage key | Internal client storage key; not rendered UI |

Vendor panel `dist` (full build):

| Asset | Hits | Context | Classification / disposition |
|---|---:|---|---|
| `assets/index-ERyVItBo.js` | 5 | `medusa_auth_token` SDK/localStorage key (multiple reads), SDK debug `Initiating Medusa client with default headers:`, `medusa_admin_theme` | Internal client storage keys / frozen SDK debug string; not rendered UI; package read-only |
| `assets/index-B5atUID2.js` | 19 | Semicolon-delimited CSV import-template sample rows: `Medusa Coffee Mug`, `Medusa Sweatpants`, `https://medusa-public-images.s3.eu-west-1.amazonaws.com/...` | Import template; residual inventory report-only per brief (not rendered login/UI text) |

Panel login screens (production preview builds: admin `http://localhost:4174/login`, vendor `http://localhost:4175/login?reason=Unauthorized`):

| Screen | Title | Rendered banned hits | Served assets | Served assets with hits |
|---|---|---:|---:|---|
| Admin login | `Griffin Admin` | 0 | 12 | 1 (`assets/index-lNQySsDp.js`, 3 hits) |
| Vendor login | `BidRoom Seller Panel` | 0 | 12 | 1 (`assets/index-ERyVItBo.js`, 5 hits) |

Rendered admin login body starts `Welcome to Griffin`; rendered vendor login body uses `BidRoom` and `BidRoom Seller Panel`; both have zero overflow and zero banned text/DOM hits. Screenshots: `admin-login-desktop.png`, `vendor-login-desktop.png`.

### Frozen tokens reported in bundles

- Storefront: `env.MEDUSA_BACKEND_URL`; publishable key is inlined at build time from `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` (value not renamed); runtime requests keep `x-publishable-api-key` header.
- Panel bundles: no `VITE_MEDUSA_*` env names observed; internal SDK keys `medusa_auth_token`, `medusa_admin_theme`, and `@medusajs/loyalty-plugin` remain as listed above.
- Kept frozen, not renamed: env vars `NEXT_PUBLIC_MEDUSA_BACKEND_URL`, `MEDUSA_BACKEND_URL`, publishable key vars, `x-publishable-api-key` header, npm packages/imports (`@medusajs/*`, `@mercurjs/*`), API routes and schemas.

### Residual inventory (report-only per brief)

- Seeded image URLs: `mercur-connect.s3.eu-central-1.amazonaws.com` in `backend/src/scripts/seed/seed-products.ts`.
- Seeded identity: `seller@mercurjs.com`, `MercurJS Store` in `backend/src/scripts/seed/seed-functions.ts`.
- Import templates: admin/vendor `product-import/helpers/import-template.ts` sample rows and `medusa-public-images` URLs (also emitted in browser chunks above).
- Env defaults: `backend/.env.template` (`DATABASE_URL=...mercurjs`, `S3_BUCKET=medusa-media`, `MINIO_BUCKET=medusa-media`, `MEDUSA_ADMIN_EMAIL`); default storage bucket `medusa-media` in `backend/src/config/storage.ts`.
- Email templates: bundled `@mercurjs/resend` stock template set in `node_modules` (not modified); custom BidRoom EN/AR notification copy contains no banned tokens.
- READMEs and scaffold docs: `backend/README.md`, `backend/src/{admin,api,modules,subscribers}/README.md`, etc.
- Stock backend behavior: `/health` and OpenAPI are stock; see backend probes below.

## Backend probes

Headers included `x-publishable-api-key`; results:

| Endpoint | Status | Body / result | Banned hits |
|---|---|---|---|
| `/health` | 200 | `OK` | 0 |
| `/` | 404 | Express `Cannot GET /` | 0 |
| `/documentation/json` | 404 | Express `Cannot GET /documentation/json` | 0 |
| `/openapi.json` | 404 | Express `Cannot GET /openapi.json` | 0 |
| `/store/regions` | 200 | Regions JSON | 0 |
| `/store/auctions` | 200 | `{"auctions":[],"count":0,"limit":20,"offset":0}` | 0 |
| `/admin/auth` | 401 | `{"message":"Unauthorized"}` | 0 |
| `/store/regions?x=1` | 500 | Express validation error page | 1 — stack trace contains `backend\node_modules\@medusajs\framework\...` |

No app-authored backend user-facing error string contains a banned token. The 500 case is the stock Express dev error page echoing the installed framework's stack path; backend source was not changed (report-only stock residual/observation).

## Hero CTA verification

Production storefront, headless Chromium, `isMobile` contexts at widths `360`, `375`, `390` (height `844`), EN `/eg` and AR `/ar`. Captured resting and `:hover` states of the first Hero CTA (`Browse phones` / `تصفح الموبايلات`) and measured layout.

- No horizontal page overflow in all 12 captures (`scrollWidth === viewport width`).
- CTA box remains tall/boxed: width `164` / `171.5` / `179` at 360/375/390, height `72`, border radius `8px`, mobile padding `10px` (desktop keeps `sm:p-6`).
- Label stays one line: label span height equals one line-height (`16.19`/`16.88`/`17.55px` for font sizes `10.8`/`11.25`/`11.7px`); `whitespace-nowrap` applied; no overlap with arrow (`overlapsArrow=false`); label stays inside link.
- Hover state unchanged: `#` appears (`display: inline-flex`) on the same line, background `rgb(9, 9, 9)`, text white, box dimensions unchanged. DOM Range reports two rects on hover only because the inline-flex `#` creates its own box; span height proves single line and `hero-eg-360-hover.png` visually confirms one line.
- Resting state keeps `#` hidden (`display: none`) and background transparent.
- Arabic CTA labels (`تصفح الموبايلات`, `ابدأ البيع`) also stay one line at 360/375/390 with no overflow.
- Screenshots: `docs/fingerprint-medusa-screenshots/hero-{eg,ar}-{360,375,390}-{rest,hover}.png` (12 files).

## Deviations

1. `pnpm` unusable in this environment (`untrusted mount point`); equivalent installed binaries used for `next build`, `vite build`, and `tsc`. No dependency changes.
2. Backend tests skipped because backend diff is empty per brief; backend probes were run instead.
3. Admin/vendor compiled bundles retain the residual SDK storage/debug strings, plugin key, and CSV import-template sample rows listed above; rendered login screens are clean. `node_modules` was left read-only; import-template samples are report-only residual per brief.
4. The commented-out admin usage-insights link (`medusa-resources...`) remains in source only, not shipped/rendered.
5. Dev-mode backend malformed-query 500 exposes a stock `@medusajs` framework stack path; no backend source change made (report-only).
6. Hero CTA fix intentionally shipped as its own commit, not inside the fingerprint commit.

## Rollback

Rollout target is the single storefront instance; forward deploy of the fingerprint commit is the rollout. Dual-read legacy fallback remains in code permanently and is harmless once old cookies are gone.

Rollback = revert the fingerprint commit (and, if desired, the separate Hero commit). Old code reads/writes/deletes only `_medusa_*`; cookies already migrated to `_bidroom_*` will be ignored, so signed-in users will be logged out and cart association lost. `_bidroom_cache_id` will no longer be read (old code generates `_medusa_cache_id` again, leaving old `_bidroom_cache_id` orphaned). This rollback logout is accepted for the current demo stage.
