"use client"

import { Button } from "@/components/atoms"
import { HttpTypes } from "@medusajs/types"
import { ProductVariants } from "@/components/molecules"
import { getProductPrice } from "@/lib/helpers/get-product-price"
import { ReactNode, useEffect, useState } from "react"
import { addToCart } from "@/lib/data/cart"
import { SellerProps } from "@/types/seller"
import { toast } from "@/lib/helpers/toast"
import { useCartContext } from "@/components/providers"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

const optionsAsKeymap = (
  variantOptions: HttpTypes.StoreProductVariant["options"]
) => {
  return variantOptions?.reduce(
    (
      acc: Record<string, string>,
      varopt: HttpTypes.StoreProductOptionValue
    ) => {
      acc[varopt.option?.title.toLowerCase() || ""] = varopt.value

      return acc
    },
    {}
  )
}

export const ProductDetailsHeader = ({
  product,
  locale,
  wishlistSlot,
  chatSlot,
}: {
  product: HttpTypes.StoreProduct & { seller?: SellerProps }
  locale: string
  wishlistSlot?: ReactNode
  chatSlot?: ReactNode
}) => {
  const { onAddToCart, cart } = useCartContext()
  const [isAdding, setIsAdding] = useState(false)
  const [allSearchParams, setAllSearchParams] = useState<
    Record<string, string>
  >({})
  const strings = getStorefrontStrings(locale)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const query: Record<string, string> = {}
    params.forEach((value, key) => {
      if (key !== "sortBy" && key !== "page") query[key] = value
    })
    setAllSearchParams(query)
  }, [])

  const { cheapestVariant, cheapestPrice } = getProductPrice({
    product,
    locale,
  })

  // Check if product has any valid prices in current region
  const hasAnyPrice = cheapestPrice !== null && cheapestVariant !== null

  // set default variant
  const selectedVariant = hasAnyPrice
    ? {
        ...optionsAsKeymap(cheapestVariant.options ?? null),
        ...allSearchParams,
      }
    : allSearchParams

  // get selected variant id
  const variantId =
    product.variants?.find(({ options }: { options: any }) =>
      options?.length
        ? options.every((option: any) =>
            selectedVariant[
              option.option?.title.toLowerCase() || ""
            ]?.includes(option.value)
          )
        : false
    )?.id ||
    (product.variants?.length === 1 ? product.variants[0]?.id : "") ||
    cheapestVariant?.id ||
    ""

  // get variant price
  const { variantPrice } = getProductPrice({
    product,
    variantId,
    locale,
  })

  const variantStock =
    product.variants?.find(({ id }) => id === variantId)?.inventory_quantity ||
    0

  const variantHasPrice = !!product.variants?.find(({ id }) => id === variantId)
    ?.calculated_price

  const isVariantStockMaxLimitReached =
    (cart?.items?.find((item) => item.variant_id === variantId)?.quantity ??
      0) >= variantStock

  // add the selected variant to the cart
  const handleAddToCart = async () => {
    if (!variantId || !hasAnyPrice) return null

    setIsAdding(true)

    const subtotal = +(variantPrice?.calculated_price_without_tax_number || 0)
    const total = +(variantPrice?.calculated_price_number || 0)

    const storeCartLineItem = {
      thumbnail: product.thumbnail || "",
      product_title: product.title,
      quantity: 1,
      subtotal,
      total,
      tax_total: total - subtotal,
      variant_id: variantId,
      product_id: product.id,
      variant: product.variants?.find(({ id }) => id === variantId),
    }

    try {
      if (!isVariantStockMaxLimitReached) {
        onAddToCart(storeCartLineItem, variantPrice?.currency_code || "eur")
      }
      await addToCart({
        variantId: variantId,
        quantity: 1,
        countryCode: locale,
      })
    } catch (error) {
      toast.error({
        title: strings.product.errorAddingToCart,
        description: strings.product.errorAddingToCartDescription,
      })
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className="border rounded-sm p-5">
      <div className="flex justify-between">
        <div>
          <h2 className="label-md text-secondary">
            {/* {product?.brand || "No brand"} */}
          </h2>
          <h1 className="heading-lg text-primary text-start">{product.title}</h1>
          <div className="mt-2 flex gap-2 items-center">
            {hasAnyPrice && variantPrice ? (
              <>
                <span className="heading-md text-primary">
                  {variantPrice.calculated_price}
                </span>
                {variantPrice.calculated_price_number !==
                  variantPrice.original_price_number && (
                  <span className="label-md text-secondary line-through">
                    {variantPrice.original_price}
                  </span>
                )}
              </>
            ) : (
              <span className="label-md text-secondary pt-2 pb-4">
                {strings.product.notAvailableInRegion}
              </span>
            )}
          </div>
        </div>
        <div>{wishlistSlot}</div>
      </div>
      {/* Product Variants */}
      {hasAnyPrice && (
        <ProductVariants product={product} selectedVariant={selectedVariant} />
      )}
      {/* Add to Cart */}
      <Button
        onClick={handleAddToCart}
        disabled={!variantStock || !variantHasPrice || !hasAnyPrice}
        loading={isAdding}
        className="w-full uppercase mb-4 py-3 flex justify-center"
        size="large"
      >
        {!hasAnyPrice
          ? strings.product.notAvailableInRegion
          : variantStock && variantHasPrice
          ? strings.product.addToCart
          : strings.product.outOfStock}
      </Button>
      {/* Seller message */}
      {chatSlot}
    </div>
  )
}
