import { markdownResponse } from "@/lib/markdown-response"
import { RECOGNITION_BY_DATE } from "@/features/portfolio/data/recognition"
import type {
  AwardRecognition,
  CredentialRecognition,
} from "@/features/portfolio/types/recognition"

const awards = RECOGNITION_BY_DATE.flatMap((entry) =>
  entry.kind === "award" ? [entry] : []
)
const certifications = RECOGNITION_BY_DATE.flatMap((entry) =>
  entry.kind === "certificate" ? [entry] : []
)

function formatAward({ award, date }: AwardRecognition) {
  const meta = [
    `Prize: ${award.prize}`,
    `Date: ${date}`,
    `Context: ${award.grade}`,
    award.referenceLink && `[Reference](${award.referenceLink})`,
  ]
    .filter(Boolean)
    .join(" | ")
  const description = award.description ? `\n\n${award.description.trim()}` : ""

  return `### ${award.title}\n\n${meta}${description}`
}

function formatCredential({ credential, date }: CredentialRecognition) {
  return `- [${credential.title}](${credential.credentialURL}): issued by ${credential.issuer} on ${date}`
}

const sections: string[] = [
  `# Recognition`,
  `> Hackathons, awards, and open-source achievements.`,
  `## Hackathons & Achievements (${awards.length})\n\n${awards.map(formatAward).join("\n\n")}`,
]

if (certifications.length > 0) {
  sections.push(
    `## Certifications (${certifications.length})\n\n${certifications.map(formatCredential).join("\n")}`
  )
}

const content = `${sections.join("\n\n")}\n`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return markdownResponse(content)
}
