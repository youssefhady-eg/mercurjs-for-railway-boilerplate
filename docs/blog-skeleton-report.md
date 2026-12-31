# BidRoom Blog Skeleton Report

Date: 2026-12-31  
Branch: `blog-skeleton`, started from `origin/master` at `5ce1115`  
Scope: storefront only; zero published posts; commit only, no push or merge.

## 1. Summary

Implemented the bilingual blog infrastructure per `docs/BLOG-SKELETON-BRIEF.md` including the v2 amendments:

- Typed server-side content module at `storefront/src/lib/blog.ts` with `BidRoomBlogPost`, `BLOG_POSTS: BidRoomBlogPost[] = []`, `getPublishedPosts(lang)`, `getPostBySlug(slug)`, derived categories and a comment-only example post.
- Blog index at `storefront/src/app/[locale]/(main)/blog/page.tsx`.
- Blog post template at `storefront/src/app/[locale]/(main)/blog/[slug]/page.tsx`.
- Per-locale RSS route at `storefront/src/app/[locale]/blog/rss.xml/route.ts`.
- Sitemap integration in `storefront/src/app/sitemap.ts` using the file's existing `forAllLocales` pattern.
- Exact blog allowlist in `storefront/src/middleware.ts` for public ISR cache behavior.
- Removed the hardcoded fake cards array from `storefront/src/components/sections/BlogSection/BlogSection.tsx`.

No fake articles, no fake author bio, no SEO article copy, no footer Blog link, no new dependency, and no layout/header/footer/hero/font/theme changes were added.

## 2. Architecture and decisions

### Content source

- Chosen model: typed TypeScript module (`lib/blog.ts`), matching the existing `content-pages.ts` pattern.
- No new package or lockfile change was needed. MDX is not a direct dependency in `storefront/package.json` (only transitive Storybook tooling); CMS/admin work was explicitly out of scope.
- `BLOG_POSTS` is empty. The example object exists only in a source comment.
- `BidRoomBlogPost` avoids colliding with the legacy `storefront/src/types/blog.ts` `BlogPost` type.

### Publishability and validation

- `getPublishedPosts(lang)` and `getPostBySlug(slug)` validate the source on access.
- Publishable means `status: "published"` and complete English and Arabic content (non-empty title, excerpt, at least one body section, and each section has a heading with non-empty paragraphs or bullets).
- A post with `status: "published"` but incomplete/missing Arabic content is treated as a draft: excluded from both locales, sitemap and RSS, and returns 404 from the post route.
- Duplicate slugs throw from the helpers: `[blog] Duplicate post slug: ...`.
- Future `publishedAt` throws from the helpers: `[blog] Future publishedAt for ...`.
- Invalid slug/status/date/author/category values also fail closed in the validator.
- `getPublishedPosts` sorts descending by `publishedAt`.
- `getBlogCategories` derives categories from published posts; there is no category filter UI in this stage.

### v2 scope cuts

Per the v2 amendments, `RelatedPosts` and its content-page slot were not built, and there is no category filter UI. The helpers and routes are limited to the requested infrastructure.

### Legacy blog audit

Audited the existing fake blog implementation before changing anything:

| File | Disposition |
|---|---|
| `storefront/src/types/blog.ts` | Left untouched; still exported for the legacy `BlogCard`/`BlogSection` types only. Not imported by any page. |
| `storefront/src/components/organisms/BlogCard/BlogCard.tsx` | Left untouched as an unused component (only barrel-exported from `components/organisms`). Not rendered by any page. |
| `storefront/src/components/sections/BlogSection/BlogSection.tsx` | Removed the three hardcoded fake post objects; `blogPosts` is now `[]`. The component remains unimported by any page (only barrel-exported from `components/sections`). |
| `storefront/src/components/organisms/index.ts`, `storefront/src/components/sections/index.ts` | Left untouched; barrel exports remain. |

Rendered pages contain no fake cards or legacy fake article copy.

### Routes, metadata and rendering

- Index:
  - `force-static` behavior inherited from the route; `generateMetadata` derives `robots.index` from `getPublishedPosts(locale).length > 0` and always sets `follow: true`.
  - Zero posts renders `noindex, follow` and the localized empty state (`No articles yet` / `لا توجد مقالات بعد`) with zero `<article>` elements.
  - Once a publishable post exists, the same code path flips to `index, follow` and renders cards.
  - `alternates` uses the existing `buildAlternates(baseUrl, "/blog", locale)`, producing canonical and `en-EG` / `ar-EG` / `x-default` links.
