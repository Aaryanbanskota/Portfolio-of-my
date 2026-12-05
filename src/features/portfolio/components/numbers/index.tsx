import { formatCompactNumber, formatNumber } from "@/utils/format"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Panel } from "@/features/portfolio/components/panel"

const ID = "numbers"

const STATS = [
  { label: "Public repositories", value: 50 },
  { label: "GitHub followers", value: 7 },
  { label: "Years coding", value: 5 },
  { label: "Hackathon 1st place", value: 1 },
]

export function Numbers() {
  return (
    <Panel id={ID}>
      <div className="h-px" />
      <div className="stripe-divider" />
      <div className="screen-line-bottom h-px" />

      <div className="flex items-center justify-center py-4">
        <h2 className="text-center text-sm/none font-medium tracking-wide text-muted-foreground uppercase">
          Growing with the community
        </h2>
      </div>

      <div className="screen-line-bottom h-px" />

      <dl className="grid gap-4 p-4">
        {STATS.map((stat) => (
          <Stat key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </dl>
    </Panel>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="flex flex-1 items-baseline gap-2 text-sm/4 after:flex-1 after:translate-y-0.75 after:border-b after:border-dashed after:border-line">
        {label}
      </dt>
      <dd className="text-sm/4 font-medium tabular-nums">
        <Tooltip>
          <TooltipTrigger render={<data value={value} tabIndex={0} />}>
            {formatCompactNumber(value)}
          </TooltipTrigger>
          <TooltipContent className="tabular-nums">
            {formatNumber(value)}
          </TooltipContent>
        </Tooltip>
      </dd>
    </div>
  )
}
