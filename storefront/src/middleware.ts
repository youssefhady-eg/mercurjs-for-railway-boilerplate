import { HttpTypes } from "@medusajs/types"
import { NextRequest, NextResponse } from "next/server"
import {
  COOKIE_MAX_AGE,
  COOKIE_NAMES,
  LEGACY_COOKIE_NAMES,
  isValidCookieValue,
  type CookieKind,
} from "./lib/cookie-names"

const BACKEND_URL = process.env.MEDUSA_BACKEND_URL
const PUBLISHABLE_API_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY
const DEFAULT_REGION = process.env.NEXT_PUBLIC_DEFAULT_REGION || "us"

const regionMapCache = {
  regionMap: new Map<string, HttpTypes.StoreRegion>(),
  regionMapUpdated: Date.now(),
}

type CookiePlan = {
  value?: string
  writeNew: boolean
  deleteLegacy: boolean
}

type CookiePlans = Record<CookieKind, CookiePlan>

const COOKIE_KINDS: CookieKind[] = ["auth", "cart", "cache"]

function cookieWriteOptions(kind: CookieKind) {
  if (kind === "auth") {
    return {
      maxAge: COOKIE_MAX_AGE.auth,
      httpOnly: true,
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
    }
  }

  if (kind === "cart") {
    return {
      maxAge: COOKIE_MAX_AGE.cart,
      httpOnly: true,
      sameSite: "strict" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
    }
  }

  return {
    maxAge: COOKIE_MAX_AGE.cache,
    path: "/",
  }
}

function cookieDeleteOptions(kind: CookieKind) {
  return {
    ...cookieWriteOptions(kind),
    maxAge: -1,
  }
}

function planCookieMigrations(request: NextRequest): CookiePlans {
  const plans = {} as CookiePlans

  for (const kind of COOKIE_KINDS) {
    const currentValue = request.cookies.get(COOKIE_NAMES[kind])?.value
    const legacyValue = request.cookies.get(LEGACY_COOKIE_NAMES[kind])?.value
    const hasCurrent = isValidCookieValue(kind, currentValue)
    const hasLegacy = isValidCookieValue(kind, legacyValue)

    plans[kind] = {
      value: hasCurrent
        ? currentValue
        : hasLegacy
          ? legacyValue
          : undefined,
      writeNew: !hasCurrent && hasLegacy,
      deleteLegacy: request.cookies.has(LEGACY_COOKIE_NAMES[kind]),
    }
  }

  return plans
}

function withDynamicCacheId(
  plans: CookiePlans,
  shouldSetCacheId: boolean
): CookiePlans {
  if (!shouldSetCacheId || plans.cache.value) {
    return plans
  }

  return {
    ...plans,
    cache: {
      ...plans.cache,
      value: crypto.randomUUID(),
      writeNew: true,
    },
  }
}

function applyCookiePlans(
  response: NextResponse,
  plans: CookiePlans
): NextResponse {
  for (const kind of COOKIE_KINDS) {
    const plan = plans[kind]

    if (plan.deleteLegacy) {
      response.cookies.set(
        LEGACY_COOKIE_NAMES[kind],
        "",
        cookieDeleteOptions(kind)
      )
    }

    if (plan.writeNew && plan.value) {
      response.cookies.set(
        COOKIE_NAMES[kind],
        plan.value,
        cookieWriteOptions(kind)
      )
    }
  }

  return response
}

async function getRegionMap(cacheId: string) {
  const { regionMap, regionMapUpdated } = regionMapCache

  if (!BACKEND_URL) {
    throw new Error(
      "Middleware.ts: Error fetching regions. Did you set up regions in the BidRoom admin and define the backend URL environment variable?"
    )
  }

  if (
    !regionMap.keys().next().value ||
    regionMapUpdated < Date.now() - 3600 * 1000
  ) {
    // Fetch regions from the backend. The JS client needs a Node environment
    // and cannot run in Edge middleware.
    const { regions } = await fetch(`${BACKEND_URL}/store/regions`, {
      headers: {
        "x-publishable-api-key": PUBLISHABLE_API_KEY!,
      },
      next: {
        revalidate: 3600,
        tags: [`regions-${cacheId}`],
      },
      cache: "force-cache",
    }).then(async (response) => {
      const json = await response.json()

      if (!response.ok) {
        throw new Error(json.message)
      }

      return json
    })

    if (!regions?.length) {
      throw new Error(
        "No regions found. Please set up regions in the BidRoom admin."
      )
    }

    // Create a map of country codes to regions.
    regions.forEach((region: HttpTypes.StoreRegion) => {
      region.countries?.forEach((c) => {
        regionMapCache.regionMap.set(c.iso_2 ?? "", region)
      })
    })

    regionMapCache.regionMapUpdated = Date.now()
  }

  return regionMapCache.regionMap
}

