# Auction Patch RTL Screenshots

Captured in Arabic against the local auction fixture (`auc_rtlfix1`, `bid_rtlfix1`) plus the cart/checkout fixture (`cart_01MAY1TVT2XSCS9T2JAFW5Y1R4`).

Final run: **109 screenshots** (`01`–`109`). Captures `01`–`74` cover the Arabic RTL page set against the fixtures above; all `01`–`74` were recaptured against the final build. Proof captures `75`–`109` cover EN/AR hero parity, tall boxed hero CTAs default+hover (desktop and mobile), header+hero parity, wordmark identity, admin/vendor reset polish, pagination, the admin forgot-password line, and the Fix-5 header `SELL NOW` / `ابدأ البيع` CTA parity (desktop + 390, zoomed crops). All Arabic page captures (`01`–`74`) verified with `lang=ar`, `dir=rtl`, zero document horizontal overflow, zero console/page errors, no English `Show password` / `Hide password` text, and **zero Arabic-Indic digits** (prices, counts, countdown, and pagination render Western digits everywhere, including admin and vendor auction pages). No page redirected unexpectedly; the only `?reason=Unauthorized` URLs are the intentional vendor unauthorized-banner captures (`73`/`74`). Proof captures were measured for parity (hero geometry, fonts, wordmark SHA-256, pagination matrices) with zero console errors.

## Storefront `/ar`

| File | Route | Viewport |
| --- | --- | --- |
| `01-storefront-ar-home-desktop.png` | `/ar` | 1440×900 |
| `02-storefront-ar-auctions-desktop.png` | `/ar/auctions` | 1440×900 |
| `03-storefront-ar-auction-detail-desktop.png` | `/ar/auctions/auc_rtlfix1` | 1440×900 |
| `04-storefront-ar-my-bids-desktop.png` | `/ar/user/bids` (authenticated customer fixture) | 1440×900 |
| `05-storefront-ar-categories-desktop.png` | `/ar/categories` | 1440×900 |
| `06-storefront-ar-product-desktop.png` | `/ar/products/iphone-15-pro-max-256gb-titanium-96-battery` | 1440×900 |
| `07-storefront-ar-home-mobile.png` | `/ar` | 390×844 |
| `08-storefront-ar-auctions-mobile.png` | `/ar/auctions` | 390×844 |
| `09-storefront-ar-auction-detail-mobile.png` | `/ar/auctions/auc_rtlfix1` | 390×844 |
| `10-storefront-ar-my-bids-mobile.png` | `/ar/user/bids` (authenticated customer fixture) | 390×844 |
| `11-storefront-ar-categories-mobile.png` | `/ar/categories` | 390×844 |
| `12-storefront-ar-product-mobile.png` | `/ar/products/iphone-15-pro-max-256gb-titanium-96-battery` | 390×844 |
| `24-storefront-ar-category-phones-desktop.png` | `/ar/categories/phones` | 1440×900 |
| `25-storefront-ar-category-phones-mobile.png` | `/ar/categories/phones` | 390×844 |
| `26-storefront-ar-search-desktop.png` | `/ar/categories?query=iphone` | 1440×900 |
| `27-storefront-ar-search-mobile.png` | `/ar/categories?query=iphone` | 390×844 |
| `28-storefront-ar-search-empty-desktop.png` | `/ar/categories?query=zzzzzz` | 1440×900 |
| `29-storefront-ar-search-empty-mobile.png` | `/ar/categories?query=zzzzzz` | 390×844 |
| `30-storefront-ar-register-desktop.png` | `/ar/user/register` | 1440×900 |
| `31-storefront-ar-register-mobile.png` | `/ar/user/register` | 390×844 |
| `32-storefront-ar-reset-password-desktop.png` | `/ar/reset-password` | 1440×900 |
| `33-storefront-ar-reset-password-mobile.png` | `/ar/reset-password` | 390×844 |
| `65-storefront-ar-cart-desktop.png` | `/ar/cart` (authenticated customer + cart fixture) | 1440×900 |
| `66-storefront-ar-cart-mobile.png` | `/ar/cart` (authenticated customer + cart fixture) | 390×844 |
| `67-storefront-ar-cart-drawer-open-desktop.png` | `/ar` with cart dropdown open | 1440×900 |
| `68-storefront-ar-cart-drawer-open-mobile.png` | `/ar` with cart dropdown open | 390×844 |
| `69-storefront-ar-user-dropdown-open-desktop.png` | `/ar` with user dropdown open | 1440×900 |
| `70-storefront-ar-user-dropdown-open-mobile.png` | `/ar` with user dropdown open | 390×844 |
| `71-storefront-ar-login-desktop.png` | `/ar/user` (login) | 1440×900 |
| `72-storefront-ar-login-mobile.png` | `/ar/user` (login) | 390×844 |

