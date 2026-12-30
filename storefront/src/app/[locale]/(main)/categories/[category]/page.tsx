import { getCategoryByHandle, listCategories } from "@/lib/data/categories"
import { Suspense } from "react"

import type { Metadata } from "next"
import { HttpTypes } from "@medusajs/types"
import { Breadcrumbs } from "@/components/atoms"
import { AlgoliaProductsListing, ProductListing } from "@/components/sections"
import { isAlgoliaConfigured } from "@/lib/client"
import { notFound } from "next/navigation"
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

export async function generateStaticParams() {
  const { categories, parentCategories } = (await listCategories({
    includeChildren: true,
  })) as {
    categories: HttpTypes.StoreProductCategory[]
    parentCategories: HttpTypes.StoreProductCategory[]
  }
  const handles = Array.from(
    new Set(
      [...categories, ...parentCategories]
        .map((category) => category.handle)
        .filter(Boolean)
    )
  )

  return handles.flatMap((category) => [
    { locale: "eg", category },
    { locale: "ar", category },
  ])
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; locale: string }>
}): Promise<Metadata> {
  const { category, locale } = await params
  const baseUrl = (
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  ).replace(/\/$/, "")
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
}: {
  params: Promise<{
    category: string
    locale: string
  }>
}) {
  const { category: handle, locale } = await params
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

  const baseUrl = (
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  ).replace(/\/$/, "")
  const {
    response: { products: jsonLdProducts },
  } = await listProducts({
    countryCode: locale,
    queryParams: { limit: 8, order: "created_at", fields: "id,title,handle" },
    category_id: category.id,
  })

  const currency_code = isAlgoliaConfigured
    ? (await getRegion(locale))?.currency_code || "usd"
    : "usd"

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

      <Suspense fallback={null}>
        {isAlgoliaConfigured ? (
          <AlgoliaProductsListing
            category_id={category.id}
            locale={locale}
            currency_code={currency_code}
          />
        ) : (
          <ProductListing category_id={category.id} locale={locale} />
        )}
      </Suspense>
    </main>
  )
}

export default Category
