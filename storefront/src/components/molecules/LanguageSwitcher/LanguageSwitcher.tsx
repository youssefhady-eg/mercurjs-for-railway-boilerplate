"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"

export const LanguageSwitcher = () => {
  const pathname = usePathname() || "/eg"
  const searchParams = useSearchParams()
  const query = searchParams?.toString()
  const suffix = query ? `?${query}` : ""
  const normalized = pathname.replace(/^\/(ar|eg)(?=\/|$)/, "")
  const rest = normalized === "/" ? "" : normalized
  const isArabic = pathname.startsWith("/ar")

  const applyDirection = (target: "ar" | "eg") => {
    const root = document.documentElement
    root.lang = target === "ar" ? "ar" : "en"
    root.dir = target === "ar" ? "rtl" : "ltr"
  }

  return (
    <nav
      aria-label="Language"
      className="flex items-center gap-1 label-sm uppercase"
    >
      <Link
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
      <span className="text-secondary">/</span>
      <Link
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
    </nav>
  )
}
