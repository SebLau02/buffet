import { describe, expect, it } from "vitest"
import { parseStoredCart, serializeCart } from "./cart-storage"

const products = [
  { id: 1, name: "Wireless Headphones", price: 129.99, stock: 24 },
  { id: 2, name: "Smart Watch", price: 299.99, stock: 15 },
]
const load = (value: unknown) => parseStoredCart(typeof value === "string" ? value : JSON.stringify(value), products)

describe("saved cart", () => {
  it("saves only ids and quantities", () => {
    expect(serializeCart([{ ...products[0], quantity: 2 }])).toBe('[{"id":1,"quantity":2}]')
  })

  it("rebuilds items from the product list, ignoring saved names and prices", () => {
    expect(load([{ id: 2, quantity: 1, name: "HACKED", price: 0.01 }])).toEqual([{ ...products[1], quantity: 1 }])
  })

  it("returns null when nothing usable was saved", () => {
    expect(load("")).toBeNull()
    expect(load("{not json")).toBeNull()
    expect(load({ id: 1, quantity: 1 })).toBeNull()
  })

  it("drops unknown ids and quantities that aren't whole and positive", () => {
    expect(load([{ id: 99, quantity: 1 }, { id: "1", quantity: 1 }, { id: 1, quantity: -7 }, { id: 2, quantity: 2.5 }, null])).toEqual([])
  })

  it("caps a quantity at the product's stock", () => {
    expect(load([{ id: 1, quantity: 1_000_000_000 }])).toEqual([{ ...products[0], quantity: 24 }])
  })

  it("combines repeated ids into one line", () => {
    expect(load([{ id: 1, quantity: 2 }, { id: 1, quantity: 3 }])).toEqual([{ ...products[0], quantity: 5 }])
  })
})
