import type { Metadata } from "next"

import { SellNowButton } from "@/components/cells/SellNowButton/SellNowButton"
import { buildAlternates } from "@/lib/helpers/hreflang"
import {
  buildFaqJsonLd,
  CONTACT_PLACEHOLDER,
  getContentPage,
  getFaqItems,
  isDraftContentPage,
  type ContentPageSlug,
} from "@/lib/content-pages"

export function buildContentPageMetadata(
  slug: ContentPageSlug,
  locale: string
): Metadata {
  const copy = getContentPage(slug, locale)
  const baseUrl = (
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  ).replace(/\/$/, "")
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "BidRoom"
  const alternates = buildAlternates(baseUrl, `/${slug}`, locale)
  const isDraft = isDraftContentPage(slug)

  return {
    title: copy.title,
    description: copy.metaDescription,
    alternates,
    robots: isDraft
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: `${copy.title} | ${siteName}`,
      description: copy.metaDescription,
      url: alternates.canonical,
      siteName,
      type: "website",
    },
  }
}

export function ContentPage({
  slug,
  locale,
}: {
  slug: ContentPageSlug
  locale?: string
}) {
  const page = getContentPage(slug, locale)
  const faqItems = page.showFaq ? getFaqItems(locale) : []
  const faqJsonLd = page.showFaq ? buildFaqJsonLd(locale) : null

  return (
    <main className="container">
      <article className="mx-auto max-w-4xl py-4 text-start">
        {page.draftNotice ? (
          <p
            role="note"
            className="mb-6 inline-flex border rounded-sm bg-component px-4 py-2 label-md text-primary"
          >
            {page.draftNotice}
          </p>
        ) : null}

        <h1 className="heading-xl text-primary text-start">{page.title}</h1>

        <div className="mt-4 space-y-4">
          {page.intro.map((paragraph) => (
            <p key={paragraph} className="text-md text-secondary text-start">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-8 space-y-8">
          {page.sections.map((section) => (
            <section
              key={section.heading}
              className="border rounded-sm bg-component p-6 text-start"
            >
              <h2 className="heading-md text-primary text-start">
                {section.heading}
              </h2>

              {section.paragraphs?.length ? (
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-md text-secondary text-start"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : null}

              {section.bullets?.length ? (
                <ul className="mt-3 list-disc space-y-2 ps-5 text-md text-secondary text-start">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}

              {section.contactPlaceholder ? (
                <>
                  {/* FILL: contact — plain text only until the owner supplies a real email address or phone number. */}
                  <p
                    className="mt-4 label-lg text-primary text-start"
                    dir="ltr"
                  >
                    {CONTACT_PLACEHOLDER}
                  </p>
                </>
              ) : null}
            </section>
          ))}
        </div>

        {faqItems.length > 0 ? (
          <div className="mt-8 space-y-4">
            {faqItems.map((item) => (
              <section
                key={item.question}
                className="border rounded-sm bg-component p-6 text-start"
              >
                <h2 className="heading-md text-primary text-start">
                  {item.question}
                </h2>
                <p className="mt-3 text-md text-secondary text-start">
                  {item.answer}
                </p>
              </section>
            ))}
          </div>
        ) : null}

        {page.showSellCta ? (
          <div className="mt-8 text-start">
            <SellNowButton locale={locale} />
          </div>
        ) : null}
      </article>

      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
    </main>
  )
}
