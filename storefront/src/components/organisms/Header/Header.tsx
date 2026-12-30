import { HttpTypes } from "@medusajs/types"
import { Suspense } from "react"

import { CartDropdown, MobileNavbar, Navbar } from "@/components/cells"
import { listCategories } from "@/lib/data/categories"
import { PARENT_CATEGORIES } from "@/const"
import { UserDropdown } from "@/components/cells/UserDropdown/UserDropdown"
import CountrySelector from "@/components/molecules/CountrySelector/CountrySelector"
import { listRegions } from "@/lib/data/regions"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { SellNowButton } from "@/components/cells/SellNowButton/SellNowButton"
import { LanguageSwitcher } from "@/components/molecules/LanguageSwitcher/LanguageSwitcher"
import { HeaderUserControls } from "./HeaderUserControls"

export const Header = async ({ locale }: { locale?: string }) => {
  const regions = await listRegions()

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
          <Suspense fallback={null}>
            <LanguageSwitcher />
          </Suspense>
          <CountrySelector regions={regions} locale={locale} />
          <Suspense fallback={<UserDropdown user={null} />}>
            <HeaderUserControls locale={locale} />
          </Suspense>
          <CartDropdown />
        </div>
      </div>
      <Navbar categories={categories} locale={locale} />
    </header>
  )
}