async function getCountryCode(
  request: NextRequest,
  regionMap: Map<string, HttpTypes.StoreRegion | number>
) {
  try {
    let countryCode

    const vercelCountryCode = request.headers
      .get("x-vercel-ip-country")
      ?.toLowerCase()

    const urlCountryCode = request.nextUrl.pathname.split("/")[1]?.toLowerCase()

    if (urlCountryCode && regionMap.has(urlCountryCode)) {
      countryCode = urlCountryCode
    } else if (vercelCountryCode && regionMap.has(vercelCountryCode)) {
      countryCode = vercelCountryCode
    } else if (regionMap.has(DEFAULT_REGION)) {
      countryCode = DEFAULT_REGION
    } else if (regionMap.keys().next().value) {
      countryCode = regionMap.keys().next().value
    }

    return countryCode
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error(
        "Middleware.ts: Error getting the country code. Did you set up regions in the BidRoom admin and define the backend URL environment variable?"
      )
    }
  }
}

const PUBLIC_CONTENT_PAGE_ROUTES = new Set([
  "how-it-works",
  "fees",
  "payment",
  "delivery",
  "returns-disputes",
  "faq",
  "sell",
  "about",
  "contact",
  "terms",
  "privacy",
])

const BLOG_POST_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

// Public ISR routes are cached at the CDN edge; a Set-Cookie header on their
// HTML forces Cloudflare to BYPASS the cache for every visitor.
function isPublicIsrPath(pathname: string) {
  if (pathname === "/") {
    return true
  }

  const segments = pathname.split("/").filter(Boolean)
  const route = segments[1]

  if (route === "blog") {
    return (
      segments.length === 2 ||
      (segments.length === 3 && BLOG_POST_SLUG_PATTERN.test(segments[2]))
    )
  }

  return (
    !route ||
    route === "categories" ||
    route === "products" ||
    PUBLIC_CONTENT_PAGE_ROUTES.has(route)
  )
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const basePlans = planCookieMigrations(request)

  // Short-circuit static assets while still migrating legacy cookies.
  if (pathname.includes(".")) {
    return applyCookiePlans(NextResponse.next(), basePlans)
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-pathname", pathname)

  // Only persist the cache id on dynamic routes. Public ISR responses must stay
  // set-cookie free so the CDN can cache them.
  const shouldSetCacheId = !isPublicIsrPath(pathname)
  const plans = withDynamicCacheId(basePlans, shouldSetCacheId)
  const cacheId = plans.cache.value || "public"

  const urlSegment = pathname.split("/")[1]
  const looksLikeLocale = /^[a-z]{2}$/i.test(urlSegment || "")

  // Arabic locale mirrors the Egyptian region and must not be rewritten.
  if (urlSegment?.toLowerCase() === "ar") {
    const response = NextResponse.next({ request: { headers: requestHeaders } })
    return applyCookiePlans(response, plans)
  }

  // Fast path: URL already has a locale segment and cache cookie exists.
  if (looksLikeLocale && plans.cache.value) {
    const response = NextResponse.next({ request: { headers: requestHeaders } })
    return applyCookiePlans(response, plans)
  }

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  applyCookiePlans(response, plans)

  const regionMap = await getRegionMap(cacheId)
  const countryCode = regionMap && (await getCountryCode(request, regionMap))

  const urlHasCountryCode =
    countryCode && pathname.split("/")[1].includes(countryCode)

  // If no country code in URL but we can resolve one, redirect to locale-prefixed path.
  if (!urlHasCountryCode && countryCode) {
    const redirectPath = pathname === "/" ? "" : pathname
    const queryString = request.nextUrl.search ? request.nextUrl.search : ""
    const redirectUrl = `${request.nextUrl.origin}/${countryCode}${redirectPath}${queryString}`
    const redirectResponse = NextResponse.redirect(redirectUrl, 307)
    return applyCookiePlans(redirectResponse, plans)
  }

  return response
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|images|assets|sitemap\\.xml|robots\\.txt|png|svg|jpg|jpeg|gif|webp).*)",
  ],
}
