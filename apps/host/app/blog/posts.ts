export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string[]
  author: {
    name: string
    avatar: string
  }
  publishedAt: Date
  readTime: number
  tags: string[]
  coverImage: string
}

export const posts: BlogPost[] = [
  {
    id: 1,
    title: "Getting Started with Microfront-ends",
    slug: "getting-started-microfront-ends",
    excerpt:
      "Learn the fundamentals of microfront-end architecture and how to build scalable applications with independent teams.",
    content: [
      "Microfront-end architecture extends the concepts of microservices to the frontend world. Instead of building a single monolithic web application, teams own vertical slices of the product end-to-end — from database and APIs all the way to the user interface.",
      "With Buffet, a host application composes multiple independent micro-apps into one cohesive shell. Shared navigation, authentication, and design tokens live in workspace packages (@buffet/core, @buffet/shared-ui, @buffet/shared-utils) so every team ships a consistent experience without coupling their release cycles.",
      "Start small by identifying clear domain boundaries — such as a storefront, a dashboard, or a documentation portal — and isolate each behind a shared shell and a well-defined event and state contract.",
    ],
    author: { name: "Sarah Johnson", avatar: "/avatar-woman.png" },
    publishedAt: new Date("2025-01-15"),
    readTime: 8,
    tags: ["Architecture", "Tutorial"],
    coverImage: "/microfront-end-architecture.jpg",
  },
  {
    id: 2,
    title: "Best Practices for Module Federation",
    slug: "module-federation-best-practices",
    excerpt:
      "Discover proven patterns and anti-patterns when implementing Module Federation in your Next.js applications.",
    content: [],
    author: { name: "Michael Chen", avatar: "/stylized-man-avatar.png" },
    publishedAt: new Date("2025-01-12"),
    readTime: 12,
    tags: ["Best Practices", "Module Federation"],
    coverImage: "/module-federation.jpg",
  },
  {
    id: 3,
    title: "Shared State Management Strategies",
    slug: "shared-state-management",
    excerpt: "Explore different approaches to managing shared state across micro-apps and when to use each pattern.",
    content: [],
    author: { name: "Emily Rodriguez", avatar: "/avatar-woman-2.png" },
    publishedAt: new Date("2025-01-10"),
    readTime: 10,
    tags: ["State Management", "Architecture"],
    coverImage: "/state-management-concept.png",
  },
  {
    id: 4,
    title: "Performance Optimization Tips",
    slug: "performance-optimization",
    excerpt: "Learn how to optimize your microfront-end applications for better load times and user experience.",
    content: [],
    author: { name: "David Kim", avatar: "/avatar-man-2.png" },
    publishedAt: new Date("2025-01-08"),
    readTime: 15,
    tags: ["Performance", "Optimization"],
    coverImage: "/performance-optimization.png",
  },
  {
    id: 5,
    title: "Testing Microfront-end Applications",
    slug: "testing-microfront-ends",
    excerpt: "A comprehensive guide to testing strategies for microfront-end architectures, from unit to E2E tests.",
    content: [],
    author: { name: "Lisa Anderson", avatar: "/avatar-woman-3.png" },
    publishedAt: new Date("2025-01-05"),
    readTime: 14,
    tags: ["Testing", "Quality Assurance"],
    coverImage: "/software-testing-concept.png",
  },
  {
    id: 6,
    title: "Deployment Strategies for Micro-apps",
    slug: "deployment-strategies",
    excerpt: "Master the art of deploying microfront-ends independently while maintaining a cohesive user experience.",
    content: [],
    author: { name: "James Wilson", avatar: "/avatar-man-3.jpg" },
    publishedAt: new Date("2025-01-03"),
    readTime: 11,
    tags: ["Deployment", "DevOps"],
    coverImage: "/deployment-pipeline.jpg",
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug)
}
