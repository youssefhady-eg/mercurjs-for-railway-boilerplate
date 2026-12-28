import Image from "next/image"

import { ArrowRightIcon } from "@/icons"
import Link from "next/link"
import {
  formatStorefrontString,
  getStorefrontStrings,
  isArabicLocale,
} from "@/lib/storefront-i18n"

type HeroProps = {
  image: string
  heading: string
  paragraph: string
  buttons: { label: string; path: string }[]
  locale?: string
}

export const Hero = ({ image, heading, paragraph, buttons, locale }: HeroProps) => {
  const strings = getStorefrontStrings(locale)
  const isArabic = isArabicLocale(locale)
  return (
    <section className="w-full flex container mt-5 flex-col lg:flex-row text-primary">
      <Image
        src={decodeURIComponent(image)}
        width={700}
        height={600}
        alt={formatStorefrontString(strings.hero.imageAlt, { heading })}
        className="w-full order-2 lg:order-1"
        priority
        fetchPriority="high"
        quality={50}
        sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
      />
      <div className="w-full lg:order-2 flex flex-col">
        <div className="border rounded-sm w-full px-6 py-10 flex items-center justify-center text-center flex-1">
          <div>
            <h1
              dir={isArabic ? "rtl" : "ltr"}
              lang={isArabic ? "ar" : "en"}
              className="font-bold mb-6 uppercase display-md max-w-[652px] text-4xl md:text-5xl leading-tight"
            >
              {heading}
            </h1>
            <p
              dir={isArabic ? "rtl" : "ltr"}
              lang={isArabic ? "ar" : "en"}
              className="text-lg mb-8 text-center"
            >
              {paragraph}
            </p>
          </div>
        </div>
        {buttons.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 font-bold uppercase">
            {buttons.map(({ label, path }) => (
              <Link
                key={path}
                href={path}
                className="group inline-flex items-center justify-center gap-2 rounded-full border bg-content px-5 py-3 text-primary whitespace-nowrap hover:bg-action hover:text-tertiary transition-all duration-300"
                aria-label={label}
                title={label}
              >
                <span>{label}</span>

                <ArrowRightIcon
                  color="currentColor"
                  aria-hidden
                  className="shrink-0 rtl:-scale-x-100"
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
