import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Login - Buffet",
  description: "Sign in to access your Buffet microfront-end workspace.",
}

export default function LoginLayout({ children }: { children: ReactNode }) {
  return children
}
