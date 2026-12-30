"use client"

import { useEffect } from "react"
import { retrieveCart } from "@/lib/data/cart"
import { useCartContext } from "./context"

export function CartLoader() {
  const { setCart } = useCartContext()

  useEffect(() => {
    let active = true
    retrieveCart()
      .then((cart) => {
        if (active) setCart(cart)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [setCart])

  return null
}
