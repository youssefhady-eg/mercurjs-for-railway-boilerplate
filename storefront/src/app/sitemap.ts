import type { MetadataRoute } from "next"
import { getPublishedPosts } from "@/lib/blog"
import { INDEXABLE_CONTENT_PAGE_SLUGS } from "@/lib/content-pages"
import { listCategories } from "@/lib/data/categories"
import { listProducts } from "@/lib/data/products"

export const revalidate = 3600

// Egypt is the live region; Arabic /ar mirrors the same catalogue.
const LOCALES = ["eg", "ar"] as const

const baseUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
).replace(/\/$/, "")

const buildTime = new Date()

const forAllLocales = (
  path: string,
  meta: Omit<MetadataRoute.Sitemap[number], "url">
): MetadataRoute.Sitemap =>
  LOCALES.map((locale) => ({
    url: `${baseUrl}/${locale}${path}`,
    ...meta,
  }))

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    ...forAllLocales("", {
      lastModified: buildTime,
      changeFrequency: "weekly",
      priority: 1,
    }),
    ...forAllLocales("/categories", {
      lastModified: buildTime,
      changeFrequency: "daily",
      priority: 0.9,
    }),
    ...INDEXABLE_CONTENT_PAGE_SLUGS.flatMap((slug) =>
      forAllLocales(`/${slug}`, {
        lastModified: buildTime,
        changeFrequency: "monthly",
        priority: 0.6,
      })
    ),
    ...getPublishedPosts("en").flatMap((post) =>
      forAllLocales(`/blog/${post.slug}`, {
        lastModified: post.updatedAt || post.publishedAt,
        changeFrequency: "monthly",
        priority: 0.6,
      })
    ),
  ]

  // A backend outage must not turn the sitemap into a 500. Categories and
  // products are attempted independently so one failure keeps the other.
  try {
    const { categories, parentCategories } = await listCategories({
      includeChildren: true,
    })
    const seen = new Set<string>()

    for (const category of [...parentCategories, ...categories]) {
      if (!category?.handle || seen.has(category.handle)) continue
      seen.add(category.handle)
      entries.push(
        ...forAllLocales(`/categories/${category.handle}`, {
          lastModified: buildTime,
          changeFrequency: "daily",
          priority: 0.8,
        })
      )
    }
  } catch {
    // Keep the static entries.
  }

  try {
    let pageParam = 1

    while (true) {
      const { response, nextPage } = await listProducts({
        pageParam,
        countryCode: "eg",
        queryParams: { limit: 100 },
        forceCache: true,
      })

      for (const product of response.products) {
        if (!product.handle) continue
        entries.push(
          ...forAllLocales(`/products/${product.handle}`, {
            lastModified: product.updated_at || buildTime,
            changeFrequency: "daily",
            priority: 0.7,
          })
        )
      }

      if (nextPage === null || nextPage <= pageParam) break
      pageParam = nextPage
    }
  } catch {
    // Keep the static entries.
  }

  return entries
}
