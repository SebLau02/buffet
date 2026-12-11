"use client"

import { AppShell } from "@buffet/shared-ui"
import { Suspense, useEffect, useRef, useState } from "react"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ShoppingCart, Search, Star, Trash2, X } from "lucide-react"
import { useSharedState } from "@buffet/core"
import type { SharedStateMap } from "@buffet/shared-types"
import { formatCurrency } from "@buffet/shared-utils"
import Image from "next/image"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { CART_STORAGE_KEY, parseStoredCart, serializeCart } from "./cart-storage"

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 129.99,
    category: "Electronics",
    rating: 4.5,
    image: "/wireless-headphones.png",
    stock: 24,
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 299.99,
    category: "Electronics",
    rating: 4.8,
    image: "/smartwatch-lifestyle.png",
    stock: 15,
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 49.99,
    category: "Accessories",
    rating: 4.3,
    image: "/laptop-backpack.png",
    stock: 42,
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 159.99,
    category: "Electronics",
    rating: 4.7,
    image: "/mechanical-keyboard.png",
    stock: 18,
  },
  {
    id: 5,
    name: "Desk Lamp",
    price: 39.99,
    category: "Home",
    rating: 4.4,
    image: "/modern-desk-lamp.png",
    stock: 31,
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 59.99,
    category: "Electronics",
    rating: 4.6,
    image: "/wireless-mouse.png",
    stock: 27,
  },
]

interface ShopContentProps {
  q?: string
  category?: string
  setParam?: (key: string, value: string) => void
}

function ShopContent({ q, category, setParam }: ShopContentProps) {
  const [searchQuery, setSearchQuery] = useState(q ?? "")
  const [cart, setCart] = useSharedState<SharedStateMap["cart"]>("cart")
  const selectedCategory = category ?? null
  const [cartLoaded, setCartLoaded] = useState(false)

  // set searchQuery when q param changes (e.g., when navigating back/forward in the browser)
  useEffect(() => {
    setSearchQuery(q ?? "")
  }, [q])

  // Load the saved cart once, in an effect, so the server render and the
  // first client render match (localStorage only exists in the browser).
  useEffect(() => {
    try {
      const storedCart = parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY), products)
      if (storedCart) setCart(storedCart)
    } catch {
      // Storage can be unavailable (for example in some private windows); start with an empty cart.
    }
    setCartLoaded(true)
  }, [setCart])

  // Save the cart whenever it changes, but only after the saved cart has
  // been loaded, so the initial empty cart does not wipe the stored one.
  useEffect(() => {
    if (!cartLoaded) return
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, serializeCart(cart ?? []))
    } catch {
      // Storage can be full or unavailable; the in-memory cart still works.
    }
  }, [cart, cartLoaded])

  const [isCartOpen, setIsCartOpen] = useState(false)
  const cartContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isCartOpen) return
    const handlePointerDown = (event: MouseEvent) => {
      if (cartContainerRef.current && !cartContainerRef.current.contains(event.target as Node)) {
        setIsCartOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCartOpen(false)
      }
    }
    document.addEventListener("mousedown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isCartOpen])

  const categories = Array.from(new Set(products.map((p) => p.category)))

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (product: (typeof products)[0]) => {
    const currentCart = cart || []
    const existingItem = currentCart.find((item) => item.id === product.id)

    if (existingItem) {
      // Never more than are in stock, so a saved cart never needs trimming on reload.
      if (existingItem.quantity >= product.stock) return
      setCart(currentCart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)))
    } else {
      setCart([...currentCart, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productId: number) => {
    const currentCart = cart || []
    setCart(currentCart.filter((item) => item.id !== productId))
  }

  const cartItems = cart || []
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <AppShell>
      <div className="container py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Shop</h1>
              <p className="text-muted-foreground">Browse our collection of premium products</p>
            </div>
            <div className="relative" ref={cartContainerRef}>
              <Button
                variant="outline"
                className="gap-2 bg-transparent"
                onClick={() => setIsCartOpen((open) => !open)}
                aria-expanded={isCartOpen}
                aria-haspopup="dialog"
              >
                <ShoppingCart className="w-4 h-4" />
                Cart ({cartItemCount})
              </Button>

              {isCartOpen && (
                <div
                  role="dialog"
                  aria-label="Shopping cart"
                  className="absolute right-0 top-full z-50 mt-2 w-80 sm:w-96 rounded-lg border bg-popover text-popover-foreground shadow-lg"
                >
                  <div className="flex items-center justify-between border-b px-4 py-3">
                    <h2 className="font-semibold">Cart ({cartItemCount})</h2>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => setIsCartOpen(false)}
                      aria-label="Close cart"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  {cartItems.length === 0 ? (
                    <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                      Your cart is empty
                    </div>
                  ) : (
                    <>
                      <ul className="divide-y max-h-72 overflow-y-auto px-4">
                        {cartItems.map((item) => (
                          <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium">{item.name}</p>
                              <p className="text-xs text-muted-foreground">
                                Qty: {item.quantity} · {formatCurrency(item.price)} each
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium tabular-nums">
                                {formatCurrency(item.price * item.quantity)}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => removeFromCart(item.id)}
                                aria-label={`Remove ${item.name} from cart`}
                              >
                                <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
                              </Button>
                            </div>
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between border-t px-4 py-3 font-semibold">
                        <span>Total</span>
                        <span className="tabular-nums">{formatCurrency(cartTotal)}</span>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setParam?.("q", e.target.value)
                }}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setParam?.("category", "")
                }}
              >
                All
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setParam?.("category", category)
                  }}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-muted relative overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-3 right-3">{product.category}</Badge>
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{product.rating}</span>
                  </div>
                  <span className="text-muted-foreground">•</span>
                  <span>{product.stock} in stock</span>
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex items-center justify-between">
                <span className="text-2xl font-bold">{formatCurrency(product.price)}</span>
                <Button onClick={() => addToCart(product)} className="gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">No products found matching your criteria</p>
          </div>
        )}
      </div>
    </AppShell>
  )
}

// The only part that reads the URL, so only this part sits under Suspense.
function ShopWithParams() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const q = searchParams.get("q") ?? undefined
  const category = searchParams.get("category") ?? undefined

  const setParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === "") params.delete(key)
    else params.set(key, value)
    const query = params.toString()
    router.replace(`${pathname}${query ? `?${query}` : ""}`, { scroll: false })
  }

  return <ShopContent q={q} category={category} setParam={setParam} />
}

export default function ShopPage() {
  return (
    // The fallback is the shop without filters, so the products are in the first HTML.
    <Suspense fallback={<ShopContent />}>
      <ShopWithParams />
    </Suspense>
  )
}
