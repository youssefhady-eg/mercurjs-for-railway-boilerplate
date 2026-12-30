import { HttpTypes } from "@medusajs/types"
import { Suspense } from "react"
import { CategoryNavbar, NavbarSearch } from "@/components/molecules"

export const Navbar = ({
  categories,
  locale,
}: {
  categories: HttpTypes.StoreProductCategory[]
  locale?: string
}) => {
  return (
    <div className="flex border py-4 justify-between px-6">
      <div className="hidden md:flex items-center">
        <CategoryNavbar categories={categories} locale={locale} />
      </div>

      <Suspense fallback={null}>
        <NavbarSearch locale={locale} />
      </Suspense>
    </div>
  )
}