- Post page:
  - `generateStaticParams` returns only published post slugs; empty at rest.
  - `getLocalizedPostBySlug` returns `null` for drafts/unknown slugs and calls `notFound()`, yielding HTTP 404.
  - Renders localized title, excerpt, author name, published date, updated date when different, category, tags, body sections (paragraphs and bullets), and optional `next/image` hero with localized alt.
  - `generateMetadata` emits canonical/hreflang through `buildAlternates`, `robots: index, follow`, and Open Graph `type: "article"` with published/modified times, author, section, tags and image.
  - Article JSON-LD includes `@type`, `headline`, `description`, `datePublished`, `dateModified`, `author` (`Person`, name), `inLanguage` (`en-EG` / `ar-EG`), `mainEntityOfPage` (`@id` canonical), plus `image`, `articleSection` and `keywords` when present.
  - JSON-LD is serialized with `JSON.stringify(...).replace(/</g, "\\u003c")`, so `<` never appears raw inside the JSON-LD script.
- Hero image:
  - Uses `next/image` with a local `/images/hero/phones-hero.jpg` fixture path in the temporary proof.
  - No `next.config.ts` remote image patterns were widened.
- Sitemap:
  - `storefront/src/app/sitemap.ts` already has the `LOCALES = ["eg", "ar"]` and `forAllLocales(path, meta)` helper pattern.
  - Published posts from `getPublishedPosts("en")` are mapped through `forAllLocales("/blog/" + post.slug, ...)`; because only posts complete in both locales are publishable, each published post yields exactly one URL per locale.
  - Zero posts yields zero `/blog/` URLs.
- RSS:
  - `GET /[locale]/blog/rss.xml` returns `application/rss+xml; charset=utf-8`.
  - Channel language is `en-EG` or `ar-EG`; per-item XML escaping handles `&`, `<`, `>`, `"` and `'`.
  - Empty channel is valid RSS 2.0; drafts and incomplete translations are excluded.
- Middleware:
  - `isPublicIsrPath` treats `/<locale>/blog` (exactly two segments) and `/<locale>/blog/<slug>` (exactly three segments with a strict lowercase Latin slug pattern `^[a-z0-9]+(?:-[a-z0-9]+)*$`) as public ISR paths.
  - This prevents `_medusa_cache_id` `Set-Cookie` on blog HTML. RSS paths contain a dot and are short-circuited by the existing static-asset check.
- 404:
  - Unknown and non-publishable slugs return HTTP 404 with the existing custom not-found payload (`Page not found` / `The page you tried to access does not exist.` / `Go to frontpage`).
  - Actual Next error shell has no `lang` or `dir` attributes; localized 404 is not claimed.

## 3. Verification evidence

### Build

Because `pnpm` is broken in this environment (untrusted mount point error), the accepted direct binary command was used:

```powershell
cd storefront
node node_modules/next/dist/bin/next build
```

- Final empty build: exit 0, 95 static pages generated.
- Route table includes:
  - `/[locale]/blog` — SSG (`/eg/blog`, `/ar/blog`).
  - `/[locale]/blog/[slug]` — SSG with no prerendered slug params at rest.
  - `/[locale]/blog/rss.xml` — dynamic route handler.
- Temporary fixture build: exit 0, 97 static pages, with the two fixture post locale pages generated.
- Next emitted only its pre-existing workspace-root/multiple-lockfile warning; build did not fail.

### TypeScript baseline comparison

A clean worktree at `5ce1115` was created and `tsc` was run with the same installed `node_modules` resolution and `--noEmit --incremental false`:

- Baseline `5ce1115`: exit 2, 191 `error TS` diagnostics (193 output lines).
- Current `blog-skeleton`: exit 2, 191 `error TS` diagnostics (193 output lines).
- After normalizing the baseline path prefix, `Compare-Object` reported **0 differences**.
- No errors were reported in `src/lib/blog.ts`, the new blog routes, or `src/app/sitemap.ts`.
- The 191 baseline errors are pre-existing missing/incomplete installed dependency diagnostics (for example missing `@medusajs/types` declarations in the environment) and were not introduced by this stage.

### Scope guard

```text
git diff --name-only 5ce1115 -- backend/ admin-panel/ vendor-panel/ storefront/package.json storefront/pnpm-lock.yaml
```

Result: empty (0 files). No backend, admin, vendor, package or lockfile changes.

### Empty-state verification

