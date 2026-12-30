"use client"

import { Suspense, useCallback, useEffect, useMemo, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import {
  ProductListingActiveFilters,
  ProductListingHeader,
  ProductSidebar,
  ProductsList,
} from "@/components/organisms"
import { Pagination } from "@/components/cells"
import { PRODUCT_LIMIT } from "@/const"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

const SearchParamsSync = ({
  onParams,
}: {
  onParams: (query: string, page: string) => void
}) => {
  const searchParams = useSearchParams()
  const query = searchParams.get("query") || ""
  const page = searchParams.get("page") || "1"

  useEffect(() => {
    onParams(query, page)
  }, [query, page, onParams])

  return null
}

export const ProductListingClient = ({
  products,
  showSidebar = false,
  locale = process.env.NEXT_PUBLIC_DEFAULT_REGION || "pl",
}: {
  products: HttpTypes.StoreProduct[]
  showSidebar?: boolean
  locale?: string
}) => {
  const strings = getStorefrontStrings(locale)
  const router = useRouter()
  const pathname = usePathname()
  const [query, setQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const handleParams = useCallback((nextQuery: string, nextPage: string) => {
    setQuery(nextQuery)
    setCurrentPage(Math.max(1, parseInt(nextPage, 10) || 1))
  }, [])

  const filteredProducts = useMemo(() => {
    const trimmedQuery = query.trim().toLowerCase()
    if (!trimmedQuery) return products

    return products.filter((product) => {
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
  }, [products, query])

  const count = filteredProducts.length
  const pages = Math.ceil(count / PRODUCT_LIMIT) || 1

  const setPage = (page: number) => {
    const params = new URLSearchParams(window.location.search)
    params.set("page", String(page))
    setCurrentPage(page)
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="py-4">
      <Suspense fallback={null}>
        <SearchParamsSync onParams={handleParams} />
      </Suspense>
      <ProductListingHeader total={count} locale={locale} query={query} />
      {showSidebar && (
        <div className="hidden md:block">
          <Suspense fallback={null}>
            <ProductListingActiveFilters />
          </Suspense>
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
              <ProductsList products={filteredProducts} locale={locale} />
            </div>
          )}
          <div className="mt-6 flex justify-center">
            <Pagination
              pages={pages}
              setPage={setPage}
              currentPage={currentPage}
            />
          </div>
        </section>
      </div>
    </div>
  )
}
