# Content Pages Implementation Report

Date: 2026-12-31
Branch: `content-pages` (created from `master` at `42abc7c`)
Scope: storefront only. No backend changes, no new dependencies, no brand/theme/layout/header/hero/font changes.

## Delivered

### Content module and pages

- Added `storefront/src/lib/content-pages.ts` with typed EN/AR copy for all 11 slugs: `how-it-works`, `fees`, `payment`, `delivery`, `returns-disputes`, `faq`, `sell`, `about`, `contact`, `terms`, `privacy`.
- Added one shared FAQ array (11 Q&A items per locale) rendered visibly and serialized as `FAQPage` JSON-LD from the same source.
- Added `storefront/src/components/sections/ContentPage/ContentPage.tsx`:
  - `buildContentPageMetadata()` uses `buildAlternates()` and returns `title`, `description`, `alternates`, `robots` and Open Graph fields.
  - `terms` and `privacy` use `robots: { index: false, follow: true }`; all other content pages use `{ index: true, follow: true }`.
  - Draft notice is rendered visibly as `Draft — pending client approval` / `مسودة — بانتظار اعتماد العميل`.
  - Visible FAQ is rendered directly from the shared FAQ source; the inline `<script type="application/ld+json">` is serialized from the same source with `<` escaped to `\u003c`.
  - Contact page placeholder is plain text (`FILL: contact email/phone`) with a code comment; no `mailto:` link or clickable dead action.
  - Sell CTA reuses `SellNowButton`, which resolves `NEXT_PUBLIC_VENDOR_URL` with the existing `https://vendor.bidroom-eg.com` fallback.
  - Existing theme tokens/classes only (`container`, `heading-xl/md`, `text-md`, `label-md/lg`, `border rounded-sm bg-component`, logical `text-start`/`ps-5`); no new CSS or dependencies.
- Added 11 route files at `storefront/src/app/[locale]/(main)/<slug>/page.tsx`, each rendering the shared `ContentPage` and metadata helper. All inherit the existing layout with Header and Footer.
- Reused the canonical money sentence verbatim in EN and AR on `how-it-works`, `fees`, and `payment`:
  - EN: `BidRoom collects entry fees and paid Featured-tier fees. It does not hold the sale price or shipping money; those move directly between buyer and vendor.`
  - AR: `تحصّل BidRoom رسوم الدخول ورسوم الباقات المميزة المدفوعة، ولا تحتفظ بسعر البيع أو مبلغ الشحن؛ إذ ينتقل هذان المبلغان مباشرةً بين المشتري والبائع.`
- EGP values use `formatEgp` / `getIntlLocale()`; Arabic uses `ar-EG-u-nu-latn` with Western digits.
- Pages are static, no backend fetch.

### Footer and i18n

- `storefront/src/data/footerLinks.ts`: two content columns only; removed the Connect/social column, Blog link, and hash/social placeholders. Added the required targets, including `Track Order -> /user/orders`.
- `storefront/src/components/organisms/Footer/Footer.tsx`:
  - Two-column content grid (`lg:grid-cols-2`).
  - Every label resolved through the typed EN/AR dictionary; no English fallback on `/ar`.
  - Removed the hardcoded `dir="ltr"` from copyright.
  - Copyright comes from localized strings. EN: `© 2026 BidRoom. Powered by Griffin.`; AR: `© 2026 BidRoom. جميع الحقوق محفوظة. Powered by Griffin.`
  - AR mobile keeps the Latin `Powered by Griffin.` lockup unbroken via an inline `bdi`; the AR string is unchanged.
- `storefront/src/lib/storefront-i18n.ts`:
  - Updated footer labels, navigation aria labels, powered-by text and copyright in EN and AR.
  - Reworded the product page `deliveryReturnsBullets` EN/AR away from “Returns and buyer protection…” / “حماية المشتري” to describe the Returns & Disputes process with no blanket returns promise.
- All footer links preserve the locale prefix through `LocalizedClientLink`.

### Middleware and sitemap

