"use client"

import Link from "next/link"
import { copyText } from "@/utils/copy"
import { ArrowUpRight, Download, Type } from "lucide-react"

import { useClickSound } from "@/hooks/soundcn/use-click-sound"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { toast } from "@/components/ui/toast"
import { AbMark, getAbMarkSVG } from "@/components/brand/ab-mark"
import { getAbWordmarkSVG } from "@/components/brand/ab-wordmark"

export function BrandContextMenu({ children }: { children: React.ReactNode }) {
  const [playClick] = useClickSound()

  return (
    <ContextMenu>
      <ContextMenuTrigger>{children}</ContextMenuTrigger>

      <ContextMenuContent className="w-fit">
        <ContextMenuItem render={<Link href="/" target="_blank" />}>
          <ArrowUpRight />
          Open Home in New Tab
        </ContextMenuItem>

        <ContextMenuSeparator />

        <ContextMenuItem
          onClick={() => {
            copyText(getAbMarkSVG())
            toast.add({ type: "success", title: "AB Mark SVG copied" })
            playClick()
          }}
        >
          <AbMark className="w-4" />
          Copy AB Mark as SVG
        </ContextMenuItem>

        <ContextMenuItem
          onClick={() => {
            copyText(getAbWordmarkSVG())
            toast.add({ type: "success", title: "AB Wordmark SVG copied" })
            playClick()
          }}
        >
          <Type />
          Copy Wordmark as SVG
        </ContextMenuItem>

        <ContextMenuSeparator />

        <ContextMenuItem
          render={<a href="/vcard" download="aaryan-banskota.vcf" />}
        >
          <Download />
          Download vCard
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export default BrandContextMenu
