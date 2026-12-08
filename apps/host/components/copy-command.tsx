"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

/** A one-line terminal command with a copy button. */
export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex items-center gap-3 rounded-lg border bg-background/80 py-2 pl-4 pr-2 font-mono text-sm shadow-sm backdrop-blur">
      <span aria-hidden className="select-none text-muted-foreground">$</span>
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-left">{command}</code>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard
            .writeText(command)
            .then(() => {
              setCopied(true)
              setTimeout(() => setCopied(false), 2000)
            })
            .catch(() => {}) // clipboard blocked: leave the command visible to copy by hand
        }}
        aria-label={copied ? "Copied" : "Copy command"}
        className="shrink-0 rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  )
}
