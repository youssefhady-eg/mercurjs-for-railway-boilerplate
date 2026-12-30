"use client"

import Image from "next/image"
import { Button } from "@/components/atoms"
import { HttpTypes } from "@medusajs/types"
import { BaseHit, Hit } from "instantsearch.js"
import clsx from "clsx"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { getProductPrice } from "@/lib/helpers/get-product-price"
import {
  formatStorefrontString,
  getStorefrontStrings,
  isArabicLocale,
} from "@/lib/storefront-i18n"

export const ProductCard = ({
  product,
  api_product,
  locale,
}: {
  product: Hit<HttpTypes.StoreProduct> | Partial<Hit<BaseHit>>
  api_product?: HttpTypes.StoreProduct | null
  locale?: string
}) => {
  if (!api_product) {
    return null
  }

  const strings = getStorefrontStrings(locale)
  const { cheapestPrice } = getProductPrice({
    product: api_product! as HttpTypes.StoreProduct,
    locale,
  })

  const productName = String(product.title || strings.productCard.productFallback)
  const isEnglishTitleInRtl =
    isArabicLocale(locale) && !/[\u0600-\u06FF]/.test(productName)
  const titleDirection = isEnglishTitleInRtl ? "ltr" : undefined

  return (
    <div
      className={clsx(
        "relative group border rounded-sm flex flex-col justify-between p-1 w-full lg:w-[calc(25%-1rem)] min-w-[250px]"
      )}
    >
      <div className="relative w-full h-full bg-primary aspect-square">
        <LocalizedClientLink
          href={`/products/${product.handle}`}
          aria-label={formatStorefrontString(strings.productCard.view, {
            name: productName,
          })}
          title={formatStorefrontString(strings.productCard.view, {
            name: productName,
          })}
        >
          <div className="overflow-hidden rounded-sm w-full h-full flex justify-center align-center ">
            {product.thumbnail ? (
              <Image
                src={decodeURIComponent(product.thumbnail)}
                alt={formatStorefrontString(strings.productCard.imageAlt, {
                  name: productName,
                })}
                width={100}
                height={100}
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                loading="lazy"
                className="object-cover aspect-square w-full object-center h-full lg:group-hover:-mt-14 transition-all duration-300 rounded-xs"
              />
            ) : (
              <Image
                src="/images/placeholder.svg"
                alt={formatStorefrontString(strings.productCard.imagePlaceholder, {
                  name: productName,
                })}
                width={100}
                height={100}
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                loading="lazy"
              />
            )}
          </div>
        </LocalizedClientLink>
        <LocalizedClientLink
          href={`/products/${product.handle}`}
          aria-label={formatStorefrontString(strings.productCard.viewMore, {
            name: productName,
          })}
          title={formatStorefrontString(strings.productCard.viewMore, {
            name: productName,
          })}
        >
          <Button className="absolute rounded-sm bg-action text-action-on-primary h-auto lg:h-[48px] lg:group-hover:block hidden w-full uppercase bottom-1 z-10">
            {strings.productCard.seeMore}
          </Button>
        </LocalizedClientLink>
      </div>
      <LocalizedClientLink
        href={`/products/${product.handle}`}
        aria-label={formatStorefrontString(strings.productCard.goToPage, {
          name: productName,
        })}
        title={formatStorefrontString(strings.productCard.goToPage, {
          name: productName,
        })}
      >
        <div className="flex justify-between p-4">
          <div className="min-w-0 w-full text-start">
            <h3
              className={clsx(
                "heading-sm truncate",
                isEnglishTitleInRtl ? "[text-align:right]" : "text-start"
              )}
              dir={titleDirection}
            >
              {product.title}
            </h3>
            <div className="flex items-center gap-2 mt-2">
              <p className="font-medium">
                {cheapestPrice?.calculated_price || strings.productCard.notAvailable}
              </p>
              {cheapestPrice?.calculated_price &&
                cheapestPrice?.calculated_price !==
                  cheapestPrice?.original_price && (
                <p className="text-sm text-gray-500 line-through">
                  {cheapestPrice?.original_price}
                </p>
              )}
            </div>
          </div>
        </div>
      </LocalizedClientLink>
    </div>
  )
}
