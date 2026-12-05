"use client"

import { ProgressProvider } from "@bprogress/next/app"
import { Provider as JotaiProvider } from "jotai"
import { ThemeProvider } from "next-themes"

import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"
import { GitHubFaviconSync } from "@/components/github-favicon-sync"
import { KeyboardShortcuts } from "@/components/keyboard-shortcuts"
import { SmoothHashScroll } from "@/components/smooth-hash-scroll"
import { USER } from "@/features/portfolio/data/user"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <JotaiProvider>
      <ThemeProvider
        enableSystem
        disableTransitionOnChange
        enableColorScheme
        storageKey="theme"
        defaultTheme="system"
        attribute="class"
      >
        <ProgressProvider
          color="var(--foreground)"
          height="2px"
          delay={500}
          options={{ showSpinner: false }}
        >
          <TooltipProvider>{children}</TooltipProvider>

          <KeyboardShortcuts />
          <GitHubFaviconSync src={USER.avatar} />
          <SmoothHashScroll />
        </ProgressProvider>

        <Toaster />
      </ThemeProvider>
    </JotaiProvider>
  )
}
