import {
  CloudIcon,
  Code2Icon,
  CpuIcon,
  DatabaseIcon,
  FlameIcon,
  GitBranchIcon,
  GlobeIcon,
  PaletteIcon,
  RadioIcon,
  ServerIcon,
  SmartphoneIcon,
  TerminalIcon,
  ZapIcon,
} from "lucide-react"

import { GitHubIcon, JsIcon, TsIcon } from "@/components/icons"

import type { TechStack } from "../types/tech-stack"

export const TECH_STACK: TechStack[] = [
  // Frontend
  {
    key: "react",
    title: "React",
    href: "https://react.dev",
    icon: <Code2Icon />,
    categories: ["Frontend"],
  },
  {
    key: "nextjs",
    title: "Next.js",
    href: "https://nextjs.org",
    icon: <GlobeIcon />,
    categories: ["Frontend"],
  },
  {
    key: "javascript",
    title: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    icon: <JsIcon />,
    categories: ["Frontend"],
  },
  {
    key: "typescript",
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
    icon: <TsIcon />,
    categories: ["Frontend"],
  },

  // Mobile
  {
    key: "flutter",
    title: "Flutter",
    href: "https://flutter.dev",
    icon: <SmartphoneIcon />,
    categories: ["Mobile"],
  },
  {
    key: "dart",
    title: "Dart",
    href: "https://dart.dev",
    icon: <SmartphoneIcon />,
    categories: ["Mobile"],
  },
  {
    key: "kotlin",
    title: "Kotlin",
    href: "https://kotlinlang.org",
    icon: <SmartphoneIcon />,
    categories: ["Mobile"],
  },

  // Backend & Real-time
  {
    key: "nodejs",
    title: "Node.js",
    href: "https://nodejs.org",
    icon: <ServerIcon />,
    categories: ["Backend & Real-Time"],
  },
  {
    key: "python",
    title: "Python",
    href: "https://www.python.org",
    icon: <TerminalIcon />,
    categories: ["Backend & Real-Time"],
  },
  {
    key: "fastapi",
    title: "FastAPI",
    href: "https://fastapi.tiangolo.com",
    icon: <ZapIcon />,
    categories: ["Backend & Real-Time"],
  },
  {
    key: "flax",
    title: "Flax",
    href: "https://flax.readthedocs.io",
    icon: <CpuIcon />,
    categories: ["Backend & Real-Time"],
  },
  {
    key: "socketio",
    title: "Socket.IO",
    href: "https://socket.io",
    icon: <RadioIcon />,
    categories: ["Backend & Real-Time"],
  },

  // Databases
  {
    key: "supabase",
    title: "Supabase",
    href: "https://supabase.com",
    icon: <DatabaseIcon />,
    categories: ["Databases"],
  },
  {
    key: "mongodb",
    title: "MongoDB",
    href: "https://www.mongodb.com",
    icon: <DatabaseIcon />,
    categories: ["Databases"],
  },
  {
    key: "firebase",
    title: "Firebase",
    href: "https://firebase.google.com",
    icon: <FlameIcon />,
    categories: ["Databases"],
  },

  // Cloud & Deployment
  {
    key: "netlify",
    title: "Netlify",
    href: "https://www.netlify.com",
    icon: <CloudIcon />,
    categories: ["Cloud & Deployment"],
  },
  {
    key: "cloudflare",
    title: "Cloudflare",
    href: "https://www.cloudflare.com",
    icon: <CloudIcon />,
    categories: ["Cloud & Deployment"],
  },
  {
    key: "gcp",
    title: "Google Cloud",
    href: "https://cloud.google.com",
    icon: <CloudIcon />,
    categories: ["Cloud & Deployment"],
  },

  // Tools
  {
    key: "vscode",
    title: "VS Code",
    href: "https://code.visualstudio.com",
    icon: <TerminalIcon />,
    categories: ["Tools"],
  },
  {
    key: "git",
    title: "Git",
    href: "https://git-scm.com",
    icon: <GitBranchIcon />,
    categories: ["Tools"],
  },
  {
    key: "github",
    title: "GitHub",
    href: "https://github.com",
    icon: <GitHubIcon />,
    categories: ["Tools"],
  },
  {
    key: "figma",
    title: "Figma",
    href: "https://www.figma.com",
    icon: <PaletteIcon />,
    categories: ["Tools"],
  },
  {
    key: "canva",
    title: "Canva",
    href: "https://www.canva.com",
    icon: <PaletteIcon />,
    categories: ["Tools"],
  },

  // Systems & Exploring
  {
    key: "rust",
    title: "Rust",
    href: "https://www.rust-lang.org",
    icon: <CpuIcon />,
    categories: ["Systems & Exploring"],
  },
  {
    key: "c",
    title: "C",
    href: "https://en.cppreference.com/w/c",
    icon: <CpuIcon />,
    categories: ["Systems & Exploring"],
  },
  {
    key: "cpp",
    title: "C++",
    href: "https://isocpp.org",
    icon: <CpuIcon />,
    categories: ["Systems & Exploring"],
  },
  {
    key: "csharp",
    title: "C#",
    href: "https://dotnet.microsoft.com/languages/csharp",
    icon: <Code2Icon />,
    categories: ["Systems & Exploring"],
  },
  {
    key: "java",
    title: "Java",
    href: "https://dev.java",
    icon: <Code2Icon />,
    categories: ["Systems & Exploring"],
  },
]
