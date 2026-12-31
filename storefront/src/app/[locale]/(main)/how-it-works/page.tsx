import type { Metadata } from "next"

import {
  buildContentPageMetadata,
  ContentPage,
} from "@/components/sections/ContentPage/ContentPage"
import type { ContentPageSlug } from "@/lib/content-pages"

const SLUG: ContentPageSlug = "how-it-works"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return buildContentPageMetadata(SLUG, locale)
}

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <ContentPage slug={SLUG} locale={locale} />
}