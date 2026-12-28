# Auction Patch RTL Screenshots

Captured in Arabic against the local auction fixture (`auc_rtlfix1`, `bid_rtlfix1`) plus the cart/checkout fixture (`cart_01MAY1TVT2XSCS9T2JAFW5Y1R4`).

Final run: **74 screenshots** (`01`–`74`), all verified with `lang=ar`, `dir=rtl`, zero console errors, zero document horizontal overflow, no English `Show password` / `Hide password` text, and **zero Arabic-Indic digits** (prices, counts, countdown, and pagination render Western digits everywhere, including admin and vendor auction pages). No page redirected unexpectedly; the only `?reason=unauthorized` URL is the intentional vendor unauthorized-banner capture (`73`/`74`).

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
| `73-vendor-login-unauthorized-ar-desktop.png` | `/login?reason=unauthorized` (unauthorized banner) | 1440×900 |
| `74-vendor-login-unauthorized-ar-mobile.png` | `/login?reason=unauthorized` (unauthorized banner) | 390×844 |

## Zero-leftovers audit

Audit run over all **74** pages: **0** pages with `lang != ar`, `dir != rtl`, `overflowX`, console/page errors, English `Show/Hide password`, or Arabic-Indic digits.

SQLite/DB fixture data and identifiers stay Latin by design. The remaining Latin tokens (85 unique phrases in the DOM audit) fall into these non-chrome categories:

| Category | Tokens | Where |
| --- | --- | --- |
| Brand and rebrand wordmarks | `BidRoom`, `Griffin`, `BidRoom.` | Storefront header/footer, admin/vendor panels; `POWERED BY Griffin` lockup stays Latin per `docs/REBRAND-SPEC.md` (only its `alt`/`title` are localized) |
| Language switcher labels | `EN`, `AR`, `English` | Storefront header, admin/vendor auth switchers |
| Country code | `EG` | Storefront shipping selector and `/ar` header |
| External service names | `Stripe Connect`, `TalkJS`, `Facebook`, `Instagram`, `LinkedIn`, `API` | Vendor sidebar/messages, storefront footer, tier-purchase copy |
| Data identifiers and technical fields | `auc_rtlfix1`, `prod_01...`, `sel_01...`, `TALK_JS_APP_ID`, `admin@local.test`, `bidroom.eg`, `iphone`, `zzzzzz` | Fixture/DB IDs, env-var hint, emails, domains, search terms |
| Seller/store/product fixture content | `Cairo Mobile Hub`, `Tarek Mansour`, `Cairo Mobile Hub`, `Alexandria Phones`, `Maadi Tech Store`, `iPhone 15 Pro Max...`, `Samsung Galaxy S24 Ultra...`, `Like New`, `Sealed New`, grades, battery text, product descriptions/attributes | English database fixture rendered as content |
| Auth fixture values | `Bidder`, `admin` | Fixture account names shown in authenticated captures |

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
- Vendor `73`/`74` intentionally show the `?reason=unauthorized` login banner after `ProtectedRoute` redirects unauthenticated visits to `/login?reason=unauthorized`.
