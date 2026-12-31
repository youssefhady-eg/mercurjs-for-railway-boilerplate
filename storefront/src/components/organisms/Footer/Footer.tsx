import Image from "next/image"

import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import footerLinks, { type FooterLinkLabel } from "@/data/footerLinks"
import {
  getStorefrontStrings,
  type StorefrontStrings,
} from "@/lib/storefront-i18n"

const latinLockup = "Powered by Griffin."

function CopyrightText({
  text,
  isolateLockup,
}: {
  text: string
  isolateLockup?: boolean
}) {
  const lockupIndex = isolateLockup ? text.indexOf(latinLockup) : -1
  if (lockupIndex === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, lockupIndex)}
      <bdi className="inline-block whitespace-nowrap">
        {text.slice(lockupIndex)}
      </bdi>
    </>
  )
}

const localizedLabels: Record<FooterLinkLabel, keyof StorefrontStrings["footer"]> = {
  "How It Works": "howItWorks",
  Fees: "fees",
  Payment: "payment",
  Delivery: "delivery",
  "Returns & Disputes": "returnsDisputes",
  FAQs: "faqs",
  "Track Order": "trackOrder",
  "Sell on BidRoom": "sellOnBidRoom",
  About: "about",
  Contact: "contact",
  Terms: "terms",
  Privacy: "privacy",
}

export function Footer({ locale }: { locale?: string }) {
  const strings = getStorefrontStrings(locale)
  const label = (value: FooterLinkLabel) => strings.footer[localizedLabels[value]]

  return (
    <footer className="bg-primary container">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Customer Services Column */}
        <div className="p-6 border rounded-sm text-start">
          <h2 className="heading-sm text-primary mb-3 uppercase text-start">
            {strings.footer.customerServices}
          </h2>
          <nav
            className="space-y-3 text-start"
            aria-label={strings.footer.customerServicesNav}
          >
            {footerLinks.customerServices.map(({ label: itemLabel, path }) => (
              <LocalizedClientLink
                key={itemLabel}
                href={path}
                className="block label-md text-start"
              >
                {label(itemLabel)}
              </LocalizedClientLink>
            ))}
          </nav>
        </div>

        {/* About Column */}
        <div className="p-6 border rounded-sm text-start">
          <h2 className="heading-sm text-primary mb-3 uppercase text-start">
            {strings.footer.about}
          </h2>
          <nav
            className="space-y-3 text-start"
            aria-label={strings.footer.aboutNav}
          >
            {footerLinks.about.map(({ label: itemLabel, path }) => (
              <LocalizedClientLink
                key={itemLabel}
                href={path}
                className="block label-md text-start"
              >
                {label(itemLabel)}
              </LocalizedClientLink>
            ))}
          </nav>
        </div>
      </div>

      <div className="py-6 border rounded-sm">
        <p className="text-md text-secondary text-center">
          <CopyrightText
            text={strings.footer.copyright}
            isolateLockup={locale === "ar"}
          />
        </p>
        <div className="mt-3 flex justify-center">
          <Image
            src="/brand/griffin-powered-by-black.png"
            alt={strings.footer.poweredBy}
            width={148}
            height={58}
            sizes="148px"
            className="block dark:hidden w-[148px] h-auto"
          />
          <Image
            src="/brand/griffin-powered-by-white.png"
            alt={strings.footer.poweredBy}
            width={148}
            height={58}
            sizes="148px"
            className="hidden dark:block w-[148px] h-auto"
          />
        </div>
      </div>
    </footer>
  )
}
