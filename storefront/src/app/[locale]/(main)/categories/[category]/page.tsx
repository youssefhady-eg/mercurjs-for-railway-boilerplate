import { ProductListingSkeleton } from "@/components/organisms/ProductListingSkeleton/ProductListingSkeleton"
import { getCategoryByHandle } from "@/lib/data/categories"
import { Suspense } from "react"

import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/atoms"
import { AlgoliaProductsListing, ProductListing } from "@/components/sections"
import { isAlgoliaConfigured } from "@/lib/client"
import { notFound } from "next/navigation"
import isBot from "@/lib/helpers/isBot"
import { headers } from "next/headers"
import Script from "next/script"
import { getRegion } from "@/lib/data/regions"
import { listProducts } from "@/lib/data/products"
import { buildAlternates } from "@/lib/helpers/hreflang"
import {
  formatStorefrontString,
  getStorefrontStrings,
  localizeCategoryName,
} from "@/lib/storefront-i18n"

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; locale: string }>
}): Promise<Metadata> {
  const { category, locale } = await params
  const headersList = await headers()
  const host = headersList.get("host")
  const protocol = headersList.get("x-forwarded-proto") || "https"
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `${protocol}://${host}`
  const strings = getStorefrontStrings(locale)

  const cat = await getCategoryByHandle([category])
  if (!cat) {
    return {}
  }

  const displayName = localizeCategoryName(cat.name, cat.handle, locale)
  const title = formatStorefrontString(
    /phone/i.test(cat.name) || cat.handle.toLowerCase() === "phones"
      ? strings.meta.categoryTitlePhone
      : strings.meta.categoryTitleOther,
    { name: displayName }
  )
  const description = formatStorefrontString(
    strings.meta.categoryDescription,
    { name: displayName }
  )
  const alternates = buildAlternates(
    baseUrl,
    `/categories/${cat.handle}`,
    locale
  )
  const canonical = alternates.canonical

  return {
    title,
    description,
    alternates,
    robots: { index: true, follow: true },
    openGraph: {
      title: `${title} | ${process.env.NEXT_PUBLIC_SITE_NAME || "BidRoom"}`,
      description,
      url: canonical,
      siteName: process.env.NEXT_PUBLIC_SITE_NAME || "BidRoom",
      type: "website",
    },
  }
}

async function Category({
  params,
  searchParams,
}: {
  params: Promise<{
    category: string
    locale: string
  }>
  searchParams: Promise<{ query?: string }>
}) {
  const { category: handle, locale } = await params
  const { query } = await searchParams
  const strings = getStorefrontStrings(locale)

  const category = await getCategoryByHandle([handle])

  if (!category) {
    return notFound()
  }
  const displayName = localizeCategoryName(
    category.name,
    category.handle,
    locale
  )
  const currency_code = (await getRegion(locale))?.currency_code || "usd"
  const ua = (await headers()).get("user-agent") || ""
  const bot = isBot(ua)

  const breadcrumbsItems = [
    {
      path: "/categories",
      label: strings.listing.allProducts,
    },
    {
      path: `/categories/${category.handle}`,
      label: displayName,
    },
  ]

  // Small cached list for JSON-LD itemList
  const headersList = await headers()
  const host = headersList.get("host")
  const protocol = headersList.get("x-forwarded-proto") || "https"
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `${protocol}://${host}`
  const {
    response: { products: jsonLdProducts },
  } = await listProducts({
    countryCode: locale,
    queryParams: { limit: 8, order: "created_at", fields: "id,title,handle" },
    category_id: category.id,
  })

  const itemList = jsonLdProducts.slice(0, 8).map((p, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    url: `${baseUrl}/${locale}/products/${p.handle}`,
    name: p.title,
  }))

  return (
    <main className="container">
      <Script
        id="ld-breadcrumbs-category"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: strings.listing.allProducts,
                item: `${baseUrl}/${locale}/categories`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: displayName,
                item: `${baseUrl}/${locale}/categories/${category.handle}`,
              },
            ],
          }),
        }}
      />
      <Script
        id="ld-itemlist-category"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: itemList,
          }),
        }}
      />
      <div className="hidden md:block mb-2 text-start">
        <Breadcrumbs items={breadcrumbsItems} />
      </div>

      <h1 className="heading-xl uppercase text-start">{displayName}</h1>

      <Suspense fallback={<ProductListingSkeleton />}>
        {bot || !isAlgoliaConfigured ? (
          <ProductListing
            category_id={category.id}
            locale={locale}
            query={query}
          />
        ) : (
          <AlgoliaProductsListing
            category_id={category.id}
            locale={locale}
            currency_code={currency_code}
          />
        )}
      </Suspense>
    </main>
  )
}

export default Category
