import { decodeEmail, decodePhoneNumber } from "@/utils/string"

import { markdownResponse } from "@/lib/markdown-response"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { TECH_STACK } from "@/features/portfolio/data/tech-stack"
import { USER } from "@/features/portfolio/data/user"

const content = `# About — ${USER.displayName}

${USER.about.trim()}

## Personal Information

- Full Name: ${USER.displayName}
- Role: ${USER.jobTitle} (Full-Stack & Mobile Development)
- Location: ${USER.address}
- Email: ${decodeEmail(USER.emailB64)}
- Phone: ${decodePhoneNumber(USER.phoneNumberB64)}
- Website: ${USER.website}

## Social & Open Source

${SOCIAL_LINKS.map((item) => `- [${item.title}](${item.href})`).join("\n")}
- GitHub Stats: 50 public repositories, active since May 2025 (Pull Shark ×2, Quickdraw, YOLO)

## Technical Stack

${TECH_STACK.map((item) => `- [${item.title}](${item.href}) (${item.categories.join(", ")})`).join("\n")}
`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return markdownResponse(content)
}
