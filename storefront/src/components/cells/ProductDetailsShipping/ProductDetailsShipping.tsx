import { ProductPageAccordion } from "@/components/molecules"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export const ProductDetailsShipping = ({ locale }: { locale?: string }) => {
  const strings = getStorefrontStrings(locale)
  return (
    <ProductPageAccordion heading={strings.product.deliveryReturns} defaultOpen={false}>
      <div className="product-details">
        <ul>
          {strings.product.deliveryReturnsBullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </ProductPageAccordion>
  )
}
