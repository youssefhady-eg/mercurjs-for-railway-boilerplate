"use client"

import {
  Badge,
  Divider,
  LogoutButton,
  NavigationItem,
} from "@/components/atoms"
import { Dropdown } from "@/components/molecules"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { ProfileIcon } from "@/icons"
import { HttpTypes } from "@medusajs/types"
import { useUnreads } from "@talkjs/react"
import { useParams } from "next/navigation"
import { useState } from "react"
import { getAuctionStrings } from "@/lib/auction-strings"

export const UserDropdown = ({
  user,
}: {
  user: HttpTypes.StoreCustomer | null
}) => {
  const [open, setOpen] = useState(false)
  const params = useParams()
  const strings = getAuctionStrings(
    typeof params?.locale === "string" ? params.locale : undefined
  )

  const unreads = useUnreads()

  return (
    <div
      className="relative"
      onMouseOver={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
    >
      <LocalizedClientLink
        href="/user"
        className="relative"
        aria-label="Go to user profile"
      >
        <ProfileIcon size={20} />
      </LocalizedClientLink>
      <Dropdown show={open}>
        {user ? (
          <div className="p-1">
            <div className="lg:w-[200px]">
              <h3 className="uppercase heading-xs border-b p-4">
                {strings.nav.yourAccount}
              </h3>
            </div>
            <NavigationItem href="/user/orders">{strings.nav.orders}</NavigationItem>
            <NavigationItem href="/user/bids">{strings.nav.myBids}</NavigationItem>
            <NavigationItem href="/user/messages" className="relative">
              {strings.nav.messages}
              {Boolean(unreads?.length) && (
                <Badge className="absolute top-3 left-24 w-4 h-4 p-0">
                  {unreads?.length}
                </Badge>
              )}
            </NavigationItem>
            <NavigationItem href="/user/returns">{strings.nav.returns}</NavigationItem>
            <NavigationItem href="/user/addresses">{strings.nav.addresses}</NavigationItem>
            <NavigationItem href="/user/reviews">{strings.nav.reviews}</NavigationItem>
            <NavigationItem href="/user/wishlist">{strings.nav.wishlist}</NavigationItem>
            <Divider />
            <NavigationItem href="/user/settings">{strings.nav.settings}</NavigationItem>
            <LogoutButton>{strings.nav.logout}</LogoutButton>
          </div>
        ) : (
          <div className="p-1">
            <NavigationItem href="/user">{strings.nav.login}</NavigationItem>
            <NavigationItem href="/user/register">{strings.nav.register}</NavigationItem>
          </div>
        )}
      </Dropdown>
    </div>
  )
}
