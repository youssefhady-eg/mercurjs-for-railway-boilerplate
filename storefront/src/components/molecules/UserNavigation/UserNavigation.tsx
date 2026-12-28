"use client"
import {
  Badge,
  Card,
  Divider,
  LogoutButton,
  NavigationItem,
} from "@/components/atoms"
import { useUnreads } from "@talkjs/react"
import { useParams, usePathname } from "next/navigation"
import { getAuctionStrings } from "@/lib/auction-strings"

const navigationItems = [
  {
    label: "Orders",
    labelKey: "orders",
    href: "/user/orders",
  },
  {
    label: "My Bids",
    labelKey: "myBids",
    href: "/user/bids",
    myBids: true,
  },
  {
    label: "Messages",
    labelKey: "messages",
    href: "/user/messages",
  },
  {
    label: "Returns",
    labelKey: "returns",
    href: "/user/returns",
  },
  {
    label: "Addresses",
    labelKey: "addresses",
    href: "/user/addresses",
  },
  {
    label: "Reviews",
    labelKey: "reviews",
    href: "/user/reviews",
  },
  {
    label: "Wishlist",
    labelKey: "wishlist",
    href: "/user/wishlist",
  },
] as const

export const UserNavigation = () => {
  const unreads = useUnreads()
  const path = usePathname()
  const params = useParams()
  const strings = getAuctionStrings(
    typeof params?.locale === "string" ? params.locale : undefined
  )

  return (
    <Card className="h-min">
      {navigationItems.map((item) => (
        <NavigationItem
          key={item.href}
          href={item.href}
          active={path.endsWith(item.href)}
          className="relative"
        >
          {strings.nav[item.labelKey]}
          {item.label === "Messages" && Boolean(unreads?.length) && (
            <Badge className="absolute top-3 left-24 w-4 h-4 p-0">
              {unreads?.length}
            </Badge>
          )}
        </NavigationItem>
      ))}
      <Divider className="my-2" />
      <NavigationItem
        href={"/user/settings"}
        active={path.endsWith("/user/settings")}
      >
        {strings.nav.settings}
      </NavigationItem>
      <LogoutButton className="w-full text-left">
        {strings.nav.logout}
      </LogoutButton>
    </Card>
  )
}
