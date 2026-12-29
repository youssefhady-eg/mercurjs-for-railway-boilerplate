"use client"

import { Button } from "@/components/atoms"
import { BinIcon } from "@/icons"
import { deleteLineItem } from "@/lib/data/cart"
import { getStorefrontStrings } from "@/lib/storefront-i18n"
import { useState } from "react"

export const DeleteCartItemButton = ({
  id,
  locale,
}: {
  id: string
  locale?: string
}) => {
  const strings = getStorefrontStrings(locale).cart
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async (id: string) => {
    setIsDeleting(true)
    await deleteLineItem(id).finally(() => {
      setIsDeleting(false)
    })
  }
  return (
    <Button
      variant="text"
      className="w-10 h-10 flex items-center justify-center p-0"
      onClick={() => handleDelete(id)}
      loading={isDeleting}
      disabled={isDeleting}
      aria-label={strings.removeItem}
      title={strings.removeItem}
    >
      <BinIcon size={20} />
    </Button>
  )
}
