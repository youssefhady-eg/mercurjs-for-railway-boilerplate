"use client"

import { Session } from "@talkjs/react"
import { useEffect, useState } from "react"
import { HttpTypes } from "@medusajs/types"

import { Badge } from "@/components/atoms"
import { HeartIcon } from "@/icons"
import { getAuctionStrings } from "@/lib/auction-strings"
import { retrieveCustomer } from "@/lib/data/customer"
import { getUserWishlists } from "@/lib/data/wishlist"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { MessageButton } from "@/components/molecules/MessageButton/MessageButton"
import { UserDropdown } from "@/components/cells/UserDropdown/UserDropdown"

const APP_ID = process.env.NEXT_PUBLIC_TALKJS_APP_ID

export const HeaderUserControls = ({ locale }: { locale?: string }) => {
  const strings = getAuctionStrings(locale)
  const [user, setUser] = useState<HttpTypes.StoreCustomer | null>(null)
  const [wishlistCount, setWishlistCount] = useState(0)

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const customer = await retrieveCustomer()
        if (!active) return
        setUser(customer)
        if (!customer) return

        const response = await getUserWishlists()
        if (!active) return
        setWishlistCount(response.wishlists?.[0]?.products?.length || 0)
      } catch {
        // Keep the guest state when customer or wishlist lookup fails.
      }
    }

    load()

    return () => {
      active = false
    }
  }, [])

  const controls = (
    <>
      {user && (
        <LocalizedClientLink
          href="/user/bids"
          className="hidden md:inline-block label-md uppercase whitespace-nowrap"
        >
          {strings.nav.myBids}
        </LocalizedClientLink>
      )}
      {user && <MessageButton />}
      <UserDropdown user={user} />
      {user && (
        <LocalizedClientLink href="/user/wishlist" className="relative">
          <HeartIcon size={20} />
          {Boolean(wishlistCount) && (
            <Badge className="absolute -top-2 -end-2 w-4 h-4 p-0">
              {wishlistCount}
            </Badge>
          )}
        </LocalizedClientLink>
      )}
    </>
  )

  if (APP_ID && user) {
    return (
      <Session appId={APP_ID} userId={user.id}>
        {controls}
      </Session>
    )
  }

  return controls
}