## Admin panel — Arabic RTL

Titles render as `لوحة تحكم Griffin`.

| File | Route | Viewport |
| --- | --- | --- |
| `13-admin-auctions-list-ar.png` | `/auctions` | 1440×900 |
| `14-admin-entry-fees-ar.png` | `/auctions/entry-fees` | 1440×900 |
| `15-admin-tier-purchases-ar.png` | `/auctions/tier-purchases` | 1440×900 |
| `16-admin-disputes-ar.png` | `/auctions/disputes` | 1440×900 |
| `17-admin-ledger-ar.png` | `/auctions/ledger` | 1440×900 |
| `18-admin-auction-settings-ar.png` | `/auctions/settings` | 1440×900 |
| `19-admin-vendor-billing-ar.png` | `/auctions/vendor-billing` | 1440×900 |
| `34-admin-login-ar-desktop.png` | `/login` | 1440×900 |
| `35-admin-login-ar-mobile.png` | `/login` | 390×844 |
| `36-admin-sellers-ar-desktop.png` | `/sellers` | 1440×900 |
| `37-admin-sellers-ar-mobile.png` | `/sellers` | 390×844 |
| `38-admin-requests-ar-desktop.png` | `/requests` | 1440×900 |
| `39-admin-requests-ar-mobile.png` | `/requests` | 390×844 |
| `40-admin-messages-ar-desktop.png` | `/messages` | 1440×900 |
| `41-admin-messages-ar-mobile.png` | `/messages` | 390×844 |
| `42-admin-auctions-list-ar-mobile.png` | `/auctions` | 390×844 |
| `43-admin-entry-fees-ar-mobile.png` | `/auctions/entry-fees` | 390×844 |
| `44-admin-tier-purchases-ar-mobile.png` | `/auctions/tier-purchases` | 390×844 |
| `45-admin-disputes-ar-mobile.png` | `/auctions/disputes` | 390×844 |
| `46-admin-ledger-ar-mobile.png` | `/auctions/ledger` | 390×844 |
| `47-admin-auction-settings-ar-mobile.png` | `/auctions/settings` | 390×844 |
| `48-admin-vendor-billing-ar-mobile.png` | `/auctions/vendor-billing` | 390×844 |

## Vendor panel — Arabic RTL

Titles render as `لوحة بائعي BidRoom`. Vendor auth fields are LTR inside the RTL layout.

