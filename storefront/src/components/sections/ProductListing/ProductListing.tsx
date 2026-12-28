import {
  ProductListingActiveFilters,
  ProductListingHeader,
  ProductSidebar,
  ProductsList,
  ProductsPagination,
} from "@/components/organisms"
import { PRODUCT_LIMIT } from "@/const"
import { listProductsWithSort } from "@/lib/data/products"
import {
  getStorefrontStrings,
  isArabicLocale,
} from "@/lib/storefront-i18n"

export const ProductListing = async ({
  category_id,
  collection_id,
  seller_id,
  showSidebar = false,
  locale = process.env.NEXT_PUBLIC_DEFAULT_REGION || "pl",
  query,
}: {
  category_id?: string
  collection_id?: string
  seller_id?: string
  showSidebar?: boolean
  locale?: string
  query?: string
}) => {
  const strings = getStorefrontStrings(locale)
  const { response } = await listProductsWithSort({
    seller_id,
    category_id,
    collection_id,
    countryCode: locale,
    sortBy: "created_at",
    queryParams: {
      limit: 100,
    },
  })

  let { products } = await response
  const trimmedQuery = query?.trim().toLowerCase()
  if (trimmedQuery) {
    products = products.filter((product) => {
      const haystack = [
        product.title,
        product.subtitle,
        product.description,
        product.handle,
        ...(product.tags?.map((tag) => tag.value) || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
      return haystack.includes(trimmedQuery)
    })
  }

  const count = products.length
  const pages = Math.ceil(count / PRODUCT_LIMIT) || 1

  return (
    <div className="py-4">
      <ProductListingHeader total={count} locale={locale} query={query} />
      {showSidebar && (
        <div className="hidden md:block">
          <ProductListingActiveFilters />
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-4 mt-6 gap-4">
        {showSidebar && <ProductSidebar />}
        <section className={showSidebar ? "col-span-3" : "col-span-4"}>
          {count === 0 ? (
            <div className="border rounded-sm p-8 text-center">
              <h2 className="heading-md text-primary">
                {strings.listing.noResultsTitle}
              </h2>
              <p className="text-md text-secondary mt-2">
                {strings.listing.noResultsBody}
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-4">
              <ProductsList products={products} locale={locale} />
            </div>
          )}
          <ProductsPagination pages={pages} />
        </section>
      </div>
    </div>
  )
}
