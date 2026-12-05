import { unstable_cache } from "next/cache"

import type { Activity } from "@/components/shared/contribution-graph"

type GitHubContributionsResponse = {
  contributions: Activity[]
}

const DEFAULT_API_URL = "https://github-contributions-api.jogruber.de/v4"

export const getCachedContributions = unstable_cache(
  async (username: string): Promise<Activity[]> => {
    const apiUrl =
      process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL || DEFAULT_API_URL

    try {
      const res = await fetch(`${apiUrl}/${username}?y=last`, {
        signal: AbortSignal.timeout(5000),
      })
      if (!res.ok) {
        return []
      }
      const data = (await res.json()) as GitHubContributionsResponse
      return data.contributions ?? []
    } catch {
      return []
    }
  },
  ["github-contributions"],
  { revalidate: 86400 }
)
