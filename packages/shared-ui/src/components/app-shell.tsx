"use client"

import type { ReactNode } from "react"
import { Navigation } from "./navigation"
import { UserMenu } from "./user-menu"
import Image from "next/image"
import Link from "next/link"
import { BUFFET_LINKS } from "../links"

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Docs", href: "/docs" },
      { label: "Demo apps", href: "/#demos" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "GitHub", href: BUFFET_LINKS.repo },
      { label: "Good first issues", href: BUFFET_LINKS.goodFirstIssues },
      { label: "Contributing guide", href: BUFFET_LINKS.contributing },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "Project status", href: "/docs#status" },
      { label: "MIT License", href: BUFFET_LINKS.license },
    ],
  },
]

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/buffet-logo.svg" alt="Buffet" width={32} height={32} />
              <span className="font-bold text-xl">Buffet</span>
            </Link>
            <Navigation />
          </div>
          <UserMenu />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Image src="/buffet-logo.svg" alt="Buffet" width={24} height={24} />
                <span className="font-bold">Buffet</span>
              </div>
              <p className="text-sm text-muted-foreground">
                A delightful microfront-end architecture framework for Next.js
              </p>
            </div>
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="font-semibold mb-3">{column.title}</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("http") ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className="hover:text-foreground transition-colors">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Buffet. Open source under MIT License.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
