# Fingerprint Medusa Screenshots

Captured on 2027-01-02 from production builds using headless Chromium (Playwright) at 1x device scale factor:

- Storefront: `next start` on `http://localhost:3000` (privacy + Hero CTA captures)
- Admin panel: Vite preview on `http://localhost:4174` (login capture)
- Vendor panel: Vite preview on `http://localhost:4175` (login capture)

## Privacy pages

Full-page captures. Desktop viewport 1440x900; mobile viewport 390x844 with mobile/touch context. Verified: zero horizontal overflow, zero rendered/text hits for `medusa|mercur|fleek`, all three `_bidroom_*` names present, zero `_medusa_*` names.

| File | Route | Locale | Viewport |
|---|---|---|---|
| `privacy-eg-desktop.png` | `/eg/privacy` | en (eg) | 1440x900 |
| `privacy-eg-mobile.png` | `/eg/privacy` | en (eg) | 390x844 |
| `privacy-ar-desktop.png` | `/ar/privacy` | ar | 1440x900 |
| `privacy-ar-mobile.png` | `/ar/privacy` | ar | 390x844 |

## Hero CTA mobile wrap fix

Captured from the first Hero section. Mobile context viewport width x 844. Resting state and hover state on the first CTA (`Browse phones` / `تصفح الموبايلات`). Verified: label stays one line, no page overflow, tall boxed shape unchanged, hover `#` appears inline on the same line with dark background, no arrow overlap.

| File | Route | Locale | Width | State |
|---|---|---|---|---|
| `hero-eg-360-rest.png` | `/eg` | en (eg) | 360 | resting |
| `hero-eg-360-hover.png` | `/eg` | en (eg) | 360 | hover first CTA |
| `hero-eg-375-rest.png` | `/eg` | en (eg) | 375 | resting |
| `hero-eg-375-hover.png` | `/eg` | en (eg) | 375 | hover first CTA |
| `hero-eg-390-rest.png` | `/eg` | en (eg) | 390 | resting |
| `hero-eg-390-hover.png` | `/eg` | en (eg) | 390 | hover first CTA |
| `hero-ar-360-rest.png` | `/ar` | ar | 360 | resting |
| `hero-ar-360-hover.png` | `/ar` | ar | 360 | hover first CTA |
| `hero-ar-375-rest.png` | `/ar` | ar | 375 | resting |
| `hero-ar-375-hover.png` | `/ar` | ar | 375 | hover first CTA |
| `hero-ar-390-rest.png` | `/ar` | ar | 390 | resting |
| `hero-ar-390-hover.png` | `/ar` | ar | 390 | hover first CTA |

## Admin and vendor login screens

Full-page captures at 1440x900. Verified: zero rendered/text banned hits, zero horizontal overflow, branded titles/bodies. Served bundle hits are documented in `docs/fingerprint-medusa-report.md`.

| File | URL | Title | Rendered banned hits |
|---|---|---|---|
| `admin-login-desktop.png` | `http://localhost:4174/login` | `Griffin Admin` | 0 |
| `vendor-login-desktop.png` | `http://localhost:4175/login?reason=Unauthorized` | `BidRoom Seller Panel` | 0 |

Total: 18 screenshots (4 privacy + 12 Hero CTA + 2 login screens).
