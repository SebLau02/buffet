import { AppShell, BUFFET_LINKS } from "@buffet/shared-ui"
import { ArrowRight, BookOpen, Boxes, FileText, Gauge, KeyRound, Layers, LayoutTemplate, ShieldCheck, ShoppingBag, Workflow, Zap } from "lucide-react"
import { Github } from "@/components/github-icon"
import { CopyCommand } from "@/components/copy-command"

const FEATURES = [
  {
    icon: KeyRound,
    title: "Shared sign-in",
    description: "One AuthProvider and useAuth() for every app. The demo uses mock auth; swap in your own provider.",
    status: "Works today",
  },
  {
    icon: Workflow,
    title: "Shared state",
    description: "useSharedState() keeps values in sync across apps and broadcasts each change as a buffet:state-change event.",
    status: "Works today",
  },
  {
    icon: LayoutTemplate,
    title: "One consistent shell",
    description: "Header, navigation, account menu and theme come from @buffet/shared-ui, so every app looks like one product.",
    status: "Works today",
  },
  {
    icon: ShieldCheck,
    title: "Failure isolation",
    description: "RemoteAppBoundary catches an app that crashes and offers a retry, instead of taking the whole page down.",
    status: "Works today",
  },
  {
    icon: Zap,
    title: "Runtime loading",
    description: "loadRemoteApp() loads an app from its own URL at runtime. Wiring the example apps to deploy separately is next.",
    status: "In progress",
  },
  {
    icon: Layers,
    title: "Monorepo tooling",
    description: "npm workspaces and Turborepo. The shared packages build automatically before dev and build.",
    status: "Works today",
  },
] as const
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  return (
    <AppShell>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-20 md:py-28">
        <div className="container relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur">
              <Boxes className="w-4 h-4 text-primary" />
              Open source · MIT · Early preview
            </div>
            <h1 className="mb-6 text-5xl md:text-7xl font-bold tracking-tight text-balance">
              Build Scalable Apps with{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Microfront-ends
              </span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
              Buffet is a microfront-end framework for Next.js. Serve independent apps as one product, with shared
              sign-in, shared state and one consistent shell.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/docs">
                  Get started
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={BUFFET_LINKS.repo} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  View on GitHub
                </a>
              </Button>
            </div>
            <div className="mx-auto mt-10 max-w-xl">
              <CopyCommand command="git clone https://github.com/kadharmfn/buffet.git && cd buffet && npm install && npm run dev" />
            </div>
          </div>
        </div>
        {/* Decorative glow, drawn from the theme's primary colour */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_40%_at_50%_45%,color-mix(in_oklch,var(--primary)_12%,transparent),transparent)]" />
      </section>

      {/* Features Section */}
      <section id="features" className="scroll-mt-20 py-20 md:py-28">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">What&apos;s in the box</h2>
            <p className="text-lg text-muted-foreground text-balance">
              What works today, and what&apos;s being built next.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, description, status }) => (
              <Card key={title} className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={
                        status === "Works today"
                          ? "rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                          : "rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-400"
                      }
                    >
                      {status}
                    </span>
                  </div>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription className="leading-relaxed">{description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="scroll-mt-20 py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Simple Architecture</h2>
            <p className="text-lg text-muted-foreground text-balance">
              Host-Remote pattern with shared state and unified routing
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <Card className="p-8">
              <div className="space-y-6">
                <div className="bg-primary/5 border-2 border-primary/20 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-2">Host Application</h3>
                  <p className="text-sm text-muted-foreground">
                    Main container with navigation, auth, and global state
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-card border rounded-lg p-4">
                    <h4 className="font-semibold mb-1">Dashboard</h4>
                    <p className="text-xs text-muted-foreground">Analytics & metrics</p>
                  </div>
                  <div className="bg-card border rounded-lg p-4">
                    <h4 className="font-semibold mb-1">Shop</h4>
                    <p className="text-xs text-muted-foreground">E-commerce features</p>
                  </div>
                  <div className="bg-card border rounded-lg p-4">
                    <h4 className="font-semibold mb-1">Blog</h4>
                    <p className="text-xs text-muted-foreground">Content management</p>
                  </div>
                </div>

                <div className="bg-muted rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-2">Shared Packages</h3>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <span className="bg-background px-3 py-1 rounded-full">Core</span>
                    <span className="bg-background px-3 py-1 rounded-full">UI Components</span>
                    <span className="bg-background px-3 py-1 rounded-full">Utilities</span>
                    <span className="bg-background px-3 py-1 rounded-full">Types</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Demo Apps Section */}
      <section id="demos" className="scroll-mt-20 py-20 md:py-28">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Explore Demo Apps</h2>
            <p className="text-lg text-muted-foreground text-balance">
              Three demo sections running on the shared packages: sign in once and move between them
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gradient-to-br from-blue-500/10 to-cyan-500/10 flex items-center justify-center">
                <Gauge className="w-16 h-16 text-blue-500" />
              </div>
              <CardHeader>
                <CardTitle>Dashboard</CardTitle>
                <CardDescription>Analytics dashboard with charts, metrics, and real-time data</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/dashboard">
                  <Button className="w-full gap-2 group-hover:gap-3 transition-all">
                    View Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gradient-to-br from-green-500/10 to-emerald-500/10 flex items-center justify-center">
                <ShoppingBag className="w-16 h-16 text-green-500" />
              </div>
              <CardHeader>
                <CardTitle>Shop</CardTitle>
                <CardDescription>E-commerce app with products, cart, and checkout flow</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/shop">
                  <Button className="w-full gap-2 group-hover:gap-3 transition-all">
                    Browse Shop
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gradient-to-br from-purple-500/10 to-pink-500/10 flex items-center justify-center">
                <FileText className="w-16 h-16 text-purple-500" />
              </div>
              <CardHeader>
                <CardTitle>Blog</CardTitle>
                <CardDescription>Content platform with articles, authors, and categories</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/blog">
                  <Button className="w-full gap-2 group-hover:gap-3 transition-all">
                    Read Blog
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Ready to get started?</h2>
            <p className="text-lg mb-8 text-primary-foreground/80 text-balance">
              Run the demo locally in a few minutes, then pick an issue and help build what&apos;s next.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/docs">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Read the docs
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent text-primary-foreground border-primary-foreground/25 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                asChild
              >
                <a href={BUFFET_LINKS.goodFirstIssues} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  Good first issues
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  )
}

