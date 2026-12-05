import type { Route } from "next"
import Link from "next/link"
import { BoxIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export type FeaturedProjectCardData = {
  id: string
  title: string
  subtitle: string
  tags: string[]
  href: Route
  icon?: React.ReactNode
}

export function FeaturedProjectCard({
  project,
  headingAs: Heading = "h3",
  className,
}: {
  project: FeaturedProjectCardData
  headingAs?: "h2" | "h3"
  className?: string
}) {
  return (
    <div
      className={cn(
        "group/block relative flex flex-col gap-2 p-2 hover:bg-accent-muted",
        className
      )}
    >
      <div className="flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-line bg-zinc-50 diagonal-stripes p-4 dark:bg-zinc-950">
        <div className="flex items-center justify-between">
          <div className="flex size-10 items-center justify-center rounded-lg border border-line bg-background text-foreground shadow-xs [&_svg]:size-5">
            {project.icon ?? <BoxIcon />}
          </div>
          <span className="rounded-md border border-line bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
            {project.tags[0]}
          </span>
        </div>

        <div className="rounded-lg border border-line bg-background/95 p-3 shadow-xs">
          <p className="line-clamp-2 font-sans text-xs/relaxed text-muted-foreground">
            {project.subtitle}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.tags.slice(1, 3).map((tag) => (
              <span
                key={tag}
                className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Heading className="px-2 pt-1 font-heading text-base/snug font-medium text-balance">
        <Link
          href={project.href}
          className="underline-offset-4 group-hover/block:underline"
        >
          <span className="absolute inset-0" aria-hidden />
          {project.title}
        </Link>
      </Heading>
    </div>
  )
}
