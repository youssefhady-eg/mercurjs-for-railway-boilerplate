import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { CollapseIcon } from "@/icons"
import { SellerInfo } from "@/components/molecules"
import { SellerProps } from "@/types/seller"

export const ProductDetailsSeller = ({
  seller,
  locale,
}: {
  seller?: SellerProps
  locale?: string
}) => {
  if (!seller) return null

  return (
    <div className="border rounded-sm">
      <div className="p-4">
        <LocalizedClientLink href={`/sellers/${seller.handle}`}>
          <div className="flex justify-between items-center">
            <SellerInfo seller={seller} locale={locale} />
            <CollapseIcon className="-rotate-90 rtl:rotate-90" />
          </div>
        </LocalizedClientLink>
      </div>
    </div>
  )
}
