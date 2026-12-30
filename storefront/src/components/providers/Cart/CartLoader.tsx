"use client"

import { useEffect, useRef } from "react"
import { retrieveCart } from "@/lib/data/cart"
import { useCartContext } from "./context"

export function CartLoader() {
  const { cart, setCart } = useCartContext()
  const cartRef = useRef(cart)
  cartRef.current = cart

  useEffect(() => {
    let active = true
    retrieveCart()
      .then((loadedCart) => {
        if (active && cartRef.current === null) setCart(loadedCart)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [setCart])

  return null
}
