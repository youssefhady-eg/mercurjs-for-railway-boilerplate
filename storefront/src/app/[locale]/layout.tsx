import type { Metadata } from "next"
import { Funnel_Display, IBM_Plex_Sans_Arabic } from "next/font/google"
import "../globals.css"
import { Toaster } from "@medusajs/ui"
import { Providers } from "../providers"

const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
})

const arabicFont = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    template: `%s | ${process.env.NEXT_PUBLIC_SITE_NAME || "BidRoom"}`,
    default: process.env.NEXT_PUBLIC_SITE_NAME || "BidRoom",
  },
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    "New and used phone auctions in Egypt. Buy and sell verified smartphones from trusted sellers.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  ),
  icons: {
    icon: [{ url: "/brand/bidroom-favicon.svg", type: "image/svg+xml" }],
  },
  alternates: {
    languages: {
      "x-default": `${(
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
      ).replace(/\/$/, "")}/eg`,
    },
  },
}

export function generateStaticParams() {
  return [{ locale: "eg" }, { locale: "ar" }]
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params
  const isArabic = locale?.toLowerCase().startsWith("ar")

  return (
    <html
      lang={isArabic ? "ar" : "en"}
      dir={isArabic ? "rtl" : "ltr"}
      className=""
    >
      <body
        className={`${funnelDisplay.className} ${funnelDisplay.variable} ${arabicFont.variable} antialiased bg-primary text-secondary relative`}
      >
        <Providers>{children}</Providers>
        <Toaster position="top-right" />
      </body>
    </html>
  )
}
