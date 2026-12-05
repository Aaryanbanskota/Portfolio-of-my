"use client"

import { memo, useRef } from "react"
import {
  AwardIcon,
  BriefcaseBusinessIcon,
  Code2Icon,
  FileLock2Icon,
  HeartPulseIcon,
  TerminalSquareIcon,
  TrophyIcon,
} from "lucide-react"
import { useInView, usePageInView } from "motion/react"

import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"
import { GitHubIcon } from "@/components/icons"
import type { MarqueeProps } from "@/components/marquee"
import { Marquee, MarqueeContent, MarqueeItem } from "@/components/marquee"
import { TestimonialSpotlight } from "@/components/shared/testimonial-spotlight/testimonial-spotlight"
import {
  Testimonial,
  TestimonialAuthor,
  TestimonialAuthorName,
  TestimonialAuthorTagline,
  TestimonialAvatar,
  TestimonialAvatarImg,
  TestimonialAvatarRing,
  TestimonialQuote,
} from "@/components/shared/testimonial/testimonial"
import { USER } from "@/features/portfolio/data/user"

import { HandwrittenArrow, HandwrittenNote } from "./handwritten-note"
import { Panel, PanelContent } from "./panel"

const ID = "highlights"

type HighlightItemData = {
  quote: string
  authorAvatar: string
  authorName: string
  authorTagline: string
  url: string
  icon: React.ReactNode
  isFeatured?: boolean
}

const FEATURED_HIGHLIGHTS: HighlightItemData[] = [
  {
    quote:
      "First Place at Godavari Hacks with Afnocare — co-developing a practical healthcare information web app recognized for clarity and impact.",
    authorAvatar: USER.avatar,
    authorName: "Godavari Hacks — 1st Place",
    authorTagline: "Afnocare Healthcare Web App",
    url: "/#recognition",
    icon: <TrophyIcon />,
    isFeatured: true,
  },
  {
    quote:
      "Software Development & Networking Intern at Birtamod Municipality — built NagarContact, a Flutter/Dart directory app connecting residents with local officials.",
    authorAvatar: USER.avatar,
    authorName: "Birtamod Municipality",
    authorTagline: "Software & Networking Intern",
    url: "/#experience",
    icon: <BriefcaseBusinessIcon />,
    isFeatured: true,
  },
]

const MARQUEE_ROW_1: HighlightItemData[] = [
  {
    quote:
      "Ghost Console: local-first desktop developer platform built with Rust, React, and TypeScript for logs, metrics, and workflows.",
    authorAvatar: USER.avatar,
    authorName: "Ghost Console",
    authorTagline: "Rust • React • TypeScript",
    url: "https://github.com/Aaryanbanskota/Ghost-Console",
    icon: <TerminalSquareIcon />,
  },
  {
    quote:
      "DataShare Vault: secure file-sharing web app combining React, Supabase, Dexie/IndexedDB, and client-side encryption.",
    authorAvatar: USER.avatar,
    authorName: "DataShare Vault",
    authorTagline: "Local-First • Encrypted",
    url: "https://nestbox.netlify.app/",
    icon: <FileLock2Icon />,
  },
  {
    quote:
      "MyDay (PocketDesk v2): offline-first Flutter ecosystem with AD/BS calendar, tasks, notes, wallet tracker, VoIP, P2P messaging, widgets & biometric shield.",
    authorAvatar: USER.avatar,
    authorName: "MyDay (PocketDesk v2)",
    authorTagline: "Flutter • Offline-First",
    url: "https://github.com/Aaryanbanskota/Pocket-Desk",
    icon: <GitHubIcon />,
  },
]

const MARQUEE_ROW_2: HighlightItemData[] = [
  {
    quote:
      "Madan Bhandari College Webathon — shipped rapid frontend and full-stack prototypes under competitive time constraints.",
    authorAvatar: USER.avatar,
    authorName: "Madan Bhandari Webathon",
    authorTagline: "Web Development Competition",
    url: "/#recognition",
    icon: <Code2Icon />,
  },
  {
    quote:
      "WCBT Hackathon — collaborated with peers to design and ship practical software solutions during the event.",
    authorAvatar: USER.avatar,
    authorName: "WCBT Hackathon",
    authorTagline: "Hackathon Participant",
    url: "/#recognition",
    icon: <AwardIcon />,
  },
  {
    quote:
      "~5 years of hands-on coding across TypeScript, React, Next.js, Flutter/Dart, Python/FastAPI, Node.js, and Supabase.",
    authorAvatar: USER.avatar,
    authorName: "Aaryan Banskota",
    authorTagline: "Full-Stack & Mobile Developer",
    url: "/#stack",
    icon: <HeartPulseIcon />,
  },
]

