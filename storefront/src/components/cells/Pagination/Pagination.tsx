"use client"
import { PaginationButton } from "@/components/atoms"
import { CollapseIcon, MeatballsMenuIcon } from "@/icons"
import { usePathname } from "next/navigation"
import {
  formatStorefrontString,
  getIntlLocale,
  getStorefrontStrings,
} from "@/lib/storefront-i18n"

export const Pagination = ({
  pages,
  setPage,
  currentPage,
}: {
  pages: number
  setPage: (page: number) => void
  currentPage: number
}) => {
  const pathname = usePathname()
  const locale = pathname?.split("/")[1] || ""
  const strings = getStorefrontStrings(locale).navigation
  const numberFormat = new Intl.NumberFormat(getIntlLocale(locale))
  const pageLabel = (page: number) => numberFormat.format(page)

  const renderPaginationButtons = () => {
    const buttons = [] as React.ReactNode[]

    if (currentPage > 2) {
      buttons.push(
        <PaginationButton
          key={`gap-left`}
          disabled
          aria-label={strings.morePages}
        >
          <MeatballsMenuIcon />
        </PaginationButton>
      )
    }

    if (currentPage > 1) {
      buttons.push(
        <PaginationButton
          key={`page-${currentPage - 1}`}
          aria-label={formatStorefrontString(strings.goToPage, {
            page: pageLabel(currentPage - 1),
          })}
          onClick={() => setPage(currentPage - 1)}
        >
          {pageLabel(currentPage - 1)}
        </PaginationButton>
      )
    }

    buttons.push(
      <PaginationButton
        key={`page-${currentPage}`}
        isActive
        aria-label={formatStorefrontString(strings.currentPage, {
          page: pageLabel(currentPage),
        })}
      >
        {pageLabel(currentPage)}
      </PaginationButton>
    )

    if (currentPage < pages) {
      buttons.push(
        <PaginationButton
          key={`page-${currentPage + 1}`}
          aria-label={formatStorefrontString(strings.goToPage, {
            page: pageLabel(currentPage + 1),
          })}
          onClick={() => setPage(currentPage + 1)}
        >
          {pageLabel(currentPage + 1)}
        </PaginationButton>
      )
    }

    if (currentPage < pages - 1) {
      buttons.push(
        <PaginationButton
          key={`gap-right`}
          disabled
          aria-label={strings.morePages}
        >
          <MeatballsMenuIcon />
        </PaginationButton>
      )
    }

    return buttons
  }

  return (
    <div className="flex items-center">
      <PaginationButton
        disabled={Boolean(currentPage === 1)}
        onClick={() => setPage(currentPage - 1)}
        className="border-none"
        aria-label={strings.previousPage}
      >
        <CollapseIcon size={20} className="rotate-90 rtl:-scale-x-100" />
      </PaginationButton>

      {renderPaginationButtons()}

      <PaginationButton
        disabled={Boolean(currentPage === pages)}
        onClick={() => setPage(currentPage + 1)}
        className="border-none"
        aria-label={strings.nextPage}
      >
        <CollapseIcon size={20} className="-rotate-90 rtl:-scale-x-100" />
      </PaginationButton>
    </div>
  )
}
