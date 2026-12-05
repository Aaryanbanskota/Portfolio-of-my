import { compareDesc } from "date-fns"

import type { RecognitionEntry } from "../types/recognition"
import { AWARDS } from "./awards"
import { CERTIFICATIONS } from "./certifications"
import { INTELLECTUAL_PROPERTY } from "./intellectual-property"

export const RECOGNITION_PINNED_KEYS = ["godavari-hacks-first-place"]

export const RECOGNITION_BY_DATE: RecognitionEntry[] = [
  ...AWARDS.map((award) => ({
    kind: "award" as const,
    key: award.id,
    date: award.date,
    award,
  })),
  ...CERTIFICATIONS.map((credential) => ({
    kind: "certificate" as const,
    key: credential.credentialURL,
    date: credential.issueDate,
    credential,
  })),
  ...INTELLECTUAL_PROPERTY.map((credential) => ({
    kind:
      credential.issuerIconName === "copyright"
        ? ("copyright" as const)
        : ("trademark" as const),
    key: credential.credentialURL,
    date: credential.issueDate,
    credential,
  })),
].sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)))

export const RECOGNITION = pinFirst(
  RECOGNITION_BY_DATE,
  RECOGNITION_PINNED_KEYS
)

function pinFirst(entries: RecognitionEntry[], keys: string[]) {
  const pinned = keys.flatMap((key) =>
    entries.filter((entry) => entry.key === key)
  )

  return [...pinned, ...entries.filter((entry) => !keys.includes(entry.key))]
}