| File | Route | Viewport |
| --- | --- | --- |
| `20-vendor-auctions-list-ar.png` | `/auctions` | 1440×900 |
| `21-vendor-auction-create-ar.png` | `/auctions/create` | 1440×900 |
| `22-vendor-auction-detail-ar.png` | `/auctions/auc_rtlfix1` | 1440×900 |
| `23-vendor-tier-purchases-ar.png` | `/auctions/tiers` | 1440×900 |
| `49-vendor-login-ar-desktop.png` | `/login` | 1440×900 |
| `50-vendor-login-ar-mobile.png` | `/login` | 390×844 |
| `51-vendor-register-ar-desktop.png` | `/register` | 1440×900 |
| `52-vendor-register-ar-mobile.png` | `/register` | 390×844 |
| `53-vendor-reset-password-ar-desktop.png` | `/reset-password` | 1440×900 |
| `54-vendor-reset-password-ar-mobile.png` | `/reset-password` | 390×844 |
| `55-vendor-dashboard-ar-desktop.png` | `/dashboard` | 1440×900 |
| `56-vendor-dashboard-ar-mobile.png` | `/dashboard` | 390×844 |
| `57-vendor-messages-ar-desktop.png` | `/messages` | 1440×900 |
| `58-vendor-messages-ar-mobile.png` | `/messages` | 390×844 |
| `59-vendor-requests-ar-desktop.png` | `/requests` | 1440×900 |
| `60-vendor-requests-ar-mobile.png` | `/requests` | 390×844 |
| `61-vendor-auctions-list-ar-mobile.png` | `/auctions` | 390×844 |
| `62-vendor-auction-create-ar-mobile.png` | `/auctions/create` | 390×844 |
| `63-vendor-auction-detail-ar-mobile.png` | `/auctions/auc_rtlfix1` | 390×844 |
| `64-vendor-tier-purchases-ar-mobile.png` | `/auctions/tiers` | 390×844 |
| `73-vendor-login-unauthorized-ar-desktop.png` | `/login?reason=Unauthorized` (unauthorized banner) | 1440×900 |
| `74-vendor-login-unauthorized-ar-mobile.png` | `/login?reason=Unauthorized` (unauthorized banner) | 390×844 |

## Fix 3 / Fix 4 proof captures

