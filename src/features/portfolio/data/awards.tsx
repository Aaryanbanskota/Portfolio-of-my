import { AwardIcon, Code2Icon, TrophyIcon } from "lucide-react"

import { GitHubIcon } from "@/components/icons"

import type { Award } from "../types/awards"

export const AWARDS: Award[] = [
  {
    id: "godavari-hacks-first-place",
    prize: "1st Place",
    title: "Godavari Hacks",
    date: "2025",
    grade: "Hackathon",
    icon: <TrophyIcon />,
    description:
      "- Co-developed **Afnocare**, a healthcare-focused information website.\n- Awarded First Place among competing teams.",
  },
  {
    id: "madan-bhandari-college-webathon",
    prize: "Participant",
    title: "Madan Bhandari College Webathon",
    date: "2025",
    grade: "Webathon",
    icon: <Code2Icon />,
    description:
      "- Participated in the web development competition building rapid frontend and full-stack prototypes.",
  },
  {
    id: "wcbt-hackathon",
    prize: "Participant",
    title: "WCBT Hackathon",
    date: "2025",
    grade: "Hackathon",
    icon: <AwardIcon />,
    description:
      "- Collaborated and built practical software solutions during the hackathon.",
  },
  {
    id: "github-achievement-badges",
    prize: "Pull Shark ×2 • Quickdraw • YOLO",
    title: "GitHub Open-Source Milestones",
    date: "2025-05",
    grade: "Open Source",
    icon: <GitHubIcon />,
    description:
      "- 50+ public repositories maintained on GitHub since May 2025.\n- Earned Pull Shark ×2, Quickdraw, and YOLO achievement badges.",
    referenceLink: "https://github.com/Aaryanbanskota",
  },
]
