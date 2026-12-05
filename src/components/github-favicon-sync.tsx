"use client"

import { useEffect } from "react"

export function GitHubFaviconSync({ src }: { src: string }) {
  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.crossOrigin = "anonymous"

    img.onload = () => {
      if (cancelled) return
      const size = 64
      const canvas = document.createElement("canvas")
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      ctx.clearRect(0, 0, size, size)
      ctx.beginPath()
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
      ctx.closePath()
      ctx.clip()
      ctx.drawImage(img, 0, 0, size, size)

      try {
        const dataUrl = canvas.toDataURL("image/png")
        let link = document.querySelector<HTMLLinkElement>(
          'link[rel="icon"][data-github-favicon]'
        )
        if (!link) {
          for (const existing of document.querySelectorAll(
            'link[rel~="icon"]'
          )) {
            existing.remove()
          }
          link = document.createElement("link")
          link.rel = "icon"
          link.type = "image/png"
          link.setAttribute("data-github-favicon", "true")
          document.head.appendChild(link)
        }
        link.href = dataUrl
      } catch {
        // Ignore CORS canvas errors if blocked by an extension.
      }
    }

    img.src = src.includes("?") ? src : `${src}?s=128`

    return () => {
      cancelled = true
    }
  }, [src])

  return null
}
