import { HttpTypes } from "@medusajs/types"

import { CartDropdown, MobileNavbar, Navbar } from "@/components/cells"
import { HeartIcon, MessageIcon } from "@/icons"
import { listCategories } from "@/lib/data/categories"
import { PARENT_CATEGORIES } from "@/const"
import { UserDropdown } from "@/components/cells/UserDropdown/UserDropdown"
import { retrieveCustomer } from "@/lib/data/customer"
import { getUserWishlists } from "@/lib/data/wishlist"
import { Wishlist } from "@/types/wishlist"
import { Badge } from "@/components/atoms"
import CountrySelector from "@/components/molecules/CountrySelector/CountrySelector"
import { listRegions } from "@/lib/data/regions"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { MessageButton } from "@/components/molecules/MessageButton/MessageButton"
import { SellNowButton } from "@/components/cells/SellNowButton/SellNowButton"
import { getAuctionStrings } from "@/lib/auction-strings"
import { LanguageSwitcher } from "@/components/molecules/LanguageSwitcher/LanguageSwitcher"

export const Header = async ({ locale }: { locale?: string }) => {
  const strings = getAuctionStrings(locale)
  const user = await retrieveCustomer()
  let wishlist: Wishlist[] = []
  if (user) {
    const response = await getUserWishlists()
    wishlist = response.wishlists
  }

  const regions = await listRegions()

  const wishlistCount = wishlist?.[0]?.products.length || 0

  const { categories, parentCategories } = (await listCategories({
    headingCategories: PARENT_CATEGORIES,
  })) as {
    categories: HttpTypes.StoreProductCategory[]
    parentCategories: HttpTypes.StoreProductCategory[]
  }

  return (
    <header>
      <div className="flex py-2 lg:px-8 px-4">
        <div className="flex items-center shrink-0 lg:w-1/3">
          <MobileNavbar
            parentCategories={parentCategories}
            childrenCategories={categories}
          />
          <div className="hidden lg:block">
            <SellNowButton locale={locale} />
          </div>
        </div>
        <div className="flex lg:justify-center lg:w-1/3 items-center ps-2 lg:ps-0 shrink-0">
          <LocalizedClientLink
            href="/"
            className="brand-wordmark text-primary text-2xl lg:text-[32px] font-extrabold tracking-tight leading-none"
          >
            BidRoom
          </LocalizedClientLink>
        </div>
        <div className="flex items-center justify-end gap-1 lg:gap-4 min-w-0 flex-1 lg:w-1/3 py-2">
          <LanguageSwitcher />
          <CountrySelector regions={regions} locale={locale} />
          {user && (
            <LocalizedClientLink
              href="/user/bids"
              className="hidden md:inline-block label-md uppercase whitespace-nowrap"
            >
              {strings.nav.myBids}
            </LocalizedClientLink>
          )}
          {user && <MessageButton />}
          <UserDropdown user={user} />
          {user && (
            <LocalizedClientLink href="/user/wishlist" className="relative">
              <HeartIcon size={20} />
              {Boolean(wishlistCount) && (
                <Badge className="absolute -top-2 -end-2 w-4 h-4 p-0">
                  {wishlistCount}
                </Badge>
              )}
            </LocalizedClientLink>
          )}

          <CartDropdown />
        </div>
      </div>
      <Navbar categories={categories} locale={locale} />
    </header>
  )
}
