import { describe, expect, it } from "vitest"
import {
  isEmail,
  isStrongPassword,
  isUrl,
  validateMaxLength,
  validateMinLength,
  validateRequired,
} from "../src/validation"

describe("validation", () => {
  it("accepts an email address and rejects missing domains or whitespace", () => {
    expect(isEmail("hello+demo@example.com")).toBe(true)
    expect(isEmail("hello@example")).toBe(false)
    expect(isEmail("hello world@example.com")).toBe(false)
  })

  it("accepts an absolute URL and rejects a relative path", () => {
    expect(isUrl("https://example.com/menu")).toBe(true)
    expect(isUrl("/menu")).toBe(false)
  })

  it("requires eight characters including upper case, lower case and a digit", () => {
    expect(isStrongPassword("Buffet12")).toBe(true)
    expect(isStrongPassword("Buffet1")).toBe(false)
    expect(isStrongPassword("buffet12")).toBe(false)
    expect(isStrongPassword("BUFFET12")).toBe(false)
    expect(isStrongPassword("Buffetxx")).toBe(false)
  })

  it("rejects whitespace, empty arrays and missing values without rejecting zero", () => {
    expect(validateRequired(" \t ")).toBe(false)
    expect(validateRequired([])).toBe(false)
    expect(validateRequired(null)).toBe(false)
    expect(validateRequired(undefined)).toBe(false)
    expect(validateRequired(" Buffet ")).toBe(true)
    expect(validateRequired([0])).toBe(true)
    expect(validateRequired(0)).toBe(true)
  })

  it("includes the exact minimum and maximum length boundaries", () => {
    expect(validateMinLength("abc", 3)).toBe(true)
    expect(validateMinLength("ab", 3)).toBe(false)
    expect(validateMaxLength("abc", 3)).toBe(true)
    expect(validateMaxLength("abcd", 3)).toBe(false)
  })
})