| Check | Result |
|---|---|
| `GET /eg/blog` | 200; `Set-Cookie` absent; `lang="en" dir="ltr"`; `robots` = `noindex, follow`; `No articles yet`; 0 `<article>`; canonical `/eg/blog`; hreflang `en-EG`, `ar-EG`, `x-default` |
| `GET /ar/blog` | 200; `Set-Cookie` absent; `lang="ar" dir="rtl"`; `robots` = `noindex, follow`; `لا توجد مقالات بعد`; 0 `<article>`; canonical `/ar/blog`; hreflang `en-EG`, `ar-EG`, `x-default` |
| `GET /eg/blog/unknown-slug`, `/ar/blog/unknown-slug` | HTTP 404; custom not-found content present; error shell has no `lang`/`dir` |
| `GET /sitemap.xml` | 200; valid XML; 0 URLs matching `/blog/` |
| `GET /eg/blog/rss.xml`, `/ar/blog/rss.xml` | 200; `application/rss+xml; charset=utf-8`; valid XML; 0 `<item>` elements; channel `en-EG` / `ar-EG`; `Set-Cookie` absent |
| `GET /robots.txt` | 200 |
| Home pages `/eg` and `/ar` | 0 anchors to `/blog`; footer Blog link remains removed; 0 legacy fake article copy hits |
| `storefront/src` fake-copy grep | 0 hits for the removed fake article titles |
| `storefront/src` footer/string grep for Blog | 0 hits in footer data/component/i18n |
| New blog source fake-bio grep | 0 hits; author model has only `name` and `slug` |

### Fixture proof (temporary, removed)

Temporary local fixtures were added directly to `BLOG_POSTS`, built, and served from the production server:

1. A published fixture with complete English and Arabic content, local hero image and a `<script>` string in metadata/content to test escaping.
2. A `status: "draft"` fixture with complete content.
3. A `status: "published"` fixture with incomplete Arabic content to prove missing-locale handling.

Fixture HTTP verification: **107 assertions passed, 0 failed**, covering:

- Both locale post pages: 200; correct `lang`/`dir`; localized title, excerpt, author, dates, category and tags; localized hero alt; body headings, paragraphs and bullets.
- Canonical and `en-EG` / `ar-EG` / `x-default` hreflang links.
- `robots` = `index, follow`.
- Open Graph `type="article"`, published/modified times, author, section, tags and absolute image URL.
- JSON-LD: required fields present, `inLanguage` correct per locale, canonical `mainEntityOfPage`, author name, raw `<` escaped as `\u003c`, JSON parses, no raw `<script>` in JSON-LD.
- No `Set-Cookie` on either locale post page.
- Both locales' index pages flipped to `index, follow`, rendered exactly one card, and contained no draft/missing-locale slug or title.
- Draft and missing-locale fixtures returned HTTP 404 in both locales; unknown slug also returned 404 with the custom body.
- `sitemap.xml` contained exactly the two published fixture URLs (one `eg`, one `ar`), no draft/missing-locale URLs and no blog index entries.
- Each locale RSS feed: 200, exact content type, valid XML, exactly one item, localized escaped title, correct absolute link, category and UTC-pubDate; drafts/missing-locale absent.
- Client JS bundles under `.next/static` (105 files) contained **0** hits for draft/missing-locale slugs and titles. The published fixture slug/title was likewise absent from client static bundles. Server-side source/chunks may contain fixture source, as expected for server components.

Validation unit checks against a temporary copy of the module: **14 passed, 0 failed**:

- Empty source returns zero posts/categories and null lookup.
- Complete published post is visible in both locales with localized titles and derived categories.
- Explicit draft and missing-EN/missing-AR posts are excluded and return null from lookup.
- Duplicate slug throws from both `getPublishedPosts` and `getPostBySlug`.
- Future `publishedAt` throws from both helpers.

After proof, fixtures were removed, `BLOG_POSTS` was restored to `[]` (hash matched the pre-fixture backup), `.next` was cleaned and rebuilt, and the empty-state server checks were repeated successfully.

### Final cleanup checks

- Final `storefront/src/lib/blog.ts` contains `export const BLOG_POSTS: BidRoomBlogPost[] = []`.
- 0 fixture/draft sentinel literals in `storefront/src`.
- Committed-tree grep for the temporary fixture slug: **0** (verified after staging/commit with `git grep <fixture-slug> HEAD`).
- Sitemap and RSS contain no fixture slug and zero blog URLs/items in the final state.
- Client static bundle grep for fixture/draft slugs and titles: **0**.
- Report and screenshots README do not contain the literal temporary fixture slug; fixture screenshots are labelled as temporary fixtures.

