"use client"

import { useEffect } from "react"

export function scrollToSectionId(id: string) {
  const target = document.getElementById(id)
  if (!target) return false

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  history.pushState(null, "", `#${id}`)
  target.scrollIntoView({
    behavior: prefersReduced ? "auto" : "smooth",
    block: "start",
  })

  return true
}

export function SmoothHashScroll() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const target = event.target
      if (!(target instanceof Element)) return

      const anchor = target.closest("a[href]")
      if (!(anchor instanceof HTMLAnchorElement)) return
      if (anchor.target && anchor.target !== "_self") return
      if (anchor.hasAttribute("download")) return

      let url: URL
      try {
        url = new URL(anchor.href, window.location.href)
      } catch {
        return
      }

      if (url.origin !== window.location.origin || !url.hash) {
        return
      }

      const normalizePath = (pathname: string) =>
        pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname

      if (
        normalizePath(url.pathname) !== normalizePath(window.location.pathname)
      ) {
        return
      }

      const id = decodeURIComponent(url.hash.slice(1))
      if (!id) return

      if (scrollToSectionId(id)) {
        event.preventDefault()
      }
    }

    document.addEventListener("click", handleClick, { capture: true })
    return () => {
      document.removeEventListener("click", handleClick, { capture: true })
    }
  }, [])

  return null
}
