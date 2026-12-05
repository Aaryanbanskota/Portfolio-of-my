import { SITE_INFO } from "@/config/site"
import { markdownResponse } from "@/lib/markdown-response"
import { getBlogPosts } from "@/features/doc/data/documents"
import { USER } from "@/features/portfolio/data/user"

const allPosts = getBlogPosts()

const content = `# ${new URL(SITE_INFO.url).host}

> ${USER.displayName} — ${USER.jobTitle}. ${USER.bio}

## Sections

- [About](${SITE_INFO.url}/about.md): Intro, technical stack, contact details, and social profiles.
- [Experience](${SITE_INFO.url}/experience.md): Internship and software engineering experience.
- [Education](${SITE_INFO.url}/education.md): Academic background in Nepal.
- [Projects](${SITE_INFO.url}/projects.md): Selected software projects including Ghost Console, DataShare Vault, MyDay (PocketDesk v2), NagarContact, Afnocare, and NexStream.
- [Recognition](${SITE_INFO.url}/recognition.md): Hackathon awards and GitHub open-source achievements.
- [Blog](${SITE_INFO.url}/blog.md): All engineering notes and blog posts, newest first.
- [Bookmarks](${SITE_INFO.url}/bookmarks.md): Curated developer articles, books, and references.

## Blog

${allPosts.map((item) => `- [${item.metadata.title}](${SITE_INFO.url}/blog/${item.slug}.md): ${item.metadata.description}`).join("\n")}
`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return markdownResponse(content, { negotiated: true })
}
