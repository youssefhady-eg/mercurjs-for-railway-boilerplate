import Image from "next/image"

import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import footerLinks from "@/data/footerLinks"
import {
  formatStorefrontString,
  getStorefrontStrings,
} from "@/lib/storefront-i18n"

const localizedLabels: Record<string, string> = {
  FAQs: "faqs",
  "Track Order": "trackOrder",
  Returns: "returns",
  Delivery: "delivery",
  Payment: "payment",
  "About us": "aboutUs",
  Blog: "blog",
  "Privacy Policy": "privacyPolicy",
  "Terms & Conditions": "terms",
}

export function Footer({ locale }: { locale?: string }) {
  const strings = getStorefrontStrings(locale)
  const label = (value: string) => {
    const key = localizedLabels[value] as keyof typeof strings.footer | undefined
    return key ? (strings.footer[key] as string) : value
  }

  return (
    <footer className="bg-primary container">
      <div className="grid grid-cols-1 lg:grid-cols-3">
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

        {/* Connect Column */}
        <div className="p-6 border rounded-sm text-start">
          <h2 className="heading-sm text-primary mb-3 uppercase text-start">
            {strings.footer.connect}
          </h2>
          <nav
            className="space-y-3 text-start"
            aria-label={strings.footer.connectNav}
          >
            {footerLinks.connect.map(({ label: itemLabel, path }) => (
              <a
                aria-label={formatStorefrontString(strings.footer.goToPage, {
                  label: itemLabel,
                })}
                title={formatStorefrontString(strings.footer.goToPage, {
                  label: itemLabel,
                })}
                key={itemLabel}
                href={path}
                className="block label-md text-start"
                target="_blank"
                rel="noopener noreferrer"
              >
                {itemLabel}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="py-6 border rounded-sm ">
        <p className="text-md text-secondary text-center" dir="ltr">
          {`© ${new Date().getFullYear()} BidRoom`}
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
