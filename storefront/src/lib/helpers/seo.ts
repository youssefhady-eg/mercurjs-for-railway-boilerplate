import { HttpTypes } from "@medusajs/types"
import { Metadata } from "next"
import { isArabicLocale } from "@/lib/storefront-i18n"

const stripTrailingSlash = (url: string) => url.replace(/\/$/, "")

const getSiteBaseUrl = async () => {
  return stripTrailingSlash(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  )
}

export const getProductUrl = async (handle: string, locale: string) =>
  `${await getSiteBaseUrl()}/${locale}/products/${handle}`

const normalizeText = (value?: string | null) =>
  (value || "").replace(/\s+/g, " ").trim()

const truncate = (value: string, max = 155) => {
  if (value.length <= max) {
    return value
  }

  const clipped = value.slice(0, max)
  const lastSpace = clipped.lastIndexOf(" ")
  const result = lastSpace > max * 0.6 ? clipped.slice(0, lastSpace) : clipped

  return `${result.replace(/[\s,.;:—-]+$/, "")}…`
}

export const generateProductMetadata = async (
  product: HttpTypes.StoreProduct | undefined,
  locale: string
): Promise<Metadata> => {
  if (!product?.handle) {
    return {}
  }

  const baseUrl = await getSiteBaseUrl()
  const canonical = `${baseUrl}/${locale}/products/${product.handle}`

  const description =
    truncate(normalizeText(product?.description)) ||
    (isArabicLocale(locale)
      ? `${product?.title} للبيع في مصر على BidRoom — بائع موثوق وأسعار بالجنيه المصري.`
      : `${product?.title} for sale in Egypt on BidRoom — verified seller, EGP pricing.`)

  const image =
    product?.thumbnail || `${baseUrl}/images/placeholder.svg`

  return {
    title: product?.title,
    description,
    robots: "index, follow",
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical,
    },

    openGraph: {
      title: product?.title,
      description,
      url: canonical,
      siteName: process.env.NEXT_PUBLIC_SITE_NAME,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: product?.title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product?.title,
      description,
      images: [image],
    },
  }
}

export const generateCategoryMetadata = async (
  category: HttpTypes.StoreProductCategory
) => {
  const baseUrl = await getSiteBaseUrl()
  const categoryUrl = `${baseUrl}/categories/${category.handle}`
  const imageUrl = `${baseUrl}/images/categories/${category.handle}.png`

  return {
    robots: "index, follow",
    metadataBase: new URL(categoryUrl),
    title: `${category.name} Category`,
    description: `${category.name} Category - ${process.env.NEXT_PUBLIC_SITE_NAME}`,

    openGraph: {
      title: category.name,
      description: `${category.name} Category - ${process.env.NEXT_PUBLIC_SITE_NAME}`,
      url: categoryUrl,
      siteName: process.env.NEXT_PUBLIC_SITE_NAME,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: category.name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: category.name,
      description: `${category.name} Category - ${process.env.NEXT_PUBLIC_SITE_NAME}`,
      images: [imageUrl],
    },
  }
}
