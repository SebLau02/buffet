import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { AppShell } from "@buffet/shared-ui"
import { formatDate } from "@buffet/shared-utils"
import { ArrowLeft, Calendar, Clock, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getPostBySlug, posts } from "../posts"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) {
    return { title: "Post Not Found - Buffet" }
  }
  return {
    title: `${post.title} - Buffet`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <AppShell>
      <article className="container max-w-3xl py-10">
        <div className="mb-8">
          <Button asChild variant="ghost" size="sm" className="-ml-3">
            <Link href="/blog">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mb-4 text-3xl font-bold tracking-tight text-balance md:text-5xl">
          {post.title}
        </h1>

        <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            {post.author.name}
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {formatDate(post.publishedAt)}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            {post.readTime} min read
          </div>
        </div>

        <div className="relative mb-8 aspect-video overflow-hidden rounded-lg border">
          <Image
            src={post.coverImage || "/placeholder.svg"}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-5 text-base leading-relaxed text-foreground/90">
          <p className="text-lg font-medium text-foreground">{post.excerpt}</p>
          {post.content.length > 0 ? (
            post.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)
          ) : (
            <p className="rounded-lg border bg-muted/40 p-4 text-sm text-muted-foreground">
              This is a sample article in the Buffet demo. Full article content will be added in a future update.
            </p>
          )}
        </div>
      </article>
    </AppShell>
  )
}
