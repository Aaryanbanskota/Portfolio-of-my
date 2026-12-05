import { BookmarkCategory, type Bookmark } from "./types"

export const BOOKMARKS: Bookmark[] = [
  {
    title: "Local-First Software: You Own Your Data, in spite of the Cloud",
    url: "https://www.inkandswitch.com/local-first/",
    author: "Ink & Switch",
    category: BookmarkCategory.ARTICLE,
    bookmarkedAt: "2026-02-10",
  },
  {
    title: "The Rust Programming Language",
    url: "https://doc.rust-lang.org/book/",
    author: "Steve Klabnik & Carol Nichols",
    category: BookmarkCategory.BOOK,
    bookmarkedAt: "2026-01-24",
  },
  {
    title: "Next.js App Router Documentation",
    url: "https://nextjs.org/docs/app",
    author: "Vercel",
    category: BookmarkCategory.REFERENCE,
    bookmarkedAt: "2026-01-12",
  },
  {
    title: "Flutter Architecture & Best Practices",
    url: "https://docs.flutter.dev/app-architecture",
    author: "Flutter Team",
    category: BookmarkCategory.REFERENCE,
    bookmarkedAt: "2025-12-18",
  },
  {
    title: "FastAPI Documentation & Concurrency Guide",
    url: "https://fastapi.tiangolo.com/",
    author: "Sebastián Ramírez",
    category: BookmarkCategory.REFERENCE,
    bookmarkedAt: "2025-11-30",
  },
  {
    title: "Supabase Local-First & Postgres Guides",
    url: "https://supabase.com/docs",
    author: "Supabase",
    category: BookmarkCategory.REFERENCE,
    bookmarkedAt: "2025-11-15",
  },
  {
    title: "Dexie.js — Minimalistic Wrapper for IndexedDB",
    url: "https://dexie.org/",
    author: "David Fahlander",
    category: BookmarkCategory.SOFTWARE,
    bookmarkedAt: "2025-10-20",
  },
  {
    title: "Web Cryptography API (SubtleCrypto)",
    url: "https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto",
    author: "MDN Web Docs",
    category: BookmarkCategory.REFERENCE,
    bookmarkedAt: "2025-10-08",
  },
  {
    title: "shadcn/ui — Accessible Component Primitives",
    url: "https://ui.shadcn.com",
    author: "shadcn",
    category: BookmarkCategory.UI_LIBRARY,
    bookmarkedAt: "2025-09-22",
  },
  {
    title: "7 Principles of Rich Web Applications",
    url: "https://rauchg.com/2014/7-principles-of-rich-web-applications",
    author: "Guillermo Rauch",
    category: BookmarkCategory.ARTICLE,
    bookmarkedAt: "2025-09-05",
  },
]
