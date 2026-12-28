import {
  Hero,
  HomeCategories,
  HomeProductSection,
} from "@/components/sections"

import type { Metadata } from "next"
import { headers } from "next/headers"
import Script from "next/script"
import { buildAlternates, toHreflang } from "@/lib/helpers/hreflang"
import { HomeLiveAuctions } from "@/components/auctions/HomeLiveAuctions"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params

  const headersList = await headers()
  const host = headersList.get("host")
  const protocol = headersList.get("x-forwarded-proto") || "https"
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `${protocol}://${host}`

  const strings = getStorefrontStrings(locale)
  const title = strings.meta.homeTitle
  const description = strings.meta.homeDescription
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "BidRoom"
  const fullTitle = `${title} | ${siteName}`
  const ogImage = "/images/hero/phones-hero.jpg"
  const alternates = buildAlternates(baseUrl, "/", locale)
  const canonical = alternates.canonical

  return {
    title,
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-video-preview": -1,
        "max-snippet": -1,
      },
    },
    alternates,
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName,
      type: "website",
      images: [
        {
          url: ogImage.startsWith("http") ? ogImage : `${baseUrl}${ogImage}`,
          width: 1152,
          height: 864,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.startsWith("http") ? ogImage : `${baseUrl}${ogImage}`],
    },
  }
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  const headersList = await headers()
  const host = headersList.get("host")
  const protocol = headersList.get("x-forwarded-proto") || "https"
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `${protocol}://${host}`

  const siteName =
    process.env.NEXT_PUBLIC_SITE_NAME ||
    "BidRoom"
  const isArabic = locale?.toLowerCase().startsWith("ar")

  return (
    <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start text-primary">
      {/* Organization JSON-LD */}
      <Script
        id="ld-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: siteName,
            url: `${baseUrl}/${locale}`,
            logo: `${baseUrl}/favicon.ico`,
          }),
        }}
      />
      {/* WebSite JSON-LD */}
      <Script
        id="ld-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteName,
            url: `${baseUrl}/${locale}`,
            inLanguage: toHreflang(locale),
          }),
        }}
      />

      <Hero
        locale={locale}
        image="/images/hero/phones-hero.jpg"
        heading={
          isArabic
            ? "مزادات موبايلات جديدة ومستعملة في مصر"
            : "New and used phone auctions in Egypt"
        }
        paragraph={
          isArabic
            ? "اشترِ وبِع الهواتف الذكية الجديدة والمستعملة الموثوقة من بائعين معتمدين في جميع أنحاء مصر."
            : "Buy and sell verified new and pre-owned smartphones from trusted sellers across Egypt."
        }
        buttons={[
          {
            label: isArabic ? "تصفح الموبايلات" : "Browse phones",
            path: `/${locale}/categories`,
          },
          {
            label: isArabic ? "ابدأ البيع" : "Sell now",
            path:
              process.env.NEXT_PUBLIC_VENDOR_URL ||
              "https://vendor.mercurjs.com",
          },
        ]}
      />
      <HomeLiveAuctions locale={locale} />
      <div className="px-4 lg:px-8 w-full">
        <HomeProductSection
          heading={isArabic ? "أحدث العروض" : "Featured listings"}
          locale={locale}
          home
        />
      </div>
      <div className="px-4 lg:px-8 w-full">
        <HomeCategories
          heading={isArabic ? "تسوق حسب الفئة" : "SHOP BY CATEGORY"}
          locale={locale}
        />
      </div>
    </main>
  )
}
