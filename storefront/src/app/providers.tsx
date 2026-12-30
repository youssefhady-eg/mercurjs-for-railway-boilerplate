"use client"

import { CartProvider } from "@/components/providers"
import { CartLoader } from "@/components/providers/Cart/CartLoader"
import type React from "react"

import { PropsWithChildren } from "react"

interface ProvidersProps extends PropsWithChildren {
  cart?: null
}

export function Providers({ children }: ProvidersProps) {
  return (
    <CartProvider cart={null}>
      <CartLoader />
      {children}
    </CartProvider>
  )
}