| File | Route / proof | Viewport |
| --- | --- | --- |
| `75-storefront-en-hero-desktop.png` | `/eg` hero section (EN) | 1440×900 viewport |
| `76-storefront-ar-hero-desktop.png` | `/ar` hero section (AR) | 1440×900 viewport |
| `77-storefront-en-hero-mobile.png` | `/eg` hero section (EN mobile) | 390×844 viewport |
| `78-storefront-ar-hero-mobile.png` | `/ar` hero section (AR mobile) | 390×844 viewport |
| `79-proof-hero-en-ar-side-by-side-desktop.png` | EN/AR hero sections side by side (2881×620) | 1440×900 viewport each |
| `80-proof-header-hero-en-ar-side-by-side-desktop.png` | EN/AR header + hero side by side (2881×940) | 1440×900 viewport each |
| `81-proof-header-en-ar-side-by-side-desktop.png` | EN/AR header only side by side (2881×202) | 1440×900 viewport each |
| `82-proof-wordmark-en.png` | Storefront header BidRoom wordmark (EN) | 136×32 element |
| `83-proof-wordmark-ar.png` | Storefront header BidRoom wordmark (AR) | 136×32 element |
| `84-admin-reset-password-ar-desktop.png` | Admin `/reset-password` (AR) | 1440×900 |
| `85-admin-reset-password-ar-mobile.png` | Admin `/reset-password` (AR mobile) | 390×844 |
| `86-storefront-ar-pagination-desktop.png` | `/ar/categories` pagination crop | 1440×900 viewport |
| `87-storefront-ar-pagination-mobile.png` | `/ar/categories` pagination crop | 390×844 viewport |
| `88-storefront-en-pagination-desktop.png` | `/eg/categories` pagination crop | 1440×900 viewport |
| `89-storefront-en-pagination-mobile.png` | `/eg/categories` pagination crop | 390×844 viewport |
| `90-hero-boxed-en-desktop-default.png` | `/eg` hero tall boxed CTAs default crop (EN) | 1440×900 viewport |
| `91-hero-boxed-ar-desktop-default.png` | `/ar` hero tall boxed CTAs default crop (AR) | 1440×900 viewport |
| `92-hero-boxed-en-mobile-default.png` | `/eg` hero tall boxed CTAs default crop (EN mobile) | 390×844 viewport |
| `93-hero-boxed-ar-mobile-default.png` | `/ar` hero tall boxed CTAs default crop (AR mobile) | 390×844 viewport |
| `94-proof-hero-boxed-en-ar-desktop-default.png` | EN/AR tall boxed CTAs default side by side | 1440×900 viewport each |
| `95-proof-hero-boxed-en-ar-mobile-default.png` | EN/AR tall boxed CTAs default side by side (mobile) | 390×844 viewport each |
| `96-proof-admin-forgot-line-ar-desktop.png` | Admin login forgot-password line crop (AR) | 1440×900 viewport |
| `97-proof-admin-forgot-line-ar-mobile.png` | Admin login forgot-password line crop (AR mobile) | 390×844 viewport |
| `98-hero-boxed-en-desktop-hover.png` | `/eg` hero first tall boxed CTA hover: `#`, white label, arrow far right (EN) | 1440×900 viewport |
| `99-hero-boxed-ar-desktop-hover.png` | `/ar` hero first tall boxed CTA hover: `#`, white label, arrow far left pointing left (AR) | 1440×900 viewport |
| `100-hero-boxed-en-mobile-hover.png` | `/eg` hero first tall boxed CTA hover (EN mobile) | 390×844 viewport |
| `101-hero-boxed-ar-mobile-hover.png` | `/ar` hero first tall boxed CTA hover (AR mobile) | 390×844 viewport |
| `102-proof-hero-boxed-en-ar-desktop-hover.png` | EN/AR tall boxed first CTA hover side by side | 1440×900 viewport each |
| `103-proof-hero-boxed-en-ar-mobile-hover.png` | EN/AR tall boxed first CTA hover side by side (mobile) | 390×844 viewport each |
| `104-storefront-en-header-desktop.png` | `/eg` header (EN) | 1440×900 viewport |
| `105-storefront-ar-header-desktop.png` | `/ar` header (AR) | 1440×900 viewport |
| `106-storefront-en-header-mobile.png` | `/eg` header (EN mobile) | 390×844 viewport |
| `107-storefront-ar-header-mobile.png` | `/ar` header (AR mobile) | 390×844 viewport |
| `108-proof-header-cta-en-ar-desktop-zoom.png` | EN/AR header `SELL NOW` vs `ابدأ البيع` pill crops at 2× | 1440×900 viewport each |
| `109-proof-header-en-ar-mobile-zoom.png` | EN/AR 390 header crops at 2× | 390×844 viewport each |

### Fix 3 / Fix 4 measurements

