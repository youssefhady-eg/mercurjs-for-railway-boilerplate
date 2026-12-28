"use client"
import {
  formatStorefrontString,
  getStorefrontStrings,
} from "@/lib/storefront-i18n"

export const ProductListingHeader = ({
  total,
  locale,
  query,
}: {
  total: number
  locale?: string
  query?: string
}) => {
  const strings = getStorefrontStrings(locale)
  const countLabel = formatStorefrontString(
    total === 1 ? strings.listing.listingsOne : strings.listing.listingsMany,
    { count: total }
  )

  return (
    <div className="flex justify-between w-full items-center text-start">
      <div className="text-start">
        {query
          ? formatStorefrontString(strings.listing.resultsFor, { query })
          : countLabel}
      </div>
    </div>
  )
}
