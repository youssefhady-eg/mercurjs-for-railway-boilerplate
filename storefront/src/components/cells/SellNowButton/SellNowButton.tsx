import { Button } from "@/components/atoms"
import { ArrowRightIcon } from "@/icons"
import { getStorefrontStrings } from "@/lib/storefront-i18n"
import Link from "next/link"

export const SellNowButton = ({ locale }: { locale?: string }) => {
  const strings = getStorefrontStrings(locale)

  return (
    <Link
      href={process.env.NEXT_PUBLIC_VENDOR_URL || "https://vendor.bidroom-eg.com"}
    >
      <Button className="group uppercase !font-bold pl-12 rtl:pr-12 rtl:pl-4 gap-1 flex items-center">
        {strings.header.sellNow}
        <ArrowRightIcon
          color="white"
          className="w-5 h-5 group-hover:opacity-100 opacity-0 transition-all duration-300 rtl:rotate-180"
        />
      </Button>
    </Link>
  )
}
