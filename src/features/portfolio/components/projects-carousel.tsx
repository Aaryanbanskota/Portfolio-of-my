import { ArrowUpRightIcon, BoxIcon } from "lucide-react"

import { LogosCarousel } from "@/components/shared/logos-carousel/logos-carousel"
import { PROJECTS } from "@/features/portfolio/data/projects"

import { HandwrittenArrow, HandwrittenNote } from "./handwritten-note"
import { Panel } from "./panel"

export function ProjectsCarousel() {
  const items = PROJECTS.slice(0, 6)

  return (
    <Panel className="@container screen-line-bottom-none screen-line-top-none">
      <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-3 *:border-r *:border-dashed *:border-line @2xl:grid-cols-4">
        <div />
        <div />
        <div className="@max-2xl:hidden" />
      </div>

      <div className="flex justify-center">
        <div className="bg-background px-2 py-4">
          <h2 className="text-center text-sm/none font-medium tracking-wide text-muted-foreground uppercase">
            Selected Projects
          </h2>
        </div>
      </div>

      <div className="screen-line-bottom h-px" />

      <ul className="sr-only">
        {items.map((project) => (
          <li key={project.id}>{project.title}</li>
        ))}
      </ul>

      <div
        className="grid grid-cols-2 py-2 text-foreground/90 sm:grid-cols-3 @2xl:hidden"
        aria-hidden
      >
        {items.map((project) => (
          <ProjectStripChip
            key={project.id}
            title={project.title}
            icon={project.icon}
          />
        ))}
      </div>

      <div className="@max-2xl:hidden" aria-hidden>
        <LogosCarousel className="w-full py-4 text-foreground/90 [--column-count:4]">
          {items.map((project) => (
            <ProjectStripChip
              key={project.id}
              title={project.title}
              icon={project.icon}
            />
          ))}
        </LogosCarousel>
      </div>

      <HandwrittenNote
        className="top-6 right-full mr-3 hidden w-24 flex-col items-end lg:flex"
        aria-hidden
      >
        <span className="-rotate-6">built &amp; shipped</span>
        <HandwrittenArrow className="size-7 -scale-x-100 -rotate-6" />
      </HandwrittenNote>
    </Panel>
  )
}

function ProjectStripChip({
  title,
  icon,
}: {
  title: string
  icon?: React.ReactNode
}) {
  return (
    <a
      href="#projects"
      className="group/chip flex h-12 items-center justify-center gap-2 px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
    >
      <span className="flex size-5 shrink-0 items-center justify-center [&_svg]:size-4">
        {icon ?? <BoxIcon />}
      </span>
      <span className="truncate font-mono text-xs tracking-tight">{title}</span>
      <ArrowUpRightIcon className="size-3 shrink-0 opacity-0 transition-opacity group-hover/chip:opacity-60" />
    </a>
  )
}
