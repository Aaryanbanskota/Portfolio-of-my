import "server-only"

import { GITHUB_USERNAME } from "@/config/site"
import { getCachedContributions } from "@/lib/github-contributions"

export function getGitHubContributions() {
  return getCachedContributions(GITHUB_USERNAME)
}
