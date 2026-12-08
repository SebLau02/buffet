"use client"

import { lazy, Suspense } from "react"
import type { RemoteAppConfig } from "../types"
import { RemoteAppBoundary } from "../components/remote-app-boundary"

/**
 * Dynamically load a remote application
 */
export function loadRemoteApp(config: RemoteAppConfig) {
  const RemoteComponent = lazy(async () => {
    try {
      // Loads the remote's entry module from its own URL at runtime. A package can't fall back
      // to the host's source files, so an unreachable remote surfaces as an error that
      // RemoteAppBoundary renders.
      const module = await import(
        /* webpackIgnore: true */
        `${config.url}${config.module}`
      ).catch((cause) => {
        console.error(cause)
        throw new Error(`Remote app "${config.name}" isn't reachable at ${config.url}${config.module}`)
      })

      return { default: module.default || module }
    } catch (error) {
      console.error(`Failed to load remote app: ${config.name}`, error)
      throw error
    }
  })

  return function RemoteAppWrapper(props: any) {
    return (
      <RemoteAppBoundary name={config.name}>
        <Suspense fallback={config.fallback || <RemoteAppLoading />}>
          <RemoteComponent {...props} />
        </Suspense>
      </RemoteAppBoundary>
    )
  }
}

function RemoteAppLoading() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground">Loading application...</p>
      </div>
    </div>
  )
}
