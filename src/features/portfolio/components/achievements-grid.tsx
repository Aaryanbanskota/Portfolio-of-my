import type { Route } from "next"
import { ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import {
  ComponentItem,
  ComponentItemDot,
  ComponentItemTitle,
} from "./achievement-item"
import { HandwrittenArrow, HandwrittenNote } from "./handwritten-note"
import { Panel, PanelHeader, PanelTitle, PanelTitleSup } from "./panel"
import { PanelTitleCopy } from "./panel-title-copy"

const ID = "achievements"

const ACHIEVEMENTS: {
  id: string
  title: string
  href: Route
  badge?: "new" | "updated"
}[] = [
  {
    id: "godavari-hacks",
    title: "Godavari Hacks 1st",
    href: "/#recognition" as Route,
    badge: "new",
  },
  {
    id: "birtamod-intern",
    title: "Municipality Intern",
    href: "/#experience" as Route,
  },
  {
    id: "madan-bhandari",
    title: "Madan Bhandari Webathon",
    href: "/#recognition" as Route,
  },
  {
    id: "wcbt-hackathon",
    title: "WCBT Hackathon",
    href: "/#recognition" as Route,
  },
  {
    id: "pull-shark",
    title: "Pull Shark ×2",
    href: "/#recognition" as Route,
    badge: "updated",
  },
  {
    id: "quickdraw-yolo",
    title: "Quickdraw & YOLO",
    href: "/#recognition" as Route,
  },
  {
    id: "fifty-repos",
    title: "50+ Public Repos",
    href: "/#numbers" as Route,
    badge: "new",
  },
  {
    id: "class-12-cs",
    title: "Class 12 Science CS",
    href: "/#education" as Route,
  },
  {
    id: "five-years-code",
    title: "~5 Years Coding",
    href: "/#hello" as Route,
  },
]

export function AchievementsGrid() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Achievements</a>
          <PanelTitleSup>({ACHIEVEMENTS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <HandwrittenNote
        className="top-4 left-full ml-3 hidden w-36 flex-col items-start xl:flex"
        aria-hidden
      >
        <span className="-rotate-3">
          milestones &amp;
          <span className="block" />
          recognitions
        </span>
        <HandwrittenArrow className="mt-2 -rotate-3" />
      </HandwrittenNote>

      <div className="relative">
        <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 max-sm:hidden sm:grid-cols-2 md:grid-cols-3">
          <div className="border-r border-line" />
          <div className="border-r border-line max-md:hidden" />
        </div>

        <ul className="grid grid-cols-1 overflow-x-clip sm:grid-cols-2 md:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <li
              key={item.id}
              className={cn(
                "max-sm:screen-line-bottom",
                "sm:max-md:nth-[2n+1]:screen-line-bottom",
                "md:nth-[3n+1]:screen-line-bottom"
              )}
            >
              <ComponentItem href={item.href}>
                <ComponentItemTitle as="h3">{item.title}</ComponentItemTitle>
                {item.badge && <ComponentItemDot type={item.badge} />}
              </ComponentItem>
            </li>
          ))}
        </ul>
      </div>

      <div className="screen-line-top -mt-px flex justify-center py-4">
        <Button
          className="gap-2 pr-2.5 pl-3"
          variant="eink"
          size="sm"
          nativeButton={false}
          render={<a href="#recognition" />}
        >
          All achievements
          <ArrowRightIcon />
        </Button>
      </div>
    </Panel>
  )
}
