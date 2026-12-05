import { spawnSync } from "node:child_process"
import { cpSync, existsSync, rmSync } from "node:fs"
import { join } from "node:path"

import { generateCircularFavicons } from "./generate-favicon.mjs"

await generateCircularFavicons()

const nextBin = join(
  process.cwd(),
  "node_modules",
  ".bin",
  process.platform === "win32" ? "next.cmd" : "next"
)

const result = spawnSync(nextBin, ["build"], {
  stdio: "inherit",
  env: process.env,
})

if (result.status !== 0) {
  process.exit(result.status ?? 1)
}

const isStaticExport =
  process.env.CF_PAGES === "1" || process.env.STATIC_EXPORT === "1"

if (isStaticExport && existsSync("out")) {
  rmSync("dist", { recursive: true, force: true })
  cpSync("out", "dist", { recursive: true })
}
