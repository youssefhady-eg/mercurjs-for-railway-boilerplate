import { Cart } from "@/components/sections"
import { getStorefrontStrings } from "@/lib/storefront-i18n"
import { Metadata } from "next"
import { Suspense } from "react"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const strings = getStorefrontStrings(locale).cart
  return {
    title: strings.metaTitle,
    description: strings.metaDescription,
    robots: { index: false, follow: false },
  }
}

export default async function CartPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const strings = getStorefrontStrings(locale).cart
  return (
    <main className="container grid grid-cols-12">
      <Suspense fallback={<>{strings.loading}</>}>
        <Cart locale={locale} />
      </Suspense>
    </main>
  )
}
