export type BlogLanguage = "en" | "ar"

export type BlogPostStatus = "draft" | "published"

export type BlogSection = {
  heading: string
  paragraphs?: readonly string[]
  bullets?: readonly string[]
}

export type BlogLocaleContent = {
  title: string
  excerpt: string
  body: readonly BlogSection[]
}

export type BlogAuthor = {
  name: string
  slug: string
}

export type BlogHeroImage = {
  src: string
  altEn: string
  altAr: string
}

export type BidRoomBlogPost = {
  slug: string
  status: BlogPostStatus
  publishedAt: string
  updatedAt: string
  author: BlogAuthor
  category: string
  tags: readonly string[]
  heroImage?: BlogHeroImage
  en: BlogLocaleContent
  ar: BlogLocaleContent
}

export type LocalizedBlogPost = {
  slug: string
  publishedAt: string
  updatedAt: string
  author: BlogAuthor
  category: string
  tags: readonly string[]
  heroImage?: BlogHeroImage
  language: BlogLanguage
  title: string
  excerpt: string
  body: readonly BlogSection[]
  heroImageAlt?: string
}

export type BlogUiCopy = {
  heading: string
  description: string
  emptyState: string
  readMore: string
  by: string
  published: string
  updated: string
}

export const BLOG_UI_COPY: Record<BlogLanguage, BlogUiCopy> = {
  en: {
    heading: "Blog",
    description: "BidRoom blog",
    emptyState: "No articles yet",
    readMore: "Read more",
    by: "By",
    published: "Published",
    updated: "Updated",
  },
  ar: {
    heading: "المدونة",
    description: "مدونة BidRoom",
    emptyState: "لا توجد مقالات بعد",
    readMore: "اقرأ المزيد",
    by: "بقلم",
    published: "نُشر",
    updated: "حُدّث",
  },
}

export const getBlogLanguage = (locale?: string | null): BlogLanguage =>
  locale?.toLowerCase().startsWith("ar") ? "ar" : "en"

export const getBlogUiCopy = (locale?: string | null): BlogUiCopy =>
  BLOG_UI_COPY[getBlogLanguage(locale)]

// Add published posts here. Both `en` and `ar` must be complete for a post
// to be publishable; a missing locale keeps it as a draft.
//
// Example post object (kept as a comment only, never rendered):
// {
//   slug: "example-post",
//   status: "published",
//   publishedAt: "2026-12-31T00:00:00.000Z",
//   updatedAt: "2026-12-31T00:00:00.000Z",
//   author: { name: "BidRoom Editorial", slug: "bidroom-editorial" },
//   category: "Announcements",
//   tags: ["BidRoom"],
//   heroImage: {
//     src: "/images/hero/phones-hero.jpg",
//     altEn: "Example hero image",
//     altAr: "صورة توضيحية",
//   },
//   en: {
//     title: "Example title",
//     excerpt: "Example excerpt",
//     body: [
//       { heading: "Example section", paragraphs: ["Example paragraph"] },
//     ],
//   },
//   ar: {
//     title: "عنوان مثال",
//     excerpt: "مقتطف مثال",
//     body: [
//       { heading: "قسم مثال", paragraphs: ["فقرة مثال"] },
//     ],
//   },
// }
export const BLOG_POSTS: BidRoomBlogPost[] = []

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0

const isCompleteLocaleContent = (
  content: BlogLocaleContent | null | undefined
): content is BlogLocaleContent => {
  if (!content) return false
  if (!isNonEmptyString(content.title) || !isNonEmptyString(content.excerpt)) {
    return false
  }
  if (!Array.isArray(content.body) || content.body.length === 0) return false

  return content.body.every((section) => {
    if (!section || !isNonEmptyString(section.heading)) return false
    const paragraphs = section.paragraphs ?? []
    const bullets = section.bullets ?? []
    if (!Array.isArray(paragraphs) || !Array.isArray(bullets)) return false
    if (paragraphs.length === 0 && bullets.length === 0) return false

    return [...paragraphs, ...bullets].every(isNonEmptyString)
  })
}

const isValidDate = (value: string) => !Number.isNaN(Date.parse(value))

const assertValidBlogPosts = (posts: readonly BidRoomBlogPost[]) => {
  const seenSlugs = new Set<string>()
  const now = Date.now()

  for (const post of posts) {
    if (!post || !isNonEmptyString(post.slug) || !SLUG_PATTERN.test(post.slug)) {
      throw new Error(`[blog] Invalid post slug: ${post?.slug ?? "missing"}`)
    }
    if (seenSlugs.has(post.slug)) {
      throw new Error(`[blog] Duplicate post slug: ${post.slug}`)
    }
    seenSlugs.add(post.slug)

    if (post.status !== "draft" && post.status !== "published") {
      throw new Error(`[blog] Invalid post status for "${post.slug}"`)
    }
    if (!isValidDate(post.publishedAt)) {
      throw new Error(`[blog] Invalid publishedAt for "${post.slug}"`)
    }
    if (!isValidDate(post.updatedAt)) {
      throw new Error(`[blog] Invalid updatedAt for "${post.slug}"`)
    }
    if (Date.parse(post.publishedAt) > now) {
      throw new Error(`[blog] Future publishedAt for "${post.slug}"`)
    }
    if (!isNonEmptyString(post.author?.name) || !isNonEmptyString(post.author?.slug)) {
      throw new Error(`[blog] Missing author for "${post.slug}"`)
    }
    if (!isNonEmptyString(post.category)) {
      throw new Error(`[blog] Missing category for "${post.slug}"`)
    }
  }
}

const isPublishedBlogPost = (post: BidRoomBlogPost) =>
  post.status === "published" &&
  isCompleteLocaleContent(post.en) &&
  isCompleteLocaleContent(post.ar)

const getLocalizedPost = (
  post: BidRoomBlogPost,
  language: BlogLanguage
): LocalizedBlogPost => {
  const content = post[language]
  return {
    slug: post.slug,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    author: post.author,
    category: post.category,
    tags: post.tags,
    heroImage: post.heroImage,
    language,
    title: content.title,
    excerpt: content.excerpt,
    body: content.body,
    heroImageAlt: post.heroImage
      ? language === "ar"
        ? post.heroImage.altAr
        : post.heroImage.altEn
      : undefined,
  }
}

export const getPublishedPosts = (
  lang?: string | null
): LocalizedBlogPost[] => {
  assertValidBlogPosts(BLOG_POSTS)
  const language = getBlogLanguage(lang)

  return BLOG_POSTS.filter(isPublishedBlogPost)
    .slice()
    .sort(
      (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
    )
    .map((post) => getLocalizedPost(post, language))
}

export const getPostBySlug = (slug: string): BidRoomBlogPost | null => {
  assertValidBlogPosts(BLOG_POSTS)
  const post = BLOG_POSTS.find((candidate) => candidate.slug === slug)
  return post && isPublishedBlogPost(post) ? post : null
}

export const getLocalizedPostBySlug = (
  slug: string,
  lang?: string | null
): LocalizedBlogPost | null => {
  const post = getPostBySlug(slug)
  return post ? getLocalizedPost(post, getBlogLanguage(lang)) : null
}

export const getBlogCategories = (lang?: string | null): string[] => {
  const categories = new Set(
    getPublishedPosts(lang).map((post) => post.category)
  )
  return Array.from(categories)
}

export const formatBlogDate = (
  isoDate: string,
  locale?: string | null
): string => {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return isoDate

  return new Intl.DateTimeFormat(
    locale?.toLowerCase().startsWith("ar") ? "ar-EG-u-nu-latn" : "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }
  ).format(date)
}
