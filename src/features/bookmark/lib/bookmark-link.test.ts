import { describe, expect, it } from "vitest"

import { getBookmarkExternalHref } from "./bookmark-link"

describe("getBookmarkExternalHref", () => {
  it("appends utm_source", () => {
    expect(getBookmarkExternalHref("https://example.com/page")).toBe(
      "https://example.com/page?utm_source=aaryanbanskota.pages.dev"
    )
  })

  it("preserves params already on the url", () => {
    const href = getBookmarkExternalHref("https://example.com?ref=blog")

    expect(href).toContain("ref=blog")
    expect(href).toContain("utm_source=aaryanbanskota.pages.dev")
    expect(href.indexOf("ref=blog")).toBeLessThan(
      href.indexOf("utm_source=aaryanbanskota.pages.dev")
    )
  })

  it("returns invalid urls unchanged", () => {
    expect(getBookmarkExternalHref("not a url")).toBe("not a url")
  })
})
