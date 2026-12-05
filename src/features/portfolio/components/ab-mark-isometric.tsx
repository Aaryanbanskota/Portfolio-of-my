"use client"

import { useEffect, useId, useRef } from "react"
import type { Transition } from "motion/react"
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import { metalClickSound } from "@/lib/soundcn/metal-click"
import { useSound } from "@/hooks/soundcn/use-sound"

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
}

const ISOMETRIC_ANGLE = Math.PI / 6
const ANGLE_RADIUS = 72
const ANGLE_VERTEX = { x: 512.0, y: 177.0 }
const ANGLE_START = { x: ANGLE_VERTEX.x + ANGLE_RADIUS, y: ANGLE_VERTEX.y }
const ANGLE_END = {
  x: ANGLE_VERTEX.x + ANGLE_RADIUS * Math.cos(ISOMETRIC_ANGLE),
  y: ANGLE_VERTEX.y + ANGLE_RADIUS * Math.sin(ISOMETRIC_ANGLE),
}
const ANGLE_LABEL = {
  x: ANGLE_VERTEX.x + (ANGLE_RADIUS + 18) * Math.cos(ISOMETRIC_ANGLE / 2),
  y: ANGLE_VERTEX.y + (ANGLE_RADIUS + 18) * Math.sin(ISOMETRIC_ANGLE / 2),
}
const ANGLE_ARROW = "M0 0 8-3v6Z"

const FACE_A =
  "M247.00 24.00 L364.78 92.00 L158.67 211.00 L129.22 194.00 L217.56 143.00 L158.67 109.00 L70.33 160.00 L40.89 143.00 ZM247.00 58.00 L305.89 92.00 L247.00 126.00 L188.11 92.00 Z"
const FACE_B =
  "M394.22 109.00 L512.00 177.00 L423.67 228.00 L408.95 219.50 L379.50 236.50 L394.22 245.00 L305.89 296.00 L188.11 228.00 ZM394.22 143.00 L453.11 177.00 L400.11 207.60 L341.22 173.60 ZM300.00 197.40 L358.89 231.40 L305.89 262.00 L247.00 228.00 Z"

const WALLS_NORMAL = [
  "M364.78 92.00 L158.67 211.00 L158.67 243.00 L364.78 124.00 Z",
  "M158.67 211.00 L129.22 194.00 L129.22 226.00 L158.67 243.00 Z",
  "M217.56 143.00 L158.67 109.00 L158.67 141.00 L217.56 175.00 Z",
  "M158.67 109.00 L70.33 160.00 L70.33 192.00 L158.67 141.00 Z",
  "M70.33 160.00 L40.89 143.00 L40.89 175.00 L70.33 192.00 Z",
  "M247.00 58.00 L305.89 92.00 L305.89 124.00 L247.00 90.00 Z",
  "M188.11 92.00 L247.00 58.00 L247.00 90.00 L188.11 124.00 Z",
  "M512.00 177.00 L423.67 228.00 L423.67 260.00 L512.00 209.00 Z",
  "M423.67 228.00 L408.95 219.50 L408.95 251.50 L423.67 260.00 Z",
  "M408.95 219.50 L379.50 236.50 L379.50 268.50 L408.95 251.50 Z",
  "M394.22 245.00 L305.89 296.00 L305.89 328.00 L394.22 277.00 Z",
  "M305.89 296.00 L188.11 228.00 L188.11 260.00 L305.89 328.00 Z",
  "M394.22 143.00 L453.11 177.00 L453.11 209.00 L394.22 175.00 Z",
  "M341.22 173.60 L394.22 143.00 L394.22 175.00 L341.22 205.60 Z",
  "M300.00 197.40 L358.89 231.40 L358.89 263.40 L300.00 229.40 Z",
  "M247.00 228.00 L300.00 197.40 L300.00 229.40 L247.00 260.00 Z",
]

