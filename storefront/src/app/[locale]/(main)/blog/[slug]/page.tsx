import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"

import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import {
  formatBlogDate,
  getBlogUiCopy,
  getLocalizedPostBySlug,
  getPublishedPosts,
} from "@/lib/blog"
import { buildAlternates, toHreflang } from "@/lib/helpers/hreflang"

const getSiteUrl = () =>
  (process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000").replace(
    /\/$/,
    ""
  )

const toAbsoluteUrl = (value: string, baseUrl: string) =>
  value.startsWith("http") ? value : `${baseUrl}${value}`

export async function generateStaticParams() {
  return getPublishedPosts("en").map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const post = getLocalizedPostBySlug(slug, locale)
  if (!post) return {}

  const baseUrl = getSiteUrl()
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "BidRoom"
  const alternates = buildAlternates(baseUrl, `/blog/${post.slug}`, locale)
  const heroImage = post.heroImage
    ? {
        url: toAbsoluteUrl(post.heroImage.src, baseUrl),
        alt: post.heroImageAlt ?? post.title,
      }
    : undefined

  return {
    title: post.title,
    description: post.excerpt,
    alternates,
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: `${post.title} | ${siteName}`,
      description: post.excerpt,
      url: alternates.canonical,
      siteName,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      section: post.category,
      tags: [...post.tags],
      ...(heroImage ? { images: [heroImage] } : {}),
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const post = getLocalizedPostBySlug(slug, locale)
  if (!post) notFound()

  const copy = getBlogUiCopy(locale)
  const baseUrl = getSiteUrl()
  const alternates = buildAlternates(baseUrl, `/blog/${post.slug}`, locale)
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    inLanguage: toHreflang(locale),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": alternates.canonical,
    },
    ...(post.heroImage
      ? { image: toAbsoluteUrl(post.heroImage.src, baseUrl) }
      : {}),
    ...(post.category ? { articleSection: post.category } : {}),
    ...(post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
  }

  return (
    <main className="container">
      <article className="mx-auto max-w-4xl py-4 text-start">
        <LocalizedClientLink
          href="/blog"
          className="label-md text-secondary hover:underline"
        >
          {copy.heading}
        </LocalizedClientLink>

        <h1 className="heading-xl text-primary text-start">{post.title}</h1>
        <p className="mt-4 text-md text-secondary text-start">
          {post.excerpt}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 label-md text-secondary text-start">
          <span>
            {copy.by} {post.author.name}
          </span>
          <time dateTime={post.publishedAt}>
            {copy.published} {formatBlogDate(post.publishedAt, locale)}
          </time>
          {post.updatedAt !== post.publishedAt ? (
            <time dateTime={post.updatedAt}>
              {copy.updated} {formatBlogDate(post.updatedAt, locale)}
            </time>
          ) : null}
          <span>{post.category}</span>
        </div>

        {post.tags.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2 text-start">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="border rounded-sm px-2 py-1 label-md text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        {post.heroImage ? (
          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-sm border">
            <Image
              src={post.heroImage.src}
              alt={post.heroImageAlt ?? post.title}
              fill
              priority
              sizes="(min-width: 1024px) 896px, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="mt-8 space-y-8">
          {post.body.map((section, index) => (
            <section
              key={`${section.heading}-${index}`}
              className="border rounded-sm bg-component p-6 text-start"
            >
              <h2 className="heading-md text-primary text-start">
                {section.heading}
              </h2>

              {section.paragraphs?.length ? (
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={`${section.heading}-paragraph-${paragraphIndex}`}
                      className="text-md text-secondary text-start"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : null}

              {section.bullets?.length ? (
                <ul className="mt-3 list-disc space-y-2 ps-5 text-md text-secondary text-start">
                  {section.bullets.map((bullet, bulletIndex) => (
                    <li key={`${section.heading}-bullet-${bulletIndex}`}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  )
}
