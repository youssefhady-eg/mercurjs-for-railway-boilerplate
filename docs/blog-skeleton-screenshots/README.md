# BidRoom Blog Skeleton Screenshots

Production build (`node node_modules/next/dist/bin/next build` + `next start`) captured at the viewports below. Layout, header, footer, fonts and theme are unchanged from `5ce1115`.

| File | Route | State | Viewport |
|---|---|---|---|
| `blog-eg-desktop.png` | `/eg/blog` | Empty state (`No articles yet`) | 1440x900 |
| `blog-eg-mobile.png` | `/eg/blog` | Empty state (`No articles yet`) | 390x844 |
| `blog-ar-desktop.png` | `/ar/blog` | Empty state (`لا توجد مقالات بعد`) | 1440x900 |
| `blog-ar-mobile.png` | `/ar/blog` | Empty state (`لا توجد مقالات بعد`) | 390x844 |
| `blog-fixture-post-eg-desktop.png` | `/eg/blog/<temporary-fixture-slug>` | Temporary published fixture post | 1440x900 |
| `blog-fixture-post-eg-mobile.png` | `/eg/blog/<temporary-fixture-slug>` | Temporary published fixture post | 390x844 |
| `blog-fixture-post-ar-desktop.png` | `/ar/blog/<temporary-fixture-slug>` | Temporary published fixture post (RTL) | 1440x900 |
| `blog-fixture-post-ar-mobile.png` | `/ar/blog/<temporary-fixture-slug>` | Temporary published fixture post (RTL) | 390x844 |

## Fixture screenshots

The four `blog-fixture-post-*` images were captured while a temporary local fixture (with English and Arabic content plus a local hero image) was in `BLOG_POSTS`. They are retained only as evidence that the post template, localized metadata, RTL layout and hero rendering work. The fixture and its slug were removed afterwards; the committed source has `BLOG_POSTS = []`, and the temporary slug is not present in the committed tree, sitemap or RSS.

All PNG dimensions were verified after capture: desktop images are 1440x900 and mobile images are 390x844. Mobile captures use a 390 CSS-pixel viewport with touch emulation so RTL pages are not cropped.