const WALLS_PRESSED = [
  "M364.78 108.00 L158.67 227.00 L158.67 243.00 L364.78 124.00 Z",
  "M158.67 227.00 L129.22 210.00 L129.22 226.00 L158.67 243.00 Z",
  "M217.56 159.00 L158.67 125.00 L158.67 141.00 L217.56 175.00 Z",
  "M158.67 125.00 L70.33 176.00 L70.33 192.00 L158.67 141.00 Z",
  "M70.33 176.00 L40.89 159.00 L40.89 175.00 L70.33 192.00 Z",
  "M247.00 74.00 L305.89 108.00 L305.89 124.00 L247.00 90.00 Z",
  "M188.11 108.00 L247.00 74.00 L247.00 90.00 L188.11 124.00 Z",
  "M512.00 193.00 L423.67 244.00 L423.67 260.00 L512.00 209.00 Z",
  "M423.67 244.00 L408.95 235.50 L408.95 251.50 L423.67 260.00 Z",
  "M408.95 235.50 L379.50 252.50 L379.50 268.50 L408.95 251.50 Z",
  "M394.22 261.00 L305.89 312.00 L305.89 328.00 L394.22 277.00 Z",
  "M305.89 312.00 L188.11 244.00 L188.11 260.00 L305.89 328.00 Z",
  "M394.22 159.00 L453.11 193.00 L453.11 209.00 L394.22 175.00 Z",
  "M341.22 189.60 L394.22 159.00 L394.22 175.00 L341.22 205.60 Z",
  "M300.00 213.40 L358.89 247.40 L358.89 263.40 L300.00 229.40 Z",
  "M247.00 244.00 L300.00 213.40 L300.00 229.40 L247.00 260.00 Z",
]

const STROKE_NORMAL =
  "M247.00 24.00 L364.78 92.00 L158.67 211.00 L129.22 194.00 L217.56 143.00 L158.67 109.00 L70.33 160.00 L40.89 143.00 ZM247.00 58.00 L305.89 92.00 L247.00 126.00 L188.11 92.00 ZM394.22 109.00 L512.00 177.00 L423.67 228.00 L408.95 219.50 L379.50 236.50 L394.22 245.00 L305.89 296.00 L188.11 228.00 ZM394.22 143.00 L453.11 177.00 L400.11 207.60 L341.22 173.60 ZM300.00 197.40 L358.89 231.40 L305.89 262.00 L247.00 228.00 ZM364.78 124.00 L158.67 243.00M364.78 92.00 L364.78 124.00M158.67 211.00 L158.67 243.00M158.67 243.00 L129.22 226.00M158.67 211.00 L158.67 243.00M129.22 194.00 L129.22 226.00M217.56 175.00 L158.67 141.00M217.56 143.00 L217.56 175.00M158.67 109.00 L158.67 141.00M158.67 141.00 L70.33 192.00M158.67 109.00 L158.67 141.00M70.33 160.00 L70.33 192.00M70.33 192.00 L40.89 175.00M70.33 160.00 L70.33 192.00M40.89 143.00 L40.89 175.00M247.00 90.00 L305.89 124.00M247.00 58.00 L247.00 90.00M305.89 92.00 L305.89 124.00M188.11 124.00 L247.00 90.00M188.11 92.00 L188.11 124.00M247.00 58.00 L247.00 90.00M512.00 209.00 L423.67 260.00M512.00 177.00 L512.00 209.00M423.67 228.00 L423.67 260.00M423.67 260.00 L408.95 251.50M423.67 228.00 L423.67 260.00M408.95 219.50 L408.95 251.50M408.95 251.50 L379.50 268.50M408.95 219.50 L408.95 251.50M379.50 236.50 L379.50 268.50M394.22 277.00 L305.89 328.00M394.22 245.00 L394.22 277.00M305.89 296.00 L305.89 328.00M305.89 328.00 L188.11 260.00M305.89 296.00 L305.89 328.00M188.11 228.00 L188.11 260.00M394.22 175.00 L453.11 209.00M394.22 143.00 L394.22 175.00M453.11 177.00 L453.11 209.00M341.22 205.60 L394.22 175.00M341.22 173.60 L341.22 205.60M394.22 143.00 L394.22 175.00M300.00 229.40 L358.89 263.40M300.00 197.40 L300.00 229.40M358.89 231.40 L358.89 263.40M247.00 260.00 L300.00 229.40M247.00 228.00 L247.00 260.00M300.00 197.40 L300.00 229.40"

