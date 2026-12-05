import type { Route } from "next"
import {
  ArrowRightIcon,
  CalendarCheck2Icon,
  FileLock2Icon,
  HeartPulseIcon,
  TerminalSquareIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import {
  FeaturedProjectCard,
  type FeaturedProjectCardData,
} from "./featured-project-card"
import { HandwrittenArrow, HandwrittenNote } from "./handwritten-note"
import { Panel, PanelHeader, PanelTitle, PanelTitleSup } from "./panel"
import { PanelTitleCopy } from "./panel-title-copy"

const ID = "featured-projects"

const FEATURED_PROJECTS: FeaturedProjectCardData[] = [
  {
    id: "ghost-console",
    title: "Ghost Console",
    subtitle:
      "Local-first desktop developer platform for running, monitoring, and troubleshooting local dev projects.",
    tags: ["Rust", "React", "TypeScript"],
    href: "/#projects" as Route,
    icon: <TerminalSquareIcon />,
  },
  {
    id: "datashare-vault",
    title: "DataShare Vault",
    subtitle:
      "Secure file-sharing web app powered by React, Supabase, Dexie/IndexedDB, and client-side encryption.",
    tags: ["React", "Supabase", "IndexedDB"],
    href: "/#projects" as Route,
    icon: <FileLock2Icon />,
  },
  {
    id: "afnocare",
    title: "Afnocare",
    subtitle:
      "Healthcare-focused information web app that won First Place at Godavari Hacks.",
    tags: ["1st Place", "Healthcare", "Full-Stack"],
    href: "/#projects" as Route,
    icon: <HeartPulseIcon />,
  },
  {
    id: "myday-pocketdesk",
    title: "MyDay (PocketDesk v2)",
    subtitle:
      "Offline-first Flutter productivity & communication ecosystem with AD/BS calendar, tasks, notes, wallet tracker, VoIP, P2P messaging, widgets & biometric shield.",
    tags: ["Flutter", "Offline-First", "VoIP & P2P"],
    href: "/#projects" as Route,
    icon: <CalendarCheck2Icon />,
  },
]

export function FeaturedProjectsGrid() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Featured Projects</a>
          <PanelTitleSup>({FEATURED_PROJECTS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <HandwrittenNote
        className="top-16 right-full mr-4 hidden w-36 flex-col items-end xl:flex"
        aria-hidden
      >
        <span className="-rotate-3 text-right">
          handcrafted,
          <span className="block" />
          local-first
        </span>
        <HandwrittenArrow className="-scale-x-100 -rotate-6" />
      </HandwrittenNote>

      <div className="relative -mx-px py-4">
        <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 max-sm:hidden sm:grid-cols-2">
          <div className="border-r border-line" />
          <div className="border-l border-line" />
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FEATURED_PROJECTS.map((project) => (
            <li
              key={project.id}
              className={cn(
                "max-sm:screen-line-top max-sm:screen-line-bottom",
                "sm:nth-[2n+1]:screen-line-top sm:nth-[2n+1]:screen-line-bottom"
              )}
            >
              <FeaturedProjectCard project={project} headingAs="h3" />
            </li>
          ))}
        </ul>
      </div>

      <div className="screen-line-top flex justify-center py-4">
        <Button
          className="gap-2 pr-2.5 pl-3"
          variant="eink"
          size="sm"
          nativeButton={false}
          render={<a href="#projects" />}
        >
          All projects
          <ArrowRightIcon />
        </Button>
      </div>
    </Panel>
  )
}
