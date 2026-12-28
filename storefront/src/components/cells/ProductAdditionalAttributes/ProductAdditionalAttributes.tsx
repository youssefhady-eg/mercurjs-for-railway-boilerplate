import { ProductPageAccordion } from "@/components/molecules"
import { AdditionalAttributeProps } from "@/types/product"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export const ProductAdditionalAttributes = ({
  attributes,
  locale,
}: {
  attributes: AdditionalAttributeProps[]
  locale?: string
}) => {
  if (!attributes.length) return null
  const strings = getStorefrontStrings(locale)

  return (
    <ProductPageAccordion heading={strings.product.additionalAttributes} defaultOpen={false}>
      {attributes.map((attribute) => (
        <div
          key={attribute.id}
          className="border rounded-sm grid grid-cols-2 text-center label-md"
        >
          <div className="border-r py-3">{attribute.attribute.name}</div>
          <div className="py-3">{attribute.value}</div>
        </div>
      ))}
    </ProductPageAccordion>
  )
}
