"use client"

import { AppShell } from "@buffet/shared-ui"
import { HealthCheck, loadRemoteApp, useAuth } from "@buffet/core"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import config from "@/buffet.config"

// The dashboard isn't part of this app's build. It's its own app (apps/dashboard),
// deployed on its own and fetched from config.remotes.dashboard.url when this page opens.
const Dashboard = loadRemoteApp(config.remotes.dashboard)

export default function DashboardPage() {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const [remotes, setRemotes] = useState<string[]>([])

  useEffect(() => {
    setRemotes([window.location.origin])
  }, [])

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </AppShell>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <AppShell>
      <div className="container py-8 space-y-8">
        <Dashboard />
        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight">Service Health</h2>
          <HealthCheck remotes={remotes} />
        </section>
      </div>
    </AppShell>
  )
}
