"use client"

import React, { useCallback, useEffect, useMemo, useState } from "react"
import { copyToClipboardWithEvent } from "@/utils/copy"
import { useRouter } from "@bprogress/next/app"
import {
  AwardIcon,
  BookmarkIcon,
  BoxIcon,
  BriefcaseBusinessIcon,
  CornerDownLeftIcon,
  DownloadIcon,
  FileTextIcon,
  GraduationCapIcon,
  LayersIcon,
  MonitorIcon,
  MoonStarIcon,
  RssIcon,
  SunMediumIcon,
  TextInitialIcon,
  TypeIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { useHotkeys } from "react-hotkeys-hook"

import { trackEvent } from "@/lib/events"
import { useClickSound } from "@/hooks/soundcn/use-click-sound"
import { useMutationObserver } from "@/hooks/use-mutation-observer"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { toast } from "@/components/ui/toast"
import { AbMark, getAbMarkSVG } from "@/components/brand/ab-mark"
import { getAbWordmarkSVG } from "@/components/brand/ab-wordmark"
import { scrollToSectionId } from "@/components/smooth-hash-scroll"
import { trackBookmarkClick } from "@/features/bookmark/lib/analytics"
import { getBookmarkExternalHref } from "@/features/bookmark/lib/bookmark-link"
import type { BookmarkPreview } from "@/features/bookmark/types"
import type { DocPreview } from "@/features/doc/types/document"
import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"

import { NewsIcon, SearchIcon } from "./icons"
import { Button } from "./ui/button"
import { Kbd, KbdGroup } from "./ui/kbd"

type CommandKind = "command" | "page" | "link" | "bookmark"

type CommandLinkItem = {
  title: string
  href: string
  kind: CommandKind
  icon?: React.ReactElement
  shortcut?: string
  keywords?: string[]
  openInNewTab?: boolean
}

const MENU_LINKS: CommandLinkItem[] = [
  {
    title: "Home",
    href: "/",
    kind: "page",
    icon: <AbMark />,
    shortcut: "GH",
  },
  {
    title: "Blog",
    href: "/blog",
    kind: "page",
    icon: <NewsIcon />,
    shortcut: "GL",
  },
  {
    title: "Bookmarks",
    href: "/bookmarks",
    kind: "page",
    icon: <BookmarkIcon />,
    shortcut: "GM",
  },
]

const PORTFOLIO_LINKS: CommandLinkItem[] = [
  {
    title: "Hello",
    href: "/#hello",
    kind: "page",
    icon: <TextInitialIcon />,
  },
  {
    title: "Tech Stack",
    href: "/#stack",
    kind: "page",
    icon: <LayersIcon />,
  },
  {
    title: "Projects",
    href: "/#projects",
    kind: "page",
    icon: <BoxIcon />,
  },
  {
    title: "Experience",
    href: "/#experience",
    kind: "page",
    icon: <BriefcaseBusinessIcon />,
  },
  {
    title: "Education",
    href: "/#education",
    kind: "page",
    icon: <GraduationCapIcon />,
  },
  {
    title: "Achievements",
    href: "/#recognition",
    kind: "page",
    icon: <AwardIcon />,
  },
]

const SOCIAL_LINK_ITEMS: CommandLinkItem[] = SOCIAL_LINKS.map((item) => ({
  title: item.title,
  href: item.href,
  kind: "link",
  icon: SOCIAL_ICONS[item.name],
  openInNewTab: true,
}))

export function CommandMenu({
  docs,
  bookmarks,
  enabledHotkeys = false,
}: {
  docs: DocPreview[]
  bookmarks: BookmarkPreview[]
  enabledHotkeys?: boolean
}) {
  const router = useRouter()
  const { setTheme } = useTheme()
  const [click] = useClickSound()

  const [open, setOpen] = useState(false)
  const [selectedKind, setSelectedKind] = useState<CommandKind>("command")
  const [searchValue, setSearchValue] = useState("")

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      setOpen(isOpen)
      if (isOpen) {
        click()
        trackEvent({
          name: "open_command_menu",
          properties: {
            method: "click",
          },
        })
      }
    },
    [click]
  )

  useHotkeys(
    "mod+k, slash",
    (e) => {
      e.preventDefault()
      setOpen((prev) => {
        const next = !prev
        if (next) {
          click()
          trackEvent({
            name: "open_command_menu",
            properties: {
              method: "keyboard",
            },
          })
        }
        return next
      })
    },
    { enabled: enabledHotkeys }
  )

  const handleOpenLink = useCallback(
    (href: string, openInNewTab = false) => {
      setOpen(false)
      click()
      trackEvent({
        name: "command_menu_action",
        properties: { action: "navigate", href, open_in_new_tab: openInNewTab },
      })

      if (openInNewTab) {
        window.open(href, "_blank", "noopener")
      } else if (href.startsWith("/#") && window.location.pathname === "/") {
        const id = href.slice(2)
        if (!scrollToSectionId(id)) {
          router.push(href)
        }
      } else {
        router.push(href)
      }
    },
    [click, router]
  )

  const handleCopyText = useCallback(
    (value: string, message: string) => {
      setOpen(false)
      click()
      copyToClipboardWithEvent(value, {
        name: "command_menu_action",
        properties: { action: "copy", message },
      })
      toast.add({ type: "success", title: message })
    },
    [click]
  )

  const blogLinks = useMemo(
    () =>
      docs.map((doc) => ({
        title: doc.title,
        href: `/blog/${doc.slug}`,
        kind: "page" as const,
        icon: <NewsIcon />,
      })),
    [docs]
  )

  const bookmarkLinks = useMemo(
    () =>
      bookmarks.map((item) => ({
        title: item.title,
        href: item.url,
        kind: "bookmark" as const,
        icon: <BookmarkIcon />,
        openInNewTab: true,
      })),
    [bookmarks]
  )

  return (
    <>
      <Button
        data-slot="command-menu-trigger"
        variant="secondary"
        className="h-8 gap-1.5 rounded-full bg-muted/60 px-2.5 text-muted-foreground select-none hover:bg-muted hover:text-foreground"
        onClick={() => handleOpenChange(true)}
      >
        <SearchIcon className="size-4" aria-hidden />
        <span className="font-sans text-xs/none font-medium">Search</span>
        <KbdGroup className="ml-1 hidden sm:inline-flex">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Type a command or search..."
          value={searchValue}
          onValueChange={setSearchValue}
        />

        <CommandList className="min-h-80 supports-timeline-scroll:scroll-fade-effect-y">
          <CommandEmpty>No results found.</CommandEmpty>

          <CommandLinkGroup
            heading="Menu"
            links={MENU_LINKS}
            onLinkSelect={handleOpenLink}
          />

          <CommandLinkGroup
            heading="Portfolio"
            links={PORTFOLIO_LINKS}
            onLinkSelect={handleOpenLink}
          />

          <CommandLinkGroup
            heading="Blog"
            links={blogLinks}
            onLinkSelect={handleOpenLink}
          />

          <CommandLinkGroup
            heading="Bookmarks"
            links={bookmarkLinks}
            onLinkSelect={(href) => {
              trackBookmarkClick({ url: href, surface: "palette" })
              handleOpenLink(getBookmarkExternalHref(href), true)
            }}
          />

          <CommandLinkGroup
            heading="Social Links"
            links={SOCIAL_LINK_ITEMS}
            onLinkSelect={handleOpenLink}
          />

          <CommandGroup heading="Brand & Contact">
            <CommandItem
              onSelect={() => {
                handleCopyText(getAbMarkSVG(), "AB Mark SVG copied")
              }}
            >
              <AbMark />
              Copy AB Mark as SVG
            </CommandItem>

            <CommandItem
              onSelect={() => {
                handleCopyText(getAbWordmarkSVG(), "AB Wordmark SVG copied")
              }}
            >
              <TypeIcon />
              Copy Wordmark as SVG
            </CommandItem>

            <CommandItem
              onSelect={() => {
                setOpen(false)
                click()
                const link = document.createElement("a")
                link.href = "/vcard"
                link.download = "aaryan-banskota.vcf"
                link.click()
              }}
            >
              <DownloadIcon />
              Download vCard
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading="Theme">
            <CommandItem
              keywords={["theme", "light"]}
              onSelect={() => {
                setOpen(false)
                click()
                setTheme("light")
              }}
            >
              <SunMediumIcon />
              Light Mode
            </CommandItem>

            <CommandItem
              keywords={["theme", "dark"]}
              onSelect={() => {
                setOpen(false)
                click()
                setTheme("dark")
              }}
            >
              <MoonStarIcon />
              Dark Mode
            </CommandItem>

            <CommandItem
              keywords={["theme", "system"]}
              onSelect={() => {
                setOpen(false)
                click()
                setTheme("system")
              }}
            >
              <MonitorIcon />
              System Theme
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading="Machine-Readable">
            <CommandItem onSelect={() => handleOpenLink("/llms.txt", true)}>
              <FileTextIcon />
              llms.txt
            </CommandItem>

            <CommandItem onSelect={() => handleOpenLink("/index.md", true)}>
              <FileTextIcon />
              index.md
            </CommandItem>

            <CommandItem onSelect={() => handleOpenLink("/blog/rss", true)}>
              <RssIcon />
              Blog RSS Feed
            </CommandItem>
          </CommandGroup>
        </CommandList>

        <CommandMenuFooter
          selectedKind={selectedKind}
          onSelectKindChange={setSelectedKind}
        />
      </CommandDialog>
    </>
  )
}

