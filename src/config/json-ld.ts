import type { Person } from "schema-dts"

import { SITE_INFO } from "@/config/site"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export const JSON_LD_ID = {
  website: `${SITE_INFO.url}/#website`,
  person: `${SITE_INFO.url}/#person`,
} as const

export const personJsonLd: Person = {
  "@type": "Person",
  "@id": JSON_LD_ID.person,
  name: USER.displayName,
  givenName: USER.firstName,
  familyName: USER.lastName,
  alternateName: [USER.username, "Aaryan"],
  identifier: USER.username,
  description: SITE_INFO.description,
  jobTitle: USER.jobTitle,
  image: USER.avatar.startsWith("http")
    ? USER.avatar
    : `${SITE_INFO.url}${USER.avatar}`,
  url: SITE_INFO.url,
  homeLocation: {
    "@type": "Place",
    name: USER.address,
  },
  sameAs: SOCIAL_LINKS.filter((link) => link.sameAs).map((link) => link.href),
}
