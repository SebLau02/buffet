import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Dashboard - Buffet",
  description: "Real-time analytics, metrics, and runtime remote status in the Buffet dashboard.",
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return children
}