const STROKE_PRESSED =
  "M247.00 40.00 L364.78 108.00 L158.67 227.00 L129.22 210.00 L217.56 159.00 L158.67 125.00 L70.33 176.00 L40.89 159.00 ZM247.00 74.00 L305.89 108.00 L247.00 142.00 L188.11 108.00 ZM394.22 125.00 L512.00 193.00 L423.67 244.00 L408.95 235.50 L379.50 252.50 L394.22 261.00 L305.89 312.00 L188.11 244.00 ZM394.22 159.00 L453.11 193.00 L400.11 223.60 L341.22 189.60 ZM300.00 213.40 L358.89 247.40 L305.89 278.00 L247.00 244.00 ZM364.78 124.00 L158.67 243.00M364.78 108.00 L364.78 124.00M158.67 227.00 L158.67 243.00M158.67 243.00 L129.22 226.00M158.67 227.00 L158.67 243.00M129.22 210.00 L129.22 226.00M217.56 175.00 L158.67 141.00M217.56 159.00 L217.56 175.00M158.67 125.00 L158.67 141.00M158.67 141.00 L70.33 192.00M158.67 125.00 L158.67 141.00M70.33 176.00 L70.33 192.00M70.33 192.00 L40.89 175.00M70.33 176.00 L70.33 192.00M40.89 159.00 L40.89 175.00M247.00 90.00 L305.89 124.00M247.00 74.00 L247.00 90.00M305.89 108.00 L305.89 124.00M188.11 124.00 L247.00 90.00M188.11 108.00 L188.11 124.00M247.00 74.00 L247.00 90.00M512.00 209.00 L423.67 260.00M512.00 193.00 L512.00 209.00M423.67 244.00 L423.67 260.00M423.67 260.00 L408.95 251.50M423.67 244.00 L423.67 260.00M408.95 235.50 L408.95 251.50M408.95 251.50 L379.50 268.50M408.95 235.50 L408.95 251.50M379.50 252.50 L379.50 268.50M394.22 277.00 L305.89 328.00M394.22 261.00 L394.22 277.00M305.89 312.00 L305.89 328.00M305.89 328.00 L188.11 260.00M305.89 312.00 L305.89 328.00M188.11 244.00 L188.11 260.00M394.22 175.00 L453.11 209.00M394.22 159.00 L394.22 175.00M453.11 193.00 L453.11 209.00M341.22 205.60 L394.22 175.00M341.22 189.60 L341.22 205.60M394.22 159.00 L394.22 175.00M300.00 229.40 L358.89 263.40M300.00 213.40 L300.00 229.40M358.89 247.40 L358.89 263.40M247.00 260.00 L300.00 229.40M247.00 244.00 L247.00 260.00M300.00 213.40 L300.00 229.40"

