import type { SocialProfile } from "@/features/portfolio/types/social-links"

/**
 * Keyed registry of social profiles — single source of truth.
 */
export const SOCIAL = {
  github: {
    title: "GitHub",
    handle: "Aaryanbanskota",
    href: "https://github.com/Aaryanbanskota",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "aaryan-banskota",
    href: "https://www.linkedin.com/in/aaryan-banskota-164619370/",
    sameAs: true,
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
