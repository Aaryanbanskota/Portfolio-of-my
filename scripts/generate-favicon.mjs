import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import sharp from "sharp"

const GITHUB_AVATAR_URL =
  "https://avatars.githubusercontent.com/Aaryanbanskota?s=256"
const FALLBACK_AVATAR_PATH = join(process.cwd(), "public/images/avatar.jpg")

async function getAvatarBuffer() {
  try {
    const res = await fetch(GITHUB_AVATAR_URL, {
      signal: AbortSignal.timeout(5000),
    })
    if (res.ok) {
      const arrayBuffer = await res.arrayBuffer()
      if (arrayBuffer.byteLength > 0) {
        return Buffer.from(arrayBuffer)
      }
    }
  } catch {
    // Fall back to bundled avatar when offline.
  }

  if (existsSync(FALLBACK_AVATAR_PATH)) {
    return readFileSync(FALLBACK_AVATAR_PATH)
  }

  return null
}

function createCircleMaskSvg(size) {
  const r = size / 2
  return Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><circle cx="${r}" cy="${r}" r="${r}" fill="#ffffff"/></svg>`
  )
}

export async function generateCircularFavicons() {
  const input = await getAvatarBuffer()
  if (!input) return

  const outputs = [
    { path: join(process.cwd(), "public/favicon.png"), size: 64 },
    { path: join(process.cwd(), "public/apple-touch-icon.png"), size: 180 },
  ]

  for (const { path, size } of outputs) {
    const mask = createCircleMaskSvg(size)
    await sharp(input)
      .resize(size, size, { fit: "cover" })
      .ensureAlpha()
      .composite([{ input: mask, blend: "dest-in" }])
      .png()
      .toFile(path)
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await generateCircularFavicons()
}
