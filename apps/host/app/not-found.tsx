import Link from "next/link"
import { AppShell } from "@buffet/shared-ui"
import { ArrowLeft, BookOpen, FileQuestion } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <AppShell>
      <section className="container py-20 md:py-28">
        <div className="mx-auto max-w-xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm font-medium text-muted-foreground">
            <FileQuestion className="h-4 w-4 text-primary" />
            404 · Page not found
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            This plate isn&apos;t on the menu
          </h1>
          <p className="mb-8 text-lg text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/docs">
                <BookOpen className="h-4 w-4" />
                Read the Docs
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </AppShell>
  )
}
