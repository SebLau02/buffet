/*
 * Saving the shop cart in localStorage. Only ids and quantities are saved:
 * names and prices always come from the product list. Anyone can edit
 * localStorage, so loading keeps only entries that match a product, with a
 * whole, positive quantity no larger than the stock.
 */

export const CART_STORAGE_KEY = "buffet:cart"

type Product = { id: number; stock: number }

export function serializeCart(cart: { id: number; quantity: number }[]): string {
  return JSON.stringify(cart.map(({ id, quantity }) => ({ id, quantity })))
}

/** Rebuild the cart from what was saved, or return null when nothing usable was saved. */
export function parseStoredCart<P extends Product>(raw: string | null, products: P[]): (P & { quantity: number })[] | null {
  if (!raw) return null
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return null
  }
  if (!Array.isArray(parsed)) return null

  // Add up quantities per id, so a repeated id becomes one line.
  const quantities = new Map<number, number>()
  for (const entry of parsed) {
    if (typeof entry !== "object" || entry === null) continue
    const { id, quantity } = entry as Record<string, unknown>
    if (typeof id !== "number" || typeof quantity !== "number") continue
    if (!Number.isInteger(quantity) || quantity <= 0) continue
    quantities.set(id, (quantities.get(id) ?? 0) + quantity)
  }

  const cart: (P & { quantity: number })[] = []
  for (const [id, quantity] of quantities) {
    const product = products.find((p) => p.id === id)
    if (product && product.stock > 0) cart.push({ ...product, quantity: Math.min(quantity, product.stock) })
  }
  return cart
}