function CommandLinkGroup({
  heading,
  links,
  onLinkSelect,
}: {
  heading: string
  links: CommandLinkItem[]
  onLinkSelect: (href: string, openInNewTab?: boolean) => void
}) {
  return (
    <CommandGroup heading={heading}>
      {links.map((link) => (
        <CommandItem
          key={link.href}
          data-kind={link.kind}
          keywords={link.keywords}
          onSelect={() => onLinkSelect(link.href, link.openInNewTab)}
        >
          {link.icon}
          <span>{link.title}</span>
          {link.shortcut && (
            <CommandShortcut>
              {link.shortcut.split("").join(" ")}
            </CommandShortcut>
          )}
        </CommandItem>
      ))}
    </CommandGroup>
  )
}

function CommandMenuFooter({
  selectedKind,
  onSelectKindChange,
}: {
  selectedKind: CommandKind
  onSelectKindChange: (kind: CommandKind) => void
}) {
  const [ref, setRef] = useState<HTMLDivElement | null>(null)

  useMutationObserver(
    useMemo(() => ({ current: ref?.parentElement ?? null }), [ref]),
    () => {
      const selected = ref?.parentElement?.querySelector(
        '[data-selected="true"]'
      )
      const kind = selected?.getAttribute("data-kind") as CommandKind | null
      onSelectKindChange(kind || "command")
    },
    { subtree: true, attributes: true, attributeFilter: ["data-selected"] }
  )

  useEffect(() => {
    if (!ref) return
    const selected = ref.parentElement?.querySelector('[data-selected="true"]')
    const kind = selected?.getAttribute("data-kind") as CommandKind | null
    onSelectKindChange(kind || "command")
  }, [ref, onSelectKindChange])

  const actionText =
    selectedKind === "page"
      ? "Go to Page"
      : selectedKind === "link" || selectedKind === "bookmark"
        ? "Open Link"
        : "Run Command"

  return (
    <div
      ref={setRef}
      className="flex h-10 items-center justify-between border-t border-border bg-muted/40 px-4 text-xs text-muted-foreground select-none"
    >
      <AbMark className="w-6 text-muted-foreground" />
      <div className="flex items-center gap-2">
        <span>{actionText}</span>
        <Kbd>
          <CornerDownLeftIcon className="size-3" />
        </Kbd>
      </div>
    </div>
  )
}

export default CommandMenu