- **Hero CTAs (restored tall boxed panels, live parity):** desktop `h-[144px]`, `w-1/2`, `rounded-sm` (`8px`), `p-6` (24px inset), `flex justify-between items-end`; white default (`bg-content`, text `rgb(9, 9, 9)`, label bottom-left, `#` hidden, arrow white-on-white and not visible). Hover inverts to `rgb(9, 9, 9)` background with white label, shows `#` inline (`#BROWSE PHONES`), arrow white and parked far right on the same bottom baseline. Measured EN desktop matches live `https://bidroom-eg.com/eg`: image 688×516 at (32,214), heading panel 688×372 at (720,214), CTAs 344×144 at y=586, x=720/1064; labels y=681, arrow x=1015/1359 (24px right inset). Mobile CTAs 179×72 at y=520, x=16/195.
- **Hero CTAs AR mirror:** RTL puts the heading panel on the left and image on the right; CTAs 344×144 at y=586, x=32/376 (first CTA right, label bottom-right inset 24px). Hover `#` appears at the right edge, arrow is at the far left (`matrix(-1, 0, 0, 1, 0, 0)`, pointing left), same invert colors and baseline. Mobile AR CTAs 179×72 at y=448, x=16/195; label wraps on the browse CTA as on live. No horizontal overflow, zero console errors, zero visible `#` by default in EN/AR desktop+mobile. Proofs: `75`–`81` (parity), `90`–`95` (default), `98`–`103` (hover).
- **Hero AR period:** last letter `ر` right edge 104.5625px; period x 101.109375px, width 3.46875px → gap `-0.02px` (attached), desktop and mobile; paragraph is one line on desktop, two on mobile.
- **Fonts / wordmark:** EN h1/p/logo/price render `Funnel Display Light`; AR h1 is `IBM Plex Sans Arabic Medium` for Arabic glyphs (Latin runs stay Funnel Display), AR p `IBM Plex Sans Arabic Light`; hierarchy is identical `h1 48px/500`, `p 16px/300`, `logo 32px/800`. Wordmark PNG SHA-256 EN = AR = `b3833b934efed3ad0f0448da2c600116d06ab1cc617d5ebf26a85d3bf7157918` (1832 bytes each), box 136.14×32 at y=20.
- **Pagination:** AR previous `الصفحة السابقة` matrix `(0, -1, 1, 0, 0, 0)` points right; AR next `الصفحة التالية` matrix `(0, 1, -1, 0, 0, 0)` points left; EN previous points left, EN next points right.
- **English product titles:** `dir=ltr`, computed `direction: ltr`, `text-align: right` in RTL (left in LTR), `ellipsis`/`nowrap`, and title/price outer edges match on `/ar`, `/ar/categories`, and `/ar/categories/phones` (and mirrored on EN). Live-auction cards use the same treatment.
- **Vendor unauthorized banner:** `?reason` is trimmed + lowercased before comparison; capital-R `?reason=Unauthorized` and lowercase both render `وصول غير مصرح به` on first load in Arabic and `Unauthorized access` in English. The banner is a full-width RTL flow layout (`dir=rtl`, no horizontal overflow), body text spans the available width, and the close button carries `aria-label="إغلاق"`/`Close`. Captures `73`/`74` use the capital-R URL.
- **Admin / vendor reset:** 340px card, subtle page background, Arabic email label, LTR `name@example.com` placeholder, consistent link color `rgb(59, 130, 246)`.
- **Admin forgot-password line:** single line with `ms-1.5` spacing before the reset link and `line-height: 24px`; captured in `96`/`97` and live admin login `34`/`35`.
- **Vendor auth no overflow / footer:** vendor `/login` and `/reset-password` at 1440×900, 390×844, and 390×600 have `scrollWidth == clientWidth` (1440/1440, 390/390), footer lockup unclipped, banner body width 291px inside 340px alert, close button 20×20 with `aria-label="إغلاق"`; clicking close removes the alert. Admin login first load with `lng=ar` cookie or localStorage paints `lang=ar`, `dir=rtl`, and language selector at top-left (x=16, y=16) before app mount.
- **Vendor bidder masking:** backend `bidder_label: "Bidder #N"` is localized to `المزايد #N` in the vendor auction detail table; `22`/`63` show `المزايد #1` with no English chrome.
- **Early RTL bootstrap:** admin and vendor `index.html` apply `lang=ar`/`dir=rtl` from the persisted `lng` cookie/localStorage before the app bundle paints, so the language selector and page direction are already mirrored on first load.

### Fix 5 header CTA measurements

