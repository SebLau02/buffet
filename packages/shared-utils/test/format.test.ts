import { describe, expect, it } from "vitest"
import { formatCurrency, formatDate, formatNumber, slugify, truncate } from "../src/format"

describe("formatting", () => {
  it("formats currency with grouping and cents", () => {
    expect(formatCurrency(1234.5)).toBe("$1,234.50")
    expect(formatCurrency(12.5, "EUR")).toBe("€12.50")
  })

  it("formats a date in short and long forms", () => {
    const date = new Date(2026, 11, 9, 12)

    expect(formatDate(date)).toBe("Dec 9, 2026")
    expect(formatDate(date, "long")).toBe("December 9, 2026")
  })

  it("rounds or pads numbers to the requested precision", () => {
    expect(formatNumber(1234.567, 2)).toBe("1,234.57")
    expect(formatNumber(1234, 2)).toBe("1,234.00")
  })

  it("truncates only strings longer than the limit", () => {
    expect(truncate("Buffet", 6)).toBe("Buffet")
    expect(truncate("Buffet", 3)).toBe("Buf...")
  })

  it("normalizes case, punctuation and repeated separators in slugs", () => {
    expect(slugify("  Buffet__Demo - v2!  ")).toBe("buffet-demo-v2")
  })
})
