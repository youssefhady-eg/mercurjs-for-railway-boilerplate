"use client"

import { convertToLocale } from "@/lib/helpers/money"
import { getIntlLocale, getStorefrontStrings } from "@/lib/storefront-i18n"

export const CartSummary = ({
  item_total,
  shipping_total,
  total,
  currency_code,
  tax,
  discount_total,
  locale,
}: {
  item_total: number
  shipping_total: number
  total: number
  currency_code: string
  tax: number
  discount_total: number
  locale?: string
}) => {
  const strings = getStorefrontStrings(locale).cart
  const intlLocale = getIntlLocale(locale)
  const format = (amount: number) =>
    convertToLocale({ amount, currency_code, locale: intlLocale })

  return (
    <div>
      <div className="space-y-4 label-md text-secondary mb-4">
        <div className="flex justify-between">
          <span>{strings.items}:</span>
          <span className="text-primary">{format(item_total)}</span>
        </div>
        <div className="flex justify-between">
          <span>{strings.delivery}:</span>
          <span className="text-primary">{format(shipping_total)}</span>
        </div>
        <div className="flex justify-between">
          <span>{strings.tax}:</span>
          <span className="text-primary">{format(tax)}</span>
        </div>
        <div className="flex justify-between">
          <span>{strings.discount}:</span>
          <span className="text-primary">{format(discount_total)}</span>
        </div>
        <div className="flex justify-between border-t pt-4 items-center">
          <span>{strings.total}:</span>
          <span className="label-xl text-primary">{format(total)}</span>
        </div>
      </div>
    </div>
  )
}
