import type { Metadata } from "next"

import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import {
  formatBlogDate,
  getBlogUiCopy,
  getPublishedPosts,
} from "@/lib/blog"
import { buildAlternates } from "@/lib/helpers/hreflang"

const getSiteUrl = () =>
  (process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000").replace(
    /\/$/,
    ""
  )

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const copy = getBlogUiCopy(locale)
  const baseUrl = getSiteUrl()
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "BidRoom"
  const alternates = buildAlternates(baseUrl, "/blog", locale)
  const hasPublishedPosts = getPublishedPosts(locale).length > 0

  return {
    title: copy.heading,
    description: copy.description,
    alternates,
    robots: {
      index: hasPublishedPosts,
      follow: true,
    },
    openGraph: {
      title: `${copy.heading} | ${siteName}`,
      description: copy.description,
      url: alternates.canonical,
      siteName,
      type: "website",
    },
  }
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const copy = getBlogUiCopy(locale)
  const posts = getPublishedPosts(locale)

  return (
    <main className="container">
      <div className="mx-auto max-w-4xl py-4 text-start">
        <h1 className="heading-xl text-primary text-start">{copy.heading}</h1>

        {posts.length === 0 ? (
          <p className="mt-4 text-md text-secondary text-start">
            {copy.emptyState}
          </p>
        ) : (
          <div className="mt-8 grid gap-4">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="border rounded-sm bg-component p-6 text-start"
              >
                <h2 className="heading-md text-primary text-start">
                  <LocalizedClientLink
                    href={`/blog/${post.slug}`}
                    className="hover:underline"
                  >
                    {post.title}
                  </LocalizedClientLink>
                </h2>
                <p className="mt-2 text-md text-secondary text-start">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 label-md text-secondary text-start">
                  <span>{post.category}</span>
                  <time dateTime={post.publishedAt}>
                    {formatBlogDate(post.publishedAt, locale)}
                  </time>
                  <LocalizedClientLink
                    href={`/blog/${post.slug}`}
                    className="underline"
                  >
                    {copy.readMore}
                  </LocalizedClientLink>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
