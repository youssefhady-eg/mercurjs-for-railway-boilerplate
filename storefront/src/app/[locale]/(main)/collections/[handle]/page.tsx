import NotFound from "@/app/[locale]/not-found"
import { Breadcrumbs } from "@/components/atoms"
import { Suspense } from "react"
import { AlgoliaProductsListing, ProductListing } from "@/components/sections"
import { isAlgoliaConfigured } from "@/lib/client"
import { getCollectionByHandle } from "@/lib/data/collections"
import { getRegion } from "@/lib/data/regions"

export const revalidate = 60

const SingleCollectionsPage = async ({
  params,
}: {
  params: Promise<{ handle: string; locale: string }>
}) => {
  const { handle, locale } = await params

  const collection = await getCollectionByHandle(handle)

  if (!collection) return <NotFound />

  const currency_code = isAlgoliaConfigured
    ? (await getRegion(locale))?.currency_code || "usd"
    : "usd"

  const breadcrumbsItems = [
    {
      path: collection.handle,
      label: collection.title,
    },
  ]

  return (
    <main className="container">
      <div className="hidden md:block mb-2">
        <Breadcrumbs items={breadcrumbsItems} />
      </div>

      <h1 className="heading-xl uppercase">{collection.title}</h1>

      <Suspense fallback={null}>
        {isAlgoliaConfigured ? (
          <AlgoliaProductsListing
            collection_id={collection.id}
            locale={locale}
            currency_code={currency_code}
          />
        ) : (
          <ProductListing collection_id={collection.id} locale={locale} />
        )}
      </Suspense>
    </main>
  )
}

export default SingleCollectionsPage
