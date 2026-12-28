import { convertToLocale } from "@/lib/helpers/money"
import { getIntlLocale, getStorefrontStrings } from "@/lib/storefront-i18n"

export const CartItemsFooter = ({
  currency_code,
  price,
  locale,
}: {
  currency_code: string
  price: number
  locale?: string
}) => {
  const strings = getStorefrontStrings(locale).cart
  return (
    <div className="border rounded-sm p-4 flex items-center justify-between label-md">
      <p className="text-secondary">{strings.delivery}</p>
      <p>
        {convertToLocale({
          amount: price / 1,
          currency_code,
          locale: getIntlLocale(locale),
        })}
      </p>
    </div>
  )
}
