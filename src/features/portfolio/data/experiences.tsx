import { Building2Icon, CodeXmlIcon } from "lucide-react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "birtamod-municipality",
    companyName: "Birtamod Municipality Government Office",
    companyIcon: <Building2Icon />,
    location: "Birtamod, Jhapa, Nepal",
    locationType: "On-site",
    positions: [
      {
        id: "intern-1",
        title: "Software Development & Networking Intern",
        employmentPeriod: {
          start: "Internship",
          end: "Completed",
        },
        employmentType: "Internship",
        icon: <CodeXmlIcon />,
        description: `- Assisted with networking-related technical tasks in a government office environment.
- Developed **NagarContact**, a Flutter mobile app using Dart to make publicly available contact information for local government officials easier to find (app repo private for security; public data at [nagar-contact-data](https://github.com/Aaryanbanskota/nagar-contact-data)).
- Designed a simple user flow that lets residents locate an official, such as the mayor, and initiate a call without searching across multiple websites.
- Focused on making public information more accessible through a straightforward mobile experience.`,
        skills: [
          "Flutter",
          "Dart",
          "Mobile UI/UX",
          "Networking Support",
          "Public Civic Tech",
        ],
        isExpanded: true,
      },
    ],
  },
]
