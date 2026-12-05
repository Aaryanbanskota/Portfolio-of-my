"use client"

import Link from "next/link"
import { ArrowRightIcon, TerminalIcon } from "lucide-react"
import { motion } from "motion/react"

import { useClickSound } from "@/hooks/soundcn/use-click-sound"
import { Button } from "@/components/ui/button"

export function NotFound() {
  const [click] = useClickSound()

  return (
    <div className="grid min-h-[75svh] place-items-center py-12">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm"
      >
        <div className="mx-auto mb-4 flex size-11 items-center justify-center rounded-xl border border-border bg-muted">
          <TerminalIcon className="size-5 text-muted-foreground" />
        </div>

        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Status // 404
        </p>

        <h1 className="mt-2 font-mono text-6xl font-semibold tracking-tight">
          404
        </h1>

        <p className="mt-3 text-sm/relaxed text-muted-foreground">
          The route you requested could not be found on this server.
        </p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <Button
            variant="default"
            nativeButton={false}
            onClick={() => click()}
            render={
              <Link href="/">
                Back to Home
                <ArrowRightIcon />
              </Link>
            }
          />
          <Button
            variant="outline"
            nativeButton={false}
            onClick={() => click()}
            render={<Link href="/blog">Read Blog</Link>}
          />
        </div>
      </motion.section>
    </div>
  )
}
