"use client"
import { cn } from "@/lib/utils"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"

import { ForwardIcon } from "@/icons"
import { usePathname } from "next/navigation"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

interface BreadcrumbsProps {
  items: { label: string; path: string }[]
  className?: string
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const pathname = usePathname()
  const locale = pathname?.split("/")[1] || ""
  const strings = getStorefrontStrings(locale)

  return (
    <nav
      className={cn("flex", className)}
      aria-label={strings.navigation.breadcrumb}
    >
      <ol className="inline-flex items-center gap-2">
        {items.map(({ path, label }, index) => {
          const isActive = pathname === path
          return (
            <li key={path} className="inline-flex items-center">
              {index > 0 && (
                <ForwardIcon size={16} className="rtl:-scale-x-100" />
              )}
              <LocalizedClientLink
                href={path}
                className={cn(
                  "inline-flex items-center label-md text-primary",
                  index > 0 && "ms-2",
                  isActive && "text-secondary"
                )}
              >
                {label}
              </LocalizedClientLink>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