const MOBILE_HIGHLIGHTS = [...FEATURED_HIGHLIGHTS, ...MARQUEE_ROW_1]

export function Highlights() {
  const ref = useRef<HTMLDivElement>(null)
  const isPageInView = usePageInView()
  const isInView = useInView(ref)
  const isDesktop = useMediaQuery("(min-width: 40rem)")
  const play = isPageInView && isInView && isDesktop

  return (
    <Panel ref={ref} id={ID} className="screen-line-bottom-none">
      <div className="h-px" />
      <div className="stripe-divider" />
      <div className="screen-line-bottom h-px" />

      <div className="flex items-center justify-center py-4">
        <h2 className="text-center text-sm/none font-medium tracking-wide text-muted-foreground uppercase">
          Highlights &amp; Reviews
        </h2>
      </div>

      <div className="screen-line-bottom h-px" />

      <div className="grid gap-4 py-4 sm:hidden">
        {MOBILE_HIGHLIGHTS.map((item) => (
          <HighlightCard
            key={item.authorName}
            className="screen-line-top screen-line-bottom"
            {...item}
          />
        ))}
      </div>

      <PanelContent className="hidden gap-2 p-2 sm:grid sm:grid-cols-2">
        {FEATURED_HIGHLIGHTS.map((item) => (
          <TestimonialSpotlight
            key={item.authorName}
            className="rounded-none bg-background inset-ring-foreground/20 [--spotlight-size:50%]"
          >
            <HighlightCard {...item} showIcon />
          </TestimonialSpotlight>
        ))}

        <div className="col-span-2 border border-foreground/20">
          <HighlightsMarquee data={MARQUEE_ROW_1} play={play} />

          <div className="h-px bg-foreground/20" />

          <HighlightsMarquee data={MARQUEE_ROW_2} side="right" play={play} />
        </div>
      </PanelContent>

      <div className="h-px" />

      <HandwrittenNote
        className="top-14 left-full ml-3 hidden w-36 flex-col items-start xl:flex"
        aria-hidden
      >
        <span className="-rotate-3">
          real work,
          <span className="block" />
          real impact
        </span>
        <HandwrittenArrow className="mt-2 -rotate-3" />
      </HandwrittenNote>
    </Panel>
  )
}

function HighlightsMarquee({
  data,
  side,
  play,
}: {
  data: HighlightItemData[]
  side?: MarqueeProps["side"]
  play?: boolean
}) {
  return (
    <Marquee
      className={cn("scroll-px-2", !play && "**:paused")}
      side={side}
      speed={30}
      gap="0px"
      autoFill
    >
      <MarqueeContent>
        {data.map((item) => (
          <MarqueeItem key={item.authorName} className="w-xs">
            <HighlightCard
              className="border-r border-foreground/20 bg-background transition-[background-color] ease-out hover:bg-accent-muted"
              {...item}
            />
          </MarqueeItem>
        ))}
      </MarqueeContent>
    </Marquee>
  )
}

const HighlightCard = memo(function HighlightCard({
  className,
  authorAvatar,
  authorName,
  authorTagline,
  url,
  quote,
  icon,
  showIcon = false,
}: HighlightItemData & { className?: string; showIcon?: boolean }) {
  const isExternal = url.startsWith("http")

  return (
    <Testimonial className={cn("group/testimonial relative", className)}>
      <TestimonialQuote className="font-serif text-base">
        <p>{quote}</p>
      </TestimonialQuote>

      <TestimonialAuthor>
        <TestimonialAvatar>
          <TestimonialAvatarImg
            className="object-cover grayscale transition-[filter] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-hover/testimonial:grayscale-0 group-has-focus-visible/testimonial:grayscale-0"
            src={authorAvatar}
            alt={authorName}
            loading="lazy"
            decoding="async"
          />
          <TestimonialAvatarRing />
        </TestimonialAvatar>

        <TestimonialAuthorName className="font-medium">
          <a
            href={url}
            {...(isExternal ? { target: "_blank", rel: "noopener" } : {})}
          >
            <span className="absolute inset-0" aria-hidden />
            {authorName}
          </a>
        </TestimonialAuthorName>
        <TestimonialAuthorTagline>{authorTagline}</TestimonialAuthorTagline>
      </TestimonialAuthor>

      {showIcon && icon && (
        <div
          className="pointer-events-none absolute right-3 bottom-3 flex size-8 items-center justify-center [&_svg]:size-4 [&_svg]:text-foreground/90"
          aria-hidden
        >
          {icon}
        </div>
      )}
    </Testimonial>
  )
})
