"use client"

import { useEffect, useState } from "react"
import { HttpTypes } from "@medusajs/types"

import { Chat } from "@/components/organisms/Chat/Chat"
import { retrieveCustomer } from "@/lib/data/customer"
import { getUserWishlists } from "@/lib/data/wishlist"
import { SellerProps } from "@/types/seller"
import { Wishlist } from "@/types/wishlist"
import { WishlistButton } from "../WishlistButton/WishlistButton"

export const ProductWishlistAction = ({
  productId,
}: {
  productId: string
}) => {
  const [user, setUser] = useState<HttpTypes.StoreCustomer | null>(null)
  const [wishlist, setWishlist] = useState<Wishlist[]>([])

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const customer = await retrieveCustomer()
        if (!active || !customer) return
        setUser(customer)

        const response = await getUserWishlists()
        if (!active) return
        setWishlist(response.wishlists || [])
      } catch {
        // Keep the action hidden when the customer lookup fails.
      }
    }

    load()

    return () => {
      active = false
    }
  }, [])

  if (!user) return null

  return (
    <WishlistButton productId={productId} wishlist={wishlist} user={user} />
  )
}

export const ProductChatAction = ({
  product,
  seller,
}: {
  product: HttpTypes.StoreProduct
  seller: SellerProps
}) => {
  const [user, setUser] = useState<HttpTypes.StoreCustomer | null>(null)

  useEffect(() => {
    let active = true

    retrieveCustomer()
      .then((customer) => {
        if (active) setUser(customer)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  if (!user) return null

  return (
    <Chat
      user={user}
      seller={seller}
      buttonClassNames="w-full uppercase"
      product={product}
    />
  )
}
