"use client"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { cn } from "@/lib/utils"
import { useParams, usePathname } from "next/navigation"
import { CollapseIcon } from "@/icons"
import { getAuctionStrings } from "@/lib/auction-strings"
import { getStorefrontStrings, localizeCategoryName } from "@/lib/storefront-i18n"

export const CategoryNavbar = ({
  categories,
  onClose,
  locale,
}: {
  categories: HttpTypes.StoreProductCategory[]
  onClose?: (state: boolean) => void
  locale?: string
}) => {
  const params = useParams()
  const pathname = usePathname()
  const { category } = params
  const activeLocale =
    locale || (typeof params?.locale === "string" ? params.locale : undefined)
  const strings = getAuctionStrings(activeLocale)
  const storefront = getStorefrontStrings(activeLocale)

  return (
    <nav className="flex md:items-center flex-col md:flex-row">
      <LocalizedClientLink
        href="/categories"
        onClick={() => (onClose ? onClose(false) : null)}
        className={cn(
          "label-md uppercase px-4 my-3 md:my-0 flex items-center justify-between"
        )}
      >
        {storefront.header.allProducts}
      </LocalizedClientLink>
      <LocalizedClientLink
        href="/auctions"
        onClick={() => (onClose ? onClose(false) : null)}
        className={cn(
          "label-md uppercase px-4 my-3 md:my-0 flex items-center justify-between",
          pathname.endsWith("/auctions") && "md:border-b md:border-primary"
        )}
      >
        {strings.nav.auctions}
        <CollapseIcon size={18} className="-rotate-90 md:hidden" />
      </LocalizedClientLink>
      {categories?.map(({ id, handle, name }) => (
        <LocalizedClientLink
          key={id}
          href={`/categories/${handle}`}
          onClick={() => (onClose ? onClose(false) : null)}
          className={cn(
            "label-md uppercase px-4 my-3 md:my-0 flex items-center justify-between",
            handle === category && "md:border-b md:border-primary"
          )}
        >
          {localizeCategoryName(name, handle, activeLocale)}
          <CollapseIcon size={18} className="-rotate-90 md:hidden" />
        </LocalizedClientLink>
      ))}
    </nav>
  )
}
