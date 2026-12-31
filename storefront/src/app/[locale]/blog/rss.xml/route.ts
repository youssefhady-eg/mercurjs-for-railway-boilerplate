import { getBlogLanguage, getPublishedPosts } from "@/lib/blog"

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")

const getSiteUrl = () =>
  (process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000").replace(
    /\/$/,
    ""
  )

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params
  const language = getBlogLanguage(locale)
  const isArabic = language === "ar"
  const urlLocale = isArabic ? "ar" : "eg"
  const baseUrl = getSiteUrl()
  const posts = getPublishedPosts(locale)
  const channelLink = `${baseUrl}/${urlLocale}/blog`
  const title = isArabic ? "مدونة BidRoom" : "BidRoom Blog"
  const description = isArabic
    ? "أحدث المقالات من BidRoom"
    : "Latest articles from BidRoom"

  const items = posts
    .map((post) => {
      const link = `${baseUrl}/${urlLocale}/blog/${post.slug}`
      const category = post.category
        ? `<category>${escapeXml(post.category)}</category>`
        : ""

      return [
        "<item>",
        `<title>${escapeXml(post.title)}</title>`,
        `<link>${escapeXml(link)}</link>`,
        `<guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `<pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>`,
        `<description>${escapeXml(post.excerpt)}</description>`,
        category,
        "</item>",
      ].join("")
    })
    .join("")

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    "<channel>",
    `<title>${escapeXml(title)}</title>`,
    `<link>${escapeXml(channelLink)}</link>`,
    `<description>${escapeXml(description)}</description>`,
    `<language>${isArabic ? "ar-EG" : "en-EG"}</language>`,
    items,
    "</channel>",
    "</rss>",
  ].join("")

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  })
}
