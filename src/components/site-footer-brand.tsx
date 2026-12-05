"use client"

import { useCallback, useState } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import {
  Dimension,
  DimensionExtensionLine,
  DimensionLine,
} from "@/components/dimension"

const VIEWBOX_WIDTH = 1154

const LOGOTYPE_GLYPHS =
  "M33 1H129V33H33ZM1 33H33V257H1ZM129 33H161V257H129ZM33 129H129V161H33ZM225 65H321V97H225ZM321 97H353V257H321ZM225 161H321V193H225ZM193 193H225V225H193ZM225 225H321V257H225ZM385 65H417V257H385ZM417 65H481V97H417ZM481 97H513V129H481ZM545 65H577V161H545ZM673 65H705V225H673ZM577 161H673V193H577ZM577 225H673V257H577ZM769 65H865V97H769ZM865 97H897V257H865ZM769 161H865V193H769ZM737 193H769V225H737ZM769 225H865V257H769ZM929 65H961V257H929ZM961 65H1057V97H961ZM1057 97H1089V257H1057ZM1121 225H1153V257H1121Z"

const LOGOTYPE_OUTLINE =
  "M1 33H33M1 33V65M33 33V65M1 65V97M33 65V97M1 97V129M33 97V129M1 129V161M1 161V193M33 161V193M1 193V225M33 193V225M1 257H33M1 225V257M33 225V257M33 1H65M33 33H65M33 1V33M33 129H65M33 161H65M65 1H97M65 33H97M65 129H97M65 161H97M97 1H129M97 33H129M129 1V33M97 129H129M97 161H129M129 33H161M129 33V65M161 33V65M129 65V97M161 65V97M129 97V129M161 97V129M161 129V161M129 161V193M161 161V193M129 193V225M161 193V225M129 257H161M129 225V257M161 225V257M193 193H225M193 225H225M193 193V225M225 193V225M225 65H257M225 97H257M225 65V97M225 161H257M225 193H257M225 161V193M225 225H257M225 257H257M225 225V257M257 65H289M257 97H289M257 161H289M257 193H289M257 225H289M257 257H289M289 65H321M289 97H321M321 65V97M289 161H321M289 193H321M289 225H321M289 257H321M321 97H353M321 97V129M353 97V129M321 129V161M353 129V161M353 161V193M321 193V225M353 193V225M321 257H353M353 225V257M385 65H417M385 65V97M385 97V129M417 97V129M385 129V161M417 129V161M385 161V193M417 161V193M385 193V225M417 193V225M385 257H417M385 225V257M417 225V257M417 65H449M417 97H449M449 65H481M449 97H481M481 65V97M481 97H513M481 129H513M481 97V129M513 97V129M545 65H577M545 65V97M577 65V97M545 97V129M577 97V129M545 161H577M545 129V161M577 129V161M577 161H609M577 193H609M577 161V193M577 225H609M577 257H609M577 225V257M609 161H641M609 193H641M609 225H641M609 257H641M641 161H673M641 193H673M641 225H673M641 257H673M673 225V257M673 65H705M673 65V97M705 65V97M673 97V129M705 97V129M673 129V161M705 129V161M705 161V193M673 225H705M673 193V225M705 193V225M737 193H769M737 225H769M737 193V225M769 193V225M769 65H801M769 97H801M769 65V97M769 161H801M769 193H801M769 161V193M769 225H801M769 257H801M769 225V257M801 65H833M801 97H833M801 161H833M801 193H833M801 225H833M801 257H833M833 65H865M833 97H865M865 65V97M833 161H865M833 193H865M833 225H865M833 257H865M865 97H897M865 97V129M897 97V129M865 129V161M897 129V161M897 161V193M865 193V225M897 193V225M865 257H897M897 225V257M929 65H961M929 65V97M929 97V129M961 97V129M929 129V161M961 129V161M929 161V193M961 161V193M929 193V225M961 193V225M929 257H961M929 225V257M961 225V257M961 65H993M961 97H993M993 65H1025M993 97H1025M1025 65H1057M1025 97H1057M1057 65V97M1057 97H1089M1057 97V129M1089 97V129M1057 129V161M1089 129V161M1057 161V193M1089 161V193M1057 193V225M1089 193V225M1057 257H1089M1057 225V257M1089 225V257M1121 225H1153M1121 257H1153M1121 225V257M1153 225V257"

export function SiteFooterInteractiveLogotype() {
  const shouldReduceMotion = useReducedMotion()

  const gradientX1Raw = useMotionValue(0.5)
  const gradientX1 = useSpring(
    useTransform(gradientX1Raw, [0, 1], [0, VIEWBOX_WIDTH]),
    {
      stiffness: 150,
      damping: 25,
    }
  )

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return

    const containerRect = event.currentTarget.getBoundingClientRect()
    gradientX1Raw.set(
      (event.clientX - containerRect.left) / containerRect.width
    )
  }

  const handleMouseLeave = () => {
    if (shouldReduceMotion) return
    gradientX1Raw.set(0.5)
  }

  return (
    <>
      <div className="screen-line-top screen-line-bottom after:z-1 after:bg-foreground/15">
        <div
          className="overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex w-full translate-y-[37.5%] items-center justify-center">
            <svg
              className="container size-full"
              viewBox={`0 0 ${VIEWBOX_WIDTH} 258`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <use href="#logotype-glyphs" fill="url(#logotype-hatch)" />
              <use href="#logotype-outline" className="stroke-background" />
              <use href="#logotype-glyphs" fill="url(#logotype-gradient)" />
              <use href="#logotype-outline" className="stroke-foreground/10" />
              <defs>
                <g id="logotype-glyphs">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d={LOGOTYPE_GLYPHS}
                  />
                </g>

                <path
                  id="logotype-outline"
                  d={LOGOTYPE_OUTLINE}
                  strokeWidth="2"
                />

                <pattern
                  id="logotype-hatch"
                  x="1"
                  y="1"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    className="stroke-line"
                    d="M-1 1l2-2M0 8l8-8M7 9l2-2"
                    strokeWidth="1"
                  />
                </pattern>

                <motion.linearGradient
                  id="logotype-gradient"
                  x1={gradientX1}
                  y1="1"
                  x2={VIEWBOX_WIDTH / 2}
                  y2="257"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop
                    offset="0.625"
                    stopColor="var(--foreground)"
                    stopOpacity="0"
                  />
                  <stop offset="1" stopColor="var(--foreground)" />
                </motion.linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 left-1/2 hidden h-px w-[50%] max-w-full -translate-x-1/2 dark:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0) 0%, rgba(228, 228, 231, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
          }}
          aria-hidden
        />
      </div>

      <LogotypeWidthDimension />
    </>
  )
}

function LogotypeWidthDimension() {
  const [width, setWidth] = useState(VIEWBOX_WIDTH)

  const measureRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.borderBoxSize[0].inlineSize))
    })
    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <Dimension ref={measureRef} className="relative container mx-auto h-8">
      <DimensionExtensionLine orientation="vertical" />
      <DimensionLine className="-translate-y-px" orientation="horizontal">
        {width}px
      </DimensionLine>
      <DimensionExtensionLine orientation="vertical" />
    </Dimension>
  )
}