export function AbMarkIsometric() {
  const id = useId()
  const ids = {
    facePattern: `ab-face-pattern-${id}`,
    faceFill: `ab-face-fill-${id}`,
    stroke: `ab-stroke-${id}`,
    radialGradient: `ab-radial-gradient-${id}`,
  }

  const ref = useRef<SVGSVGElement>(null)
  const [play] = useSound(metalClickSound)

  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(ref, { margin: "80px" })

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const cx = useSpring(useTransform(mouseX, [0, 1], [0, 556]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  const cy = useSpring(useTransform(mouseY, [0, 1], [0, 354]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  useEffect(() => {
    if (shouldReduceMotion || !isInView) {
      return
    }

    if (window.matchMedia("(hover: none)").matches) {
      return
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [shouldReduceMotion, isInView, mouseX, mouseY])

  return (
    <motion.svg
      ref={ref}
      className="h-auto w-full touch-manipulation overflow-visible [--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [--stroke:color-mix(in_oklab,var(--foreground)_16%,var(--background))]"
      viewBox="0 0 556 354"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      initial="normal"
      whileTap="pressed"
      onTap={() => play()}
    >
      <defs>
        <pattern
          id={ids.facePattern}
          x="0"
          y="0"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2 -2M0 10l10 -10M9 11l2 -2"
            stroke="var(--pattern)"
            strokeWidth="1"
          />
        </pattern>

        <motion.g
          id={ids.faceFill}
          variants={{
            normal: { y: 0 },
            pressed: { y: 16 },
          }}
          transition={transition}
        >
          <path d={FACE_A} fillRule="evenodd" clipRule="evenodd" />
          <path d={FACE_B} fillRule="evenodd" clipRule="evenodd" />
        </motion.g>

        <motion.path
          id={ids.stroke}
          variants={{
            normal: { d: STROKE_NORMAL },
            pressed: { d: STROKE_PRESSED },
          }}
          transition={transition}
        />

        <motion.radialGradient
          id={ids.radialGradient}
          cx={cx}
          cy={cy}
          r="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            className="dark:[stop-color:#fff]"
            stopColor="var(--color-zinc-700)"
          />
          <stop
            className="dark:[stop-color:var(--color-zinc-600)]"
            offset="1"
            stopColor="var(--color-zinc-400)"
            stopOpacity="0"
          />
        </motion.radialGradient>
      </defs>

      <g className="stroke-line" strokeWidth="1" strokeDasharray="4 2">
        <path d="M-477.55 756.57L1254.51 -243.41" />
        <path d="M977.37 788.58L-754.67 -211.42" />
        <path d="M1143.65 692.58L-588.39 -307.42" />
      </g>

      <g className="fill-background" fillRule="evenodd" clipRule="evenodd">
        {WALLS_NORMAL.map((normalPath, i) => (
          <motion.path
            key={i}
            variants={{
              normal: { d: normalPath },
              pressed: { d: WALLS_PRESSED[i] },
            }}
            transition={transition}
          />
        ))}
      </g>

      <use href={`#${ids.faceFill}`} className="fill-background" />
      <use href={`#${ids.faceFill}`} fill={`url(#${ids.facePattern})`} />

      <use href={`#${ids.stroke}`} stroke="var(--stroke)" />
      <use href={`#${ids.stroke}`} stroke={`url(#${ids.radialGradient})`} />

      <g
        className="pointer-events-none text-dimension max-sm:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      >
        <path
          d={`M${ANGLE_VERTEX.x} ${ANGLE_VERTEX.y}H${ANGLE_START.x + 12}`}
        />
        <path
          d={`M${ANGLE_START.x} ${ANGLE_START.y}A${ANGLE_RADIUS} ${ANGLE_RADIUS} 0 0 1 ${ANGLE_END.x} ${ANGLE_END.y}`}
        />
        <path
          className="fill-background"
          d={ANGLE_ARROW}
          transform={`translate(${ANGLE_START.x} ${ANGLE_START.y}) rotate(90)`}
        />
        <path
          className="fill-background"
          d={ANGLE_ARROW}
          transform={`translate(${ANGLE_END.x} ${ANGLE_END.y}) rotate(-60)`}
        />
        <text
          className="fill-dimension-foreground font-mono select-none"
          x={ANGLE_LABEL.x}
          y={ANGLE_LABEL.y}
          stroke="none"
          fontSize="12"
          textAnchor="middle"
          dominantBaseline="central"
        >
          30°
        </text>
      </g>
    </motion.svg>
  )
}
