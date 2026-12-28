"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export const LanguageSwitcher = () => {
  const pathname = usePathname() || "/eg"
  const searchParams = useSearchParams()
  const query = searchParams?.toString()
  const suffix = query ? `?${query}` : ""
  const normalized = pathname.replace(/^\/(ar|eg)(?=\/|$)/, "")
  const rest = normalized === "/" ? "" : normalized
  const isArabic = pathname.startsWith("/ar")
  const strings = getStorefrontStrings(isArabic ? "ar" : "en")

  const applyDirection = (target: "ar" | "eg") => {
    const root = document.documentElement
    root.lang = target === "ar" ? "ar" : "en"
    root.dir = target === "ar" ? "rtl" : "ltr"
  }

  const englishLink = (
    <Link
      key="en"
      href={`/eg${rest}${suffix}`}
      onClick={() => applyDirection("eg")}
      className={
        isArabic
          ? "text-secondary hover:text-primary"
          : "text-primary font-semibold underline underline-offset-4"
      }
      aria-current={isArabic ? undefined : "true"}
    >
      EN
    </Link>
  )

  const arabicLink = (
    <Link
      key="ar"
      href={`/ar${rest}${suffix}`}
      onClick={() => applyDirection("ar")}
      className={
        isArabic
          ? "text-primary font-semibold underline underline-offset-4"
          : "text-secondary hover:text-primary"
      }
      aria-current={isArabic ? "true" : undefined}
    >
      AR
    </Link>
  )

  const links = isArabic
    ? [arabicLink, <span key="sep" className="text-secondary">/</span>, englishLink]
    : [englishLink, <span key="sep" className="text-secondary">/</span>, arabicLink]

  return (
    <nav
      aria-label={strings.navigation.language}
      className="flex items-center gap-1 label-sm uppercase"
    >
      {links}
    </nav>
  )
}
