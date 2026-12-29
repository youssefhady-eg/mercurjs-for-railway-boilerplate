"use client"

import { Input } from "@/components/atoms"
import { SearchIcon } from "@/icons"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { getStorefrontStrings, isArabicLocale } from "@/lib/storefront-i18n"

export const NavbarSearch = ({ locale }: { locale?: string }) => {
  const searchParams = useSearchParams()
  const params = useParams()
  const router = useRouter()
  const activeLocale =
    locale || (typeof params?.locale === "string" ? params.locale : undefined)
  const pathLocale = isArabicLocale(activeLocale)
    ? "ar"
    : typeof activeLocale === "string" && activeLocale
    ? activeLocale
    : "eg"
  const strings = getStorefrontStrings(activeLocale)

  const [search, setSearch] = useState(searchParams.get("query") || "")

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = search.trim()
    if (trimmed) {
      router.push(`/${pathLocale}/categories?query=${encodeURIComponent(trimmed)}`)
    } else {
      router.push(`/${pathLocale}/categories`)
    }
  }

  return (
    <form className="flex items-center" method="GET" onSubmit={submitHandler}>
      <Input
        icon={<SearchIcon />}
        placeholder={strings.header.searchProduct}
        value={search}
        changeValue={setSearch}
      />
      <input type="submit" className="hidden" />
    </form>
  )
}
