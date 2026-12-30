import { Suspense } from "react"

import { Breadcrumbs } from "@/components/atoms"
import { AlgoliaProductsListing, ProductListing } from "@/components/sections"
import { isAlgoliaConfigured } from "@/lib/client"
import { getRegion } from "@/lib/data/regions"
import type { Metadata } from "next"
import Script from "next/script"
import { listProducts } from "@/lib/data/products"
import { buildAlternates } from "@/lib/helpers/hreflang"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = (
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  ).replace(/\/$/, "")
  const strings = getStorefrontStrings(locale)

  const title = strings.meta.categoriesTitle
  const description = strings.meta.categoriesDescription
  const alternates = buildAlternates(baseUrl, "/categories", locale)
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

async function AllCategories({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const strings = getStorefrontStrings(locale)
  const breadcrumbsItems = [
    {
      path: "/",
      label: strings.listing.allProducts,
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
        id="ld-breadcrumbs-categories"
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
            ],
          }),
        }}
      />
      <Script
        id="ld-itemlist-categories"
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

      <h1 className="heading-xl uppercase text-start">
        {strings.listing.allProducts}
      </h1>

      <Suspense fallback={null}>
        {isAlgoliaConfigured ? (
          <AlgoliaProductsListing
            locale={locale}
            currency_code={currency_code}
          />
        ) : (
          <ProductListing locale={locale} />
        )}
      </Suspense>
    </main>
  )
}

export default AllCategories
