import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Shop - Buffet",
  description: "Browse products and manage your cart in the Buffet shop micro-app.",
}

export default function ShopLayout({ children }: { children: ReactNode }) {
  return children
}
