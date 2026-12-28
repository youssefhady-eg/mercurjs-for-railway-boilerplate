import Image from "next/image"

import tailwindConfig from "../../../../tailwind.config"
import { ArrowRightIcon } from "@/icons"
import Link from "next/link"
import {
  formatStorefrontString,
  getStorefrontStrings,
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
        <div className="border rounded-sm w-full px-6 flex items-center justify-center text-center flex-1 h-[calc(100%-144px)]">
          <div>
            <h1 className="font-bold mb-6 uppercase display-md max-w-[652px] text-4xl md:text-5xl leading-tight">
              {heading}
            </h1>
            <p className="text-lg mb-8 text-center">{paragraph}</p>
          </div>
        </div>
        {buttons.length && (
          <div className="h-[72px] lg:h-[144px] flex font-bold uppercase">
            {buttons.map(({ label, path }) => (
              <Link
                key={path}
                href={path}
                className="group flex border rounded-sm h-full w-1/2 bg-content hover:bg-action hover:text-tertiary transition-all duration-300 p-6 justify-between items-end"
                aria-label={label}
                title={label}
              >
                <span>{label}</span>

                <ArrowRightIcon
                  color={tailwindConfig.theme.extend.backgroundColor.primary}
                  aria-hidden
                  className="rtl:-scale-x-100"
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
