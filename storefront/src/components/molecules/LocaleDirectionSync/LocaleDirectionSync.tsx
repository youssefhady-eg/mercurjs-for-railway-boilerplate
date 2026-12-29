"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

export const LocaleDirectionSync = () => {
  const pathname = usePathname() || "/"

  useEffect(() => {
    const isArabic = pathname === "/ar" || pathname.startsWith("/ar/")
    const root = document.documentElement
    root.lang = isArabic ? "ar" : "en"
    root.dir = isArabic ? "rtl" : "ltr"
  }, [pathname])

  return null
}
