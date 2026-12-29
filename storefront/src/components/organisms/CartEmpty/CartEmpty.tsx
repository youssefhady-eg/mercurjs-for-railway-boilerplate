import { Button } from "@/components/atoms"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export function CartEmpty({ locale }: { locale?: string }) {
  const strings = getStorefrontStrings(locale).cart
  return (
    <div className="col-span-12 pt-4 py-6 flex justify-center">
      <div className="w-[466px] max-w-full flex flex-col">
        <h2 className="text-primary heading-lg text-center uppercase">
          {strings.title}
        </h2>
        <p className="mt-2 text-lg text-secondary text-center">
          {strings.emptyTitle}
        </p>
        <LocalizedClientLink href="/categories" className="mt-6">
          <Button className="w-full py-3 flex justify-center items-center">
            {strings.explore}
          </Button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}