- **EN `/eg` `SELL NOW` (desktop):** rect `x=32, y=17, w=159.89, h=38`; padding `8px 16px 8px 48px`; font `14px / 700`, line-height `22px`; radius `8px`; bg `rgb(9, 9, 9)`, text `rgb(247, 247, 247)`; text rect `x=80, y=27, w=71.89, h=18`, center delta `+4px`; arrow `20×20` at `x=155.89, y=26` same right-side content slot, `opacity: 0`, `transform: none`.
- **AR `/ar` `ابدأ البيع` (desktop):** rect `x=1271.67, y=17, w=136.33, h=38`; padding `8px 48px 8px 16px` (mirrored: `rtl:pl-4` = `16px`, arrow slot `48px` on the left); same `14px / 700`, line-height `22px`, radius `8px`, bg `rgb(9, 9, 9)`, text `rgb(247, 247, 247)`; text rect `x=1311.67, y=27, w=48.33, h=18`, center delta `-4px` (mirror of EN `+4px`); arrow `20×20` at `x=1287.67, y=26` on the left slot, `opacity: 0`, `transform: matrix(-1, 0, 0, -1, 0, 0)` (180° rotation).
- **Arrow parity:** EN arrow is present but hidden at `opacity: 0` until group hover, occupying the right content slot; AR uses the identical hidden arrow rotated 180° into the left content slot. No extra arrow added; presence matches.
- **Mobile 390:** header CTA is hidden below `lg` in both locales (`rect 0×0`), matching live behavior; header height `162px`, `scrollWidth == clientWidth == 390`, zero console/page errors in both locales (`106`/`107`/`109`).
- **Zoom proofs:** `108` pairs 2× crops of the EN and AR pill; `109` pairs 2× crops of the EN and AR 390 header.

## Zero-leftovers audit

Audit run over all **74** base page captures (`01`–`74`): **0** pages with `lang != ar`, `dir != rtl`, `overflowX`, console/page errors, English `Show/Hide password`, or Arabic-Indic digits.

DB fixture data and identifiers stay Latin by design. The remaining Latin tokens (72 unique phrases in the DOM audit) fall into these non-chrome categories:

| Category | Tokens | Where |
| --- | --- | --- |
| Brand and rebrand wordmarks | `BidRoom`, `Griffin`, `BidRoom.` | Storefront header/footer, admin/vendor panels; `POWERED BY Griffin` lockup stays Latin per `docs/REBRAND-SPEC.md` (only its `alt`/`title` are localized) |
| Language switcher labels | `EN`, `AR`, `English` | Storefront header, admin/vendor auth switchers |
| Country code | `EG` | Storefront shipping selector and `/ar` header |
| External service names | `Stripe Connect`, `TalkJS`, `Facebook`, `Instagram`, `LinkedIn`, `API` | Vendor sidebar/messages, storefront footer, tier-purchase copy |
| Data identifiers and technical fields | `auc_rtlfix1`, `prod_01...`, `sel_01...`, `TALK_JS_APP_ID`, `admin@local.test`, `bidroom.eg`, `iphone`, `zzzzzz` | Fixture/DB IDs, env-var hint, emails, domains, search terms |
| Seller/store/product fixture content | `Cairo Mobile Hub`, `Tarek Mansour`, `Cairo Mobile Hub`, `Alexandria Phones`, `Maadi Tech Store`, `iPhone 15 Pro Max...`, `Samsung Galaxy S24 Ultra...`, `Like New`, `Sealed New`, grades, battery text, product descriptions/attributes | English database fixture rendered as content |
| Auth fixture values | `A admin`, `A`, `B BidRoom`, `cairo-mobile`, `alex-phones`, `maadi-tech` | Fixture account names/slugs shown in authenticated captures |

No UI labels, buttons, headings, badges, table chrome, pagination, dates, statuses, empty states, auth forms or validation strings remain in English in the captured Arabic pages.

## Deviations

