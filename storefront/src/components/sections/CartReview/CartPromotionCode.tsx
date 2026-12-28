"use client"
import { HttpTypes } from "@medusajs/types"
import { Button, Input } from "@/components/atoms"
import { Heading, Label } from "@medusajs/ui"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { applyPromotions } from "@/lib/data/cart"
import { toast } from "@/lib/helpers/toast"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export default function CartPromotionCode({
  cart,
  locale,
}: {
  cart:
    | (HttpTypes.StoreCart & { promotions?: HttpTypes.StorePromotion[] })
    | null
  locale?: string
}) {
  const pathname = usePathname()
  const activeLocale = locale || pathname?.split("/")[1] || ""
  const strings = getStorefrontStrings(activeLocale).cart
  const [promotionCode, setPromotionCode] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleApplyPromotionCode = async () => {
    setIsLoading(true)
    try {
      const res = await applyPromotions([promotionCode])
      if (res) {
        toast.success({ title: strings.promotionApplied })
      } else {
        toast.error({ title: strings.promotionNotFound })
      }
      setPromotionCode("")
    } catch (err) {
      console.log(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <Heading
        level="h2"
        className="flex flex-row text-3xl-regular gap-x-2 items-baseline items-center"
      >
        {strings.promotionCodes}
      </Heading>
      <div>
        {cart?.promotions?.map((promo) => (
          <div
            key={promo.id}
            className="mb-4 flex flex-row gap-x-2 items-center"
          >
            <Label className="text-md">{promo.code}</Label>
          </div>
        ))}
      </div>
      <Input
        placeholder={strings.promotionPlaceholder}
        value={promotionCode}
        onChange={(e) => setPromotionCode(e.target.value)}
      />
      <div className="flex justify-end">
        <Button
          className="mt-4 px-6"
          onClick={handleApplyPromotionCode}
          disabled={isLoading || !promotionCode}
          loading={isLoading}
          variant="tonal"
        >
          {strings.usePromotion}
        </Button>
      </div>
    </div>
  )
}
