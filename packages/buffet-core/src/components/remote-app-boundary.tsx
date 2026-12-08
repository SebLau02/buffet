"use client"

import { Component, type ReactNode } from "react"
import { AlertCircle } from "lucide-react"

interface Props {
  name: string
  children: ReactNode
  /** Called by "Try again". Without it, the boundary just re-renders its children. */
  onRetry?: () => void
}

interface State {
  hasError: boolean
  error?: Error
}

/**
 * Error boundary for remote applications.
 * Keeps one micro-app's failure inside its own area: the shell, navigation
 * and other apps keep working, and the user gets a way to recover.
 */
export class RemoteAppBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error(`Error in remote app ${this.props.name}:`, error, errorInfo)

    // Send to monitoring service
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("buffet:remote-error", {
          detail: { name: this.props.name, error, errorInfo },
        }),
      )
    }
  }

  retry = () => {
    if (this.props.onRetry) this.props.onRetry()
    else this.setState({ hasError: false, error: undefined })
  }

  render() {
    if (this.state.hasError) {
      const title = this.props.name.charAt(0).toUpperCase() + this.props.name.slice(1)
      return (
        <div className="flex items-center justify-center min-h-[400px] p-8" role="alert">
          <div className="max-w-md w-full bg-destructive/10 border border-destructive/20 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">{title} is unavailable right now</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  This part of the app couldn't load. Everything else still works, so you can try again or carry on
                  elsewhere.
                </p>
                {this.state.error?.message && (
                  <p className="mb-4 rounded bg-background/60 px-2 py-1 font-mono text-xs text-muted-foreground [overflow-wrap:anywhere]">
                    {this.state.error.message}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={this.retry}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Try again
                  </button>
                  <a
                    href="/"
                    className="px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-accent transition-colors"
                  >
                    Go to home
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
