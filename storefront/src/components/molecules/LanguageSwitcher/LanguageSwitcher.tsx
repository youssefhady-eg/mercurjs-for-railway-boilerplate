"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export const LanguageSwitcher = () => {
  const pathname = usePathname() || "/eg"
  const normalized = pathname.replace(/^\/(ar|eg)(?=\/|$)/, "")
  const rest = normalized === "/" ? "" : normalized
  const isArabic = pathname.startsWith("/ar")

  return (
    <nav
      aria-label="Language"
      className="flex items-center gap-1 label-sm uppercase"
    >
      <Link
        href={`/eg${rest}`}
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
        href={`/ar${rest}`}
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
