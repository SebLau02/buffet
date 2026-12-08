"use client"

import { useEffect, useRef, useState } from "react"
import { User, LogOut, Settings, Moon, Sun, Monitor } from "lucide-react"
import { useAuth } from "@buffet/core"
import { useTheme } from "./theme-provider"
import { cn } from "../lib/cn"

const THEMES = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
] as const

/**
 * Avatar button with a small account menu. Self-contained (no UI library), so every
 * micro-app gets the same menu without sharing component code from the host.
 */
export function UserMenu() {
  const { user, isAuthenticated, logout } = useAuth()
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const getMenuItems = () =>
      Array.from(
        dropdownRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"], [role="menuitemradio"]') ?? [],
      ).filter((el) => !el.hasAttribute("disabled"))

    getMenuItems()[0]?.focus()

    const onClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
        return
      }

      if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End") {
        return
      }

      const items = getMenuItems()
      if (items.length === 0) return

      event.preventDefault()
      const currentIndex = items.indexOf(document.activeElement as HTMLElement)

      if (event.key === "Home") {
        items[0].focus()
      } else if (event.key === "End") {
        items[items.length - 1].focus()
      } else if (event.key === "ArrowDown") {
        const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % items.length
        items[nextIndex].focus()
      } else if (event.key === "ArrowUp") {
        const prevIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1
        items[prevIndex].focus()
      }
    }

    document.addEventListener("mousedown", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  if (!isAuthenticated || !user) {
    return (
      <a
        href="/login"
        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
      >
        Sign In
      </a>
    )
  }

  const item = "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-muted transition-colors"

  return (
    <div ref={menuRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        onClick={() => setOpen((value) => !value)}
        className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-muted text-sm font-medium ring-2 ring-transparent hover:ring-primary/20 transition-all"
      >
        {user.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
        ) : (
          user.name.charAt(0).toUpperCase()
        )}
      </button>

      {open && (
        <div
          ref={dropdownRef}
          role="menu"
          className="absolute right-0 z-50 mt-2 w-56 rounded-lg border bg-background p-1 shadow-lg"
        >
          <div className="px-2 py-1.5">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>
          <div className="my-1 h-px bg-border" />
          <button type="button" role="menuitem" className={item}>
            <User className="h-4 w-4" />
            Profile
          </button>
          <button type="button" role="menuitem" className={item}>
            <Settings className="h-4 w-4" />
            Settings
          </button>
          <div className="my-1 h-px bg-border" />
          <p className="px-2 pt-1 text-xs text-muted-foreground">Theme</p>
          <div className="flex gap-1 p-1">
            {THEMES.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                role="menuitemradio"
                aria-checked={theme === value}
                onClick={() => setTheme(value)}
                className={cn(
                  "flex flex-1 flex-col items-center gap-1 rounded-md py-1.5 text-xs transition-colors",
                  theme === value ? "bg-muted font-medium" : "text-muted-foreground hover:bg-muted",
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
          <div className="my-1 h-px bg-border" />
          <button type="button" role="menuitem" onClick={() => logout()} className={cn(item, "text-destructive")}>
            <LogOut className="h-4 w-4" />
            Log Out
          </button>
        </div>
      )}
    </div>
  )
}
