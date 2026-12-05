# AI agent guidelines for aaryanbanskota.pages.dev

Next.js 16 (App Router) portfolio and MDX blog for Aaryan Banskota.

**Stack**: TypeScript, React 19, Tailwind CSS v4, shadcn/ui (`@base-ui/react`), Motion, MDX, Vitest, pnpm.

## Project structure

- `src/app/`: App Router pages, layouts, OG routes, RSS, vCard, and `(llms)` markdown endpoints
- `src/components/`: Shared UI primitives, brand (`AB` marks, signature, 3D emblem), layout header/footer, command menu
- `src/features/portfolio/`: Portfolio sections and data (`user.ts`, `projects.tsx`, `experiences.tsx`, `education.ts`, `tech-stack.tsx`, `awards.tsx`, `social-links.ts`)
- `src/features/blog/` & `src/features/doc/`: Blog rendering and MDX content (`src/features/doc/content/blog/`)
- `src/features/bookmark/`: Curated developer bookmarks
- `src/config/`: Site configuration (`site.ts`) and JSON-LD schema (`json-ld.ts`)
- `src/lib/` & `src/hooks/`: Synthesized Web Audio UI sounds, GitHub contributions fetcher, fonts, phone formatting, utilities

## Commands

```bash
pnpm dev          # Dev server
pnpm build        # Production build
pnpm test:run     # Run Vitest suite
pnpm lint         # ESLint
pnpm check-types  # TypeScript check
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