- `storefront/src/middleware.ts`: extended `isPublicIsrPath()` allowlist to the 11 content slugs, preventing `_medusa_cache_id` Set-Cookie on EN content routes.
- `storefront/src/app/sitemap.ts`: added the 9 indexable content slugs in both locales via `forAllLocales`; `terms` and `privacy` are excluded until approval.

## Verification evidence

### Build

Command:

```bash
cd storefront
node node_modules/next/dist/bin/next build
```

Result: exit `0`. Compiled successfully; 93 static pages generated. Content routes are pre-rendered as SSG for both locales (`/eg/<slug>` and `/ar/<slug>`, 1h revalidate).

The literal brief command `pnpm build` could not run in this environment; see Deviations.

### TypeScript

Commands:

```bash
cd storefront
node node_modules/typescript/bin/tsc --noEmit
```

- Baseline at `42abc7c` (run by temporarily stashing `storefront/src` changes) and current tree both report `191` source error lines; `Compare-Object` difference is `0`.
- Total current output is `193` lines / `191` error lines; minimal `tsc` exit code is `2` in both baseline and current.
- Zero errors are in new content files (`content-pages.ts`, `ContentPage.tsx`, the 11 new route files). The touched `middleware.ts` retains its two pre-existing errors (missing `@medusajs/types` and implicit `any` at the pre-existing region loop); no new errors were introduced.
- The baseline worktree run also saw 33 additional lines from stale `.next/types` generated route files; excluding generated `.next/types`, the 191 source error lines are identical to the current tree.
- Pre-existing cause of most type noise: `@medusajs/types` is not installed in the existing incomplete `node_modules`. `next build` ignores TypeScript/ESLint errors by config, so this check is reported separately.

### Banned-copy grep

Scanned `storefront/src` recursively (347 files). Patterns checked:

`href="/eg#`, `href="/ar#`, `facebook.com`, `instagram.com`, `linkedin.com`, `x.com`, `tiktok.com`, `escrow`, `buyer protection`, `حماية المشتري`

Result: `0` hits for every pattern.

### Route, metadata and schema checks

Checked 22 locale URLs (11 routes × `eg`/`ar`) against the production build on `http://localhost:3000`:

- All 22 returned HTTP `200` with `0` `Set-Cookie` headers (both `eg` and `ar`).
- All 22 had the expected `lang`/`dir`: `en`/`ltr` for `eg`, `ar`/`rtl` for `ar`.
- All 22 had non-empty title, meta description, self canonical URL, and three hreflang links (`en-EG`, `ar-EG`, `x-default`) with exact URL matches.
- `terms` and `privacy`: `robots` meta = `noindex, follow`, draft header present in both locales, absent from sitemap in both locales.
- Other 9 slugs: `robots` meta = `index, follow`; all 9 present in sitemap in both locales.
- Canonical money sentence found verbatim in both locales on `how-it-works`, `fees`, and `payment`.
- FAQ page: one JSON-LD script per locale, 11 JSON-LD Q&A items equal 11 visible FAQ sections exactly in both locales (question and answer strings identical after HTML decoding).

| Slug | EG | AR | Robots EN/AR | Extra checks |
|---|---|---|---|---|
| `how-it-works` | 200, 0 cookies | 200, 0 cookies | `index, follow` | canonical money sentence EN+AR |
| `fees` | 200, 0 cookies | 200, 0 cookies | `index, follow` | canonical money sentence EN+AR |
| `payment` | 200, 0 cookies | 200, 0 cookies | `index, follow` | canonical money sentence EN+AR |
| `delivery` | 200, 0 cookies | 200, 0 cookies | `index, follow` | metadata/hreflang OK |
| `returns-disputes` | 200, 0 cookies | 200, 0 cookies | `index, follow` | metadata/hreflang OK |
| `faq` | 200, 0 cookies | 200, 0 cookies | `index, follow` | JSON-LD = visible FAQ, 11/11 both locales |
| `sell` | 200, 0 cookies | 200, 0 cookies | `index, follow` | SellNowButton CTA |
| `about` | 200, 0 cookies | 200, 0 cookies | `index, follow` | metadata/hreflang OK |
| `contact` | 200, 0 cookies | 200, 0 cookies | `index, follow` | plain `FILL: contact email/phone`, no `mailto:` |
| `terms` | 200, 0 cookies | 200, 0 cookies | `noindex, follow` | draft header EN+AR; absent from sitemap |
| `privacy` | 200, 0 cookies | 200, 0 cookies | `noindex, follow` | draft header EN+AR; all 3 cookie names; absent from sitemap |

