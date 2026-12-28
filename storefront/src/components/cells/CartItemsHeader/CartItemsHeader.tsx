import { Divider } from "@/components/atoms"
import { SingleProductSeller } from "@/types/product"
import { SellerAvatar } from "../SellerAvatar/SellerAvatar"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export const CartItemsHeader = ({
  seller,
  locale,
}: {
  seller: SingleProductSeller
  locale?: string
}) => {
  const strings = getStorefrontStrings(locale).cart
  const joinedDate = seller.created_at
    ? new Intl.DateTimeFormat("en-CA", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date(seller.created_at))
    : ""

  return (
    <LocalizedClientLink href={`/sellers/${seller.handle}`}>
      <div className="border rounded-sm p-4 flex gap-4 items-center">
        <SellerAvatar photo={seller.photo} size={32} alt={seller.name} />

        <div className="lg:flex gap-2">
          <p className="uppercase heading-xs">{seller.name}</p>
          {seller.id !== "bidroom" && (
            <div className="flex items-center gap-2">
              <Divider square />
              <p className="label-md text-secondary">
                {strings.joined}: {joinedDate}
              </p>
            </div>
          )}
        </div>
      </div>
    </LocalizedClientLink>
  )
}