Note: Next's production server writes on-demand 404 results for requested unknown slugs into the ignored `.next/server/app/...` cache (a 404 shell keyed by the requested path). That generated cache is not committed, not client JS, not in sitemap/RSS, and does not contain draft titles/content or the published fixture body. A clean rebuild removes it; it is called out here so the `.next` behavior is not mistaken for a committed-tree leak.

### Screenshots

`docs/blog-skeleton-screenshots/` contains 8 PNGs and a README table:

- Empty index: `blog-eg-desktop.png`, `blog-eg-mobile.png`, `blog-ar-desktop.png`, `blog-ar-mobile.png`.
- Temporary fixture post: `blog-fixture-post-eg-desktop.png`, `blog-fixture-post-eg-mobile.png`, `blog-fixture-post-ar-desktop.png`, `blog-fixture-post-ar-mobile.png`.

All dimensions were verified as 1440x900 desktop and 390x844 mobile. Mobile screenshots were captured with exact 390px device metrics and touch emulation so RTL content is not cropped by a desktop-style window minimum.

## 4. Deviations and notes

1. **pnpm unavailable in environment** — direct `node node_modules/next/dist/bin/next build` used; no package changes.
2. **`server-only` package not installed** — `lib/blog.ts` relies on route-level server-only imports; it is imported only by server components, server route handlers and `sitemap.ts`. No client component imports it. Draft bundle proof confirmed zero client static hits.
3. **v2 scope cuts applied** — no `RelatedPosts` component/slot and no category filter UI.
4. **404 localization** — HTTP 404 and custom not-found payload verified; actual Next error shell has no `lang`/`dir`, so localized not-found is explicitly not claimed.
5. **Legacy files** — `types/blog.ts` and `BlogCard.tsx` remain untouched and unused by pages; `BlogSection.tsx` fake posts cleared, component remains unrendered/unimported by pages.
6. **Temporary `.next` 404 cache** — ignored generated cache may contain requested unknown path strings after serving 404; not part of committed tree, client JS, sitemap or RSS.
7. **Pre-existing untracked files** — the brief and unrelated pre-existing untracked reports/backend static files were left uncommitted; only the intended blog, report and screenshot files were staged.

## 5. Alternatives and risks

- **TS module vs MDX/CMS:** TS avoids new dependencies and matches existing content pages; trade-off is content changes deploy with the site. Acceptable for a skeleton stage.
- **Static generation:** suitable for an empty blog and small editorial set; dynamic CMS publishing is deferred.
- **Middleware allowlist risk:** covered with an exact segment count and strict lowercase slug regex; tested no `Set-Cookie` on index, post and RSS responses.
- **Fixture leakage risk:** mitigated by temporary fixtures, hash-verified restore to `BLOG_POSTS = []`, full clean rebuild, and committed-tree/sitemap/RSS-grep checks.
- **Draft leakage risk:** publishable filtering and server-only imports verified; client static bundle grep returned zero.
- **Noindex stuck risk:** derived from data; fixture proof demonstrated automatic `noindex, follow` -> `index, follow` flip and final rebuild restored `noindex, follow`.

## 6. Changed files

New:
- `storefront/src/lib/blog.ts`
- `storefront/src/app/[locale]/(main)/blog/page.tsx`
- `storefront/src/app/[locale]/(main)/blog/[slug]/page.tsx`
- `storefront/src/app/[locale]/blog/rss.xml/route.ts`
- `docs/blog-skeleton-report.md`
- `docs/blog-skeleton-screenshots/README.md`
- `docs/blog-skeleton-screenshots/blog-eg-desktop.png`
- `docs/blog-skeleton-screenshots/blog-eg-mobile.png`
- `docs/blog-skeleton-screenshots/blog-ar-desktop.png`
- `docs/blog-skeleton-screenshots/blog-ar-mobile.png`
- `docs/blog-skeleton-screenshots/blog-fixture-post-eg-desktop.png`
- `docs/blog-skeleton-screenshots/blog-fixture-post-eg-mobile.png`
- `docs/blog-skeleton-screenshots/blog-fixture-post-ar-desktop.png`
- `docs/blog-skeleton-screenshots/blog-fixture-post-ar-mobile.png`

Modified:
- `storefront/src/app/sitemap.ts` — adds published blog post URLs via existing locale pattern.
- `storefront/src/middleware.ts` — adds exact blog ISR allowlist matching.
- `storefront/src/components/sections/BlogSection/BlogSection.tsx` — removes hardcoded fake posts array.

Not changed:
- `storefront/package.json`, `storefront/pnpm-lock.yaml`, `storefront/next.config.ts`, layout/header/footer/hero/fonts/theme files, backend/admin/vendor directories, legacy `types/blog.ts` and `BlogCard.tsx`.
