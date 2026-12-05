import {
  CalendarCheck2Icon,
  FileLock2Icon,
  HeartPulseIcon,
  PhoneCallIcon,
  PlaySquareIcon,
  TerminalSquareIcon,
} from "lucide-react"

import { AbMark } from "@/components/brand/ab-mark"

import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "ghost-console",
    title: "Ghost Console",
    period: {
      start: "2025",
    },
    link: "https://github.com/Aaryanbanskota/Ghost-Console",
    skills: [
      "Local-First",
      "Desktop Platform",
      "Rust",
      "React",
      "TypeScript",
      "Developer Tools",
    ],
    description: `Local-first desktop developer platform for managing, running, monitoring, and troubleshooting local development projects.
- Working with Rust, React, and TypeScript across project controls, live logs, metrics, and deployment workflows.`,
    icon: <TerminalSquareIcon />,
    isExpanded: true,
  },
  {
    id: "datashare-vault",
    title: "DataShare Vault",
    period: {
      start: "2025",
    },
    link: "https://nestbox.netlify.app/",
    skills: [
      "React",
      "Supabase",
      "Dexie / IndexedDB",
      "Client-Side Encryption",
      "Local-First",
    ],
    description: `Secure file-sharing web application exploring local-first storage and encrypted sharing workflows (live at [nestbox.netlify.app](https://nestbox.netlify.app/); source repository is private).
- Built with React and Supabase, paired with Dexie/IndexedDB and client-side encryption components.`,
    icon: <FileLock2Icon />,
    isExpanded: true,
  },
  {
    id: "afnocare",
    title: "Afnocare",
    period: {
      start: "2025",
    },
    link: "https://github.com/Aaryanbanskota",
    skills: [
      "Healthcare Web App",
      "Godavari Hacks 1st Place",
      "Full-Stack",
      "UI/UX",
    ],
    description: `Healthcare-focused information website co-developed as a hackathon project.
- Awarded First Place at Godavari Hacks for practical clarity and user-centered design.`,
    icon: <HeartPulseIcon />,
  },
  {
    id: "nexstream",
    title: "NexStream",
    period: {
      start: "2025",
    },
    link: "https://github.com/Aaryanbanskota",
    skills: ["Media Server", "Local Network", "Streaming"],
    description:
      "Developing a local media-server project for fast, private media streaming across devices.",
    icon: <PlaySquareIcon />,
  },
  {
    id: "myday-pocketdesk",
    title: "MyDay (PocketDesk v2)",
    period: {
      start: "2025",
    },
    link: "https://github.com/Aaryanbanskota/Pocket-Desk",
    skills: [
      "Flutter",
      "Dart",
      "Offline-First",
      "AD & BS Dual Calendar",
      "VoIP & P2P",
      "Android Widgets",
      "Biometric Shield",
    ],
    description: `MyDay (PocketDesk v2), previously known as PocketDesk, is an offline-first productivity and communication ecosystem built with Flutter.
- Combines a dual-calendar engine (Gregorian AD & Bikram Sambat BS), full-featured Task Manager, Rich Notes, Money Health / Wallet Tracker, VoIP Voice Calling, P2P Messaging, Interactive Android Home Widgets, and a Hardware Biometric Shield into a unified, secure experience — without requiring persistent cloud connections.`,
    icon: <CalendarCheck2Icon />,
    isExpanded: true,
  },
  {
    id: "nagar-contact",
    title: "NagarContact",
    period: {
      start: "2025",
    },
    link: "https://github.com/Aaryanbanskota/nagar-contact-data",
    skills: [
      "Flutter",
      "Dart",
      "Civic Directory",
      "Municipality Internship",
      "Offline-Ready",
    ],
    description: `Directory mobile app developed during my Birtamod Municipality (Nagarpalika) internship to help local residents find and connect with local government officials quickly.
- The application codebase is private for government security reasons, while public directory data is open at [nagar-contact-data](https://github.com/Aaryanbanskota/nagar-contact-data).`,
    icon: <PhoneCallIcon />,
  },
  {
    id: "portfolio",
    title: "aaryanbanskota.pages.dev",
    period: {
      start: "2026",
    },
    link: "https://aaryanbanskota.pages.dev",
    skills: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Motion",
      "Web Audio",
      "MDX",
    ],
    description:
      "Personal portfolio, blog, and AI-ready markdown workspace with custom AB monogram identity, synthesized audio feedback, and local-first static speed.",
    icon: <AbMark className="w-5" />,
  },
]