- Product titles, descriptions, attributes and seller/store names come from the English database fixture; they are data, not interface chrome, and were left untranslated.
- `Stripe Connect` is kept as the vendor payment-provider brand name; `TalkJS` and `TALK_JS_APP_ID` are external-service identifiers; social footer links use the brand names.
- Admin sidebar store name `BidRoom` is loaded from backend `store.name`.
- `Griffin` branding on admin login and `POWERED BY Griffin` on vendor/storefront auth follow `docs/REBRAND-SPEC.md`; the lockup remains Latin and only its alt/title text is Arabic-localized.
- `Show password` / `Hide password` accessibility text is localized via a custom `PasswordInput` in both panels instead of the `@medusajs/ui` input's hardcoded English `sr-only` label.
- Western digits are enforced everywhere, including admin `formatMoney` (`ar-EG-u-nu-latn`) and vendor `formatEgp` (`ar-EG-u-nu-latn`), plus storefront `getIntlLocale` (`ar-EG-u-nu-latn`).
- Forgot-password link request flow is out of scope per prompt; no request flow exists.
- Cart drawer captures (`67`/`68`) are the header cart dropdown opened by hover; user dropdown captures (`69`/`70`) open the authenticated account menu.
- Vendor `73`/`74` intentionally show the `?reason=Unauthorized` (capital-R) login banner; the handler normalizes the value case-insensitively so the production redirect works.
- **Hero CTAs restored (Fix-4 correction):** the prior Fix-3 pills were removed in favor of the live tall boxed panels; EN default matches `https://bidroom-eg.com/eg` geometry and hover, and AR is the mirrored equivalent. No pill files remain in the proof set. The default arrow SVG is present with live's white fill on the white surface, so it is visually absent until hover exactly as on live; `#` is `display:none` until hover.
- **Admin `/requests` blank body (pre-existing):** desktop capture has the Arabic page title/shell only; mobile capture body length is 7 (`الطلبات` only). No console or API errors; the route renders no request data in the current fixture, independent of RTL.
- **Admin/vendor `/messages` TalkJS notice:** both panels show the existing `TALK_JS_APP_ID` environment-identifier message when no TalkJS app ID is configured; the surrounding chrome is Arabic and the identifier is a config key.
- Product titles, descriptions, attributes and seller/store names are English DB fixture data, not UI chrome; English product titles inside RTL grids are `dir=ltr` with right-edge alignment and truncation, matching price edges on storefront home, categories, and home live-auction cards.
- Admin reset card polish and vendor reset email placeholder are proven in `84`/`85` and refreshed `53`/`54`.
- English product title handling in RTL was applied to both `ProductCard` and `AuctionCard` so home live-auction rows match the categories grid.
- Vendor auction detail bid rows localize the backend mask `Bidder #N` to `المزايد #N`, verified in `22` and `63`.
- **Header CTA (Fix-5):** AR header `ابدأ البيع` label is centered in the black pill (mirrored text-center delta `-4px` vs EN `+4px`, same height/radius/font weight). Deviation from EN padding `8px 16px 8px 48px` is only the mirrored direction (`8px 48px 8px 16px`) because it preserves the same 48px arrow slot; width differs (`136.33` vs `159.89`) solely from text measurement. Header CTA remains hidden at 390 in both locales (`hidden lg:block`), matching live.

## Final verification

- Storefront: `node node_modules\next\dist\bin\next build` (compiled clean), served with `next start -p 3000`.
- Admin panel: `cmd /c "node_modules\.bin\tsup.cmd && node_modules\.bin\vite.cmd build && node .\scripts\generate-types.js"` (clean).
- Vendor panel: `cmd /c "node_modules\.bin\vite.cmd build && node_modules\.bin\tsup.cmd && node .\scripts\generate-types.js"` (clean).
- Backend: `cmd /c "node_modules\.bin\medusa.cmd build"` (completed successfully); integration Jest run with `TEST_TYPE=integration:http`, `PORT=9099`, `NODE_OPTIONS=--experimental-vm-modules`, `DB_HOST=localhost`, `DB_USERNAME=postgres`, `DB_PASSWORD=postgres`, `DB_PORT=5433`: 2 suites, 10 tests passed (`admin-auctions.spec.ts` 9 tests + `health.spec.ts` 1 test); unit suites `ensure-publishable-key.unit.spec.ts` 5 tests and `storage.unit.spec.ts` 5 tests passed: **20 tests total, 0 failed**.
- Fixtures removed: baseline restored to `auction=0 bid=0 product=10 seller=3 customer=0 cart=0`.
- Final DOM audit over all 74 Arabic captures: 74/74 `lang=ar`, `dir=rtl`, 0 horizontal overflow, 0 console/page errors, 0 Arabic-Indic digits, 0 English Show/Hide password strings.