Sitemap summary: 52 `<loc>` entries total; the 18 content URLs (9 indexable slugs × 2 locales) are present and both `terms`/`privacy` locale URLs are absent.

### Screenshots

Saved in `docs/content-pages-screenshots/` with the required filename pattern and a full `file/route/locale/viewport` table in `docs/content-pages-screenshots/README.md`.

- 48 PNG files total: 44 page captures (11 slugs × 2 locales × 2 viewports) + 4 footer captures (`footer-<eg|ar>-<desktop|mobile>.png`).
- Desktop: `1440x900`; mobile: `390x844`.
- All 44 page captures checked programmatically: `scrollWidth === clientWidth` (zero horizontal overflow), 22 `lang="en" dir="ltr"`, 22 `lang="ar" dir="rtl"`.
- Visual contact-sheet inspection covered both locales at desktop and mobile plus all four footer captures; no clipped footer, overflow, or broken RTL layout observed.

### Footer click checks

Every footer link was clicked in both locales from the rendered production build; all 24 clicks navigated to the expected localized path.

| EN label | AR label | Target | Result |
|---|---|---|---|
| How It Works | كيف يعمل BidRoom | `/<locale>/how-it-works` | OK both locales |
| Fees | الرسوم | `/<locale>/fees` | OK both locales |
| Payment | الدفع | `/<locale>/payment` | OK both locales |
| Delivery | التوصيل | `/<locale>/delivery` | OK both locales |
| Returns & Disputes | الإرجاع والنزاعات | `/<locale>/returns-disputes` | OK both locales |
| FAQs | الأسئلة الشائعة | `/<locale>/faq` | OK both locales |
| Track Order | تتبع الطلب | `/<locale>/user/orders` | OK both locales; see auth states below |
| Sell on BidRoom | البيع على BidRoom | `/<locale>/sell` | OK both locales |
| About | من نحن | `/<locale>/about` | OK both locales |
| Contact | تواصل معنا | `/<locale>/contact` | OK both locales |
| Terms | الشروط | `/<locale>/terms` | OK both locales |
| Privacy | الخصوصية | `/<locale>/privacy` | OK both locales |

Track Order authentication states:

- Signed-out: clicking Track Order lands on `/eg/user/orders` with the sign-in form (h1 `Log in to your account`) and `/ar/user/orders` with the Arabic sign-in form (h1 `تسجيل الدخول إلى حسابك`). There is no separate `/sign-in` route in this storefront; the sign-in form is rendered in place at `/user/orders`.
- Signed-in: a temporary test buyer was used to load an authenticated session. Clicking Track Order in both locales landed on `/eg/user/orders` and `/ar/user/orders` with the authenticated Orders view and account navigation (no login form). The temporary customer and auth rows were deleted after verification; customer count returned to `0`.

## Deviations and environment notes

