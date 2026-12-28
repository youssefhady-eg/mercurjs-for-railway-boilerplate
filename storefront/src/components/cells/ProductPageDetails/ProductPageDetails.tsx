import { ProductPageAccordion } from "@/components/molecules"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export const ProductPageDetails = ({
  details,
  locale,
}: {
  details: string
  locale?: string
}) => {
  if (!details) return null
  const strings = getStorefrontStrings(locale)

  return (
    <ProductPageAccordion heading={strings.product.productDetails} defaultOpen={false}>
      <div
        className="product-details"
        dangerouslySetInnerHTML={{
          __html: details,
        }}
      />
    </ProductPageAccordion>
  )
}
