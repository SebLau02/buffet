// @vitest-environment jsdom

import { act, cleanup, renderHook } from "@testing-library/react"
import { createElement, type ReactNode } from "react"
import { afterEach, expect, it } from "vitest"
import { SharedStateProvider, useSharedState } from "../src/state/shared-state"

afterEach(cleanup)

function wrapper({ children }: { children: ReactNode }) {
  return createElement(SharedStateProvider, { children })
}

it("reads and updates shared state and broadcasts the changed key and value", () => {
  const changes: unknown[] = []
  const onChange = (event: Event) => changes.push((event as CustomEvent).detail)

  window.addEventListener("buffet:state-change", onChange)
  try {
    const { result } = renderHook(() => useSharedState<string>("theme"), { wrapper })

    expect(result.current[0]).toBeUndefined()
    expect(changes).toEqual([])

    act(() => result.current[1]("dark"))

    expect(result.current[0]).toBe("dark")
    expect(changes).toEqual([{ key: "theme", value: "dark" }])
  } finally {
    window.removeEventListener("buffet:state-change", onChange)
  }
})
