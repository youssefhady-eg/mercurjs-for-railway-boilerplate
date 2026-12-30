import { Suspense } from "react"
import {
  ProductDetailsFooter,
  ProductDetailsHeader,
  ProductDetailsSeller,
  ProductDetailsShipping,
  ProductPageDetails,
  ProductAdditionalAttributes,
} from "@/components/cells"
import {
  ProductChatAction,
  ProductWishlistAction,
} from "@/components/cells/ProductDetailsHeader/ProductUserActions"
import { AdditionalAttributeProps } from "@/types/product"
import { SellerProps } from "@/types/seller"
import { HttpTypes } from "@medusajs/types"

export const ProductDetails = async ({
  product,
  locale,
}: {
  product: HttpTypes.StoreProduct & {
    seller?: SellerProps
    attribute_values?: AdditionalAttributeProps[]
  }
  locale: string
}) => {
  return (
    <div>
      <ProductDetailsHeader
        product={product}
        locale={locale}
        wishlistSlot={
          <Suspense fallback={null}>
            <ProductWishlistAction productId={product.id} />
          </Suspense>
        }
        chatSlot={
          product.seller ? (
            <Suspense fallback={null}>
              <ProductChatAction product={product} seller={product.seller} />
            </Suspense>
          ) : null
        }
      />
      <ProductPageDetails details={product?.description || ""} locale={locale} />
      <ProductAdditionalAttributes
        attributes={product?.attribute_values || []}
        locale={locale}
      />
      <ProductDetailsShipping locale={locale} />
      <ProductDetailsSeller seller={product?.seller} locale={locale} />
      <ProductDetailsFooter
        tags={product?.tags || []}
        posted={product?.created_at}
        locale={locale}
      />
    </div>
  )
}
