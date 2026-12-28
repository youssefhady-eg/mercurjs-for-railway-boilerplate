import { convertToLocale } from "@/lib/helpers/money"
import { getIntlLocale, getStorefrontStrings } from "@/lib/storefront-i18n"
import { HttpTypes } from "@medusajs/types"
import Image from "next/image"

export const CartDropdownItem = ({
  item,
  currency_code,
  locale,
}: {
  item: HttpTypes.StoreCartLineItem
  currency_code: string
  locale?: string
}) => {
  const strings = getStorefrontStrings(locale).cart
  const intlLocale = getIntlLocale(locale)

  const original_total = convertToLocale({
    amount: (item.compare_at_unit_price || 0) * item.quantity,
    currency_code,
    locale: intlLocale,
  })

  const total = convertToLocale({
    amount: item.subtotal ?? 0,
    currency_code,
    locale: intlLocale,
  })

  const quantity = new Intl.NumberFormat(intlLocale).format(item.quantity)

  return (
    <div className="border rounded-sm p-1 flex gap-2 mb-4">
      <div className="w-[100px] h-[132px] flex items-center justify-center">
        {item.thumbnail ? (
          <Image
            src={decodeURIComponent(item.thumbnail)}
            alt={item.product_title || strings.productThumbnail}
            width={80}
            height={90}
            className="w-[80px] h-[90px] object-cover rounded-xs"
          />
        ) : (
          <Image
            src={"/images/placeholder.svg"}
            alt={strings.productThumbnail}
            width={50}
            height={66}
            className="rounded-xs w-[50px] h-[66px] object-contain opacity-30"
          />
        )}
      </div>

      <div className="py-2">
        <h4 className="heading-xs" dir="auto">
          {item.product_title}
        </h4>
        <div className="label-md text-secondary">
          {item.variant?.options
            ?.filter(
              ({ option, value }) =>
                !(
                  option?.title?.trim().toLowerCase() === "default option" ||
                  value?.trim().toLowerCase() === "default option value"
                )
            )
            .map(({ option, id, value }) => (
              <p key={id}>
                {option?.title}: <span className="text-primary">{value}</span>
              </p>
            ))}
          <p>
            {strings.quantity}:{" "}
            <span className="text-primary">{quantity}</span>
          </p>
        </div>
        <div className="pt-2 flex items-center gap-2 mt-4 lg:mt-0">
          <p className="label-lg">{total}</p>
        </div>
      </div>
    </div>
  )
}
