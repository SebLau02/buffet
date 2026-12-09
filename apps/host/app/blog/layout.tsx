import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Blog - Buffet",
  description: "Articles, tutorials, and deep dives on microfront-end architecture with Buffet.",
}

export default function BlogLayout({ children }: { children: ReactNode }) {
  return children
}
