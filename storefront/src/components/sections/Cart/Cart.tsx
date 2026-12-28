import { Button } from "@/components/atoms"
import { CartEmpty, CartItems, CartSummary } from "@/components/organisms"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { retrieveCart } from "@/lib/data/cart"
import CartPromotionCode from "../CartReview/CartPromotionCode"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export const Cart = async ({ locale }: { locale?: string }) => {
  const cart = await retrieveCart()
  const strings = getStorefrontStrings(locale).cart

  if (!cart || !cart.items?.length) {
    return <CartEmpty locale={locale} />
  }

  return (
    <>
      <div className="col-span-12 lg:col-span-6">
        <CartItems cart={cart} locale={locale} />
      </div>
      <div className="lg:col-span-2"></div>
      <div className="col-span-12 lg:col-span-4">
        <div className="w-full mb-6 border rounded-sm p-4">
          <CartPromotionCode cart={cart} locale={locale} />
        </div>
        <div className="border rounded-sm p-4 h-fit">
          <CartSummary
            item_total={cart?.item_subtotal || 0}
            shipping_total={cart?.shipping_subtotal || 0}
            total={cart?.total || 0}
            currency_code={cart?.currency_code || ""}
            tax={cart?.tax_total || 0}
            discount_total={cart?.discount_total || 0}
            locale={locale}
          />
          <LocalizedClientLink href="/checkout?step=address">
            <Button className="w-full py-3 flex justify-center items-center">
              {strings.goToCheckout}
            </Button>
          </LocalizedClientLink>
        </div>
      </div>
    </>
  )
}
