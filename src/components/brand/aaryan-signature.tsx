"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"

import { penScratchSound } from "@/lib/soundcn/pen-scratch"
import { cn } from "@/lib/utils"
import { useSound } from "@/hooks/soundcn/use-sound"

const SIGNATURE_PATH =
  "M14 48 C18 30 28 8 34 8 C39 8 42 36 46 46 M21 31 C29 29 39 27 48 26 M58 34 C54 34 50 38 51 43 C52 47 58 46 62 39 C64 35 63 44 67 45 C71 45 75 34 78 29 C79 34 79 42 82 44 C86 45 90 36 93 29 L96 45 C100 37 104 31 109 32 C112 33 111 43 115 44 C119 45 123 36 127 31 C129 36 130 43 134 44 C140 44 146 31 154 27 C157 25 162 29 162 35 C162 42 154 47 148 45 M164 36 C174 34 190 31 206 30"

export function AaryanSignature({
  className,
  ...props
}: React.ComponentProps<"button">) {
  const ref = useRef<HTMLButtonElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const shouldReduceMotion = useReducedMotion()
  const [playPenScratch] = useSound(penScratchSound, { volume: 0.35 })

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => {
        playPenScratch()
      }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      className={cn(
        "group relative inline-flex cursor-pointer items-center text-left focus-visible:outline-none",
        className
      )}
      aria-label="Aaryan Banskota signature"
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      <svg
        viewBox="0 0 220 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-11 w-auto overflow-visible"
        aria-hidden
      >
        <motion.path
          d={SIGNATURE_PATH}
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0.2 }}
          animate={
            isInView
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: shouldReduceMotion ? 1 : 0, opacity: 0.2 }
          }
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </motion.button>
  )
}