1. **`pnpm` unavailable in the environment.** The executable fails before running with `The path cannot be traversed because it contains an untrusted mount point.` (global pnpm junction under AppData). The literal `cd storefront && pnpm build` and `pnpm exec tsc --noEmit` commands could not be executed. Equivalent installed binaries were run directly: `node node_modules/next/dist/bin/next build` and `node node_modules/typescript/bin/tsc --noEmit`. No dependencies were installed or changed.
2. **No seeded demo buyer exists in the local database.** `customer` count was `0` (auth identities: one admin + three sellers). The required signed-in Track Order check was therefore run with a temporary customer (`content-pages-buyer@bidroom.test`), verified in both locales, then removed from `customer` / `provider_identity` / `auth_identity`; customer count is back to `0`. A seeded demo buyer still needs to be supplied by the owner/operator if the demo flow is expected to be reusable without creating an account.
3. **Track Order signed-out behaviour.** The link navigates to `/<locale>/user/orders`, which renders the sign-in form in place (h1 in the table above); it is not a redirect to a distinct sign-in URL because no such route exists. This satisfies the sign-in landing requirement functionally.
4. **Authenticated `/ar/user/orders` body copy.** The existing Orders page content on `/ar/user/orders` still renders pre-existing English `ORDERS` / `NO ORDERS` labels from the out-of-scope orders UI; the header, account navigation and footer are localized. Left untouched per storefront scope freeze.
5. **Local vendor URL.** `storefront/.env.local` sets `NEXT_PUBLIC_VENDOR_URL=http://localhost:5173` for local verification; the `SellNowButton` code fallback remains `https://vendor.bidroom-eg.com` unchanged. No brand/layout changes were made.

## Placeholder register

No legal entity, address, licence, or contact details exist in the repo; none were invented. Exact tokens used in the content module (visible in the built pages where noted):

| Exact token | Where it appears | Owner to supply |
|---|---|---|
| `FILL: contact` | `about` and `privacy` body copy in EN and AR | Client / owner (Youssef): official support contact details |
| `FILL: contact email/phone` | Contact page rendered plain text (`CONTACT_PLACEHOLDER`), both locales; no mailto or dead link | Client / owner (Youssef): official support email and phone number |
| `FILL: legal-entity` | `about`, `terms` and `privacy` in EN and AR | Client / owner with legal counsel: registered legal entity name, registration details, business address, privacy contact |
| `FILL: payment-rails` | `payment` page and FAQ payment answer in EN and AR; InstaPay and Vodafone Cash are named as examples only | Client / owner (Youssef): confirmed list of accepted prepaid transfer rails |
| `FILL: social-urls` | `about` page in EN and AR; social links remain removed from the footer until supplied | Owner (Youssef): real official social media URLs |

## Arabic terminology

Arabic copy is Modern Standard Arabic with the following Egyptian/existing-UI terms retained for consistency with shipped interfaces:

| Arabic term | English meaning |
|---|---|
| `رسوم الدخول` | entry fees |
| `تحويل مسبق` | prepaid transfer |
| `الدفع عند الاستلام` | cash on delivery |
| `مميز` / `الباقات المميزة` | Featured / Featured tiers |
| `إنستاباي` | InstaPay |
| `فودافون كاش` | Vodafone Cash |
| `نزاع` / `النزاعات` | dispute / disputes |
| `صاحب المنصة` | platform owner / operator |
| `الفائز` | winner / winning bidder |
| `البائع` | vendor / seller |
| `المشتري` | buyer |
| `ضريبة القيمة المضافة` | VAT |
| `مسودة` | draft |

Western digits are used in Arabic copy via `formatEgp` / `getIntlLocale()` (`ar-EG-u-nu-latn`).

## Changed files

- `storefront/src/lib/content-pages.ts` (new): typed EN/AR content, FAQ source, canonical money sentence, draft notices, placeholder constants, JSON-LD builder.
- `storefront/src/components/sections/ContentPage/ContentPage.tsx` (new): shared metadata builder and page renderer.
- `storefront/src/app/[locale]/(main)/{how-it-works,fees,payment,delivery,returns-disputes,faq,sell,about,contact,terms,privacy}/page.tsx` (new): 11 route files.
- `storefront/src/data/footerLinks.ts`: two content columns, required links, removed socials/Blog.
- `storefront/src/components/organisms/Footer/Footer.tsx`: localized two-column footer, removed Connect and hardcoded copyright direction, AR lockup isolation.
- `storefront/src/lib/storefront-i18n.ts`: footer strings/copyright EN+AR and product returns bullet rewording.
- `storefront/src/middleware.ts`: public ISR allowlist for the 11 content slugs.
- `storefront/src/app/sitemap.ts`: indexable content page entries for both locales.
- `docs/content-pages-report.md` (new): this report.
- `docs/content-pages-screenshots/` (new): 48 screenshots plus `README.md` table.
