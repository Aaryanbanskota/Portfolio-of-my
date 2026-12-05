import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { NextResponse } from "next/server"
import { decodeEmail, decodePhoneNumber } from "@/utils/string"
import sharp from "sharp"
import VCard from "vcard-creator"

import { USER } from "@/features/portfolio/data/user"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

export async function GET() {
  const card = new VCard()

  card
    .addName(USER.lastName, USER.firstName)
    .addPhoneNumber(decodePhoneNumber(USER.phoneNumberB64))
    .addAddress(USER.address)
    .addEmail(decodeEmail(USER.emailB64))
    .addURL(USER.website)
    .addJobtitle(USER.jobTitle)

  const photo = await getVCardPhoto(USER.avatar)
  if (photo) {
    card.addPhoto(photo.image, photo.mime)
  }

  return new NextResponse(card.toString(), {
    status: 200,
    headers: {
      "Content-Type": "text/x-vcard",
      "Content-Disposition": "attachment; filename=aaryan-banskota.vcf",
    },
  })
}

async function getVCardPhoto(avatarPath: string) {
  try {
    let buffer: Buffer
    if (avatarPath.startsWith("/")) {
      const filePath = join(process.cwd(), "public", avatarPath.slice(1))
      buffer = await readFile(filePath)
    } else {
      const res = await fetch(avatarPath)
      if (!res.ok) return null
      buffer = Buffer.from(await res.arrayBuffer())
    }

    if (buffer.length === 0) return null

    const jpegBuffer = await sharp(buffer)
      .resize(256, 256)
      .jpeg({ quality: 90, progressive: true, mozjpeg: true })
      .toBuffer()

    return {
      image: jpegBuffer.toString("base64"),
      mime: "jpeg",
    }
  } catch {
    return null
  }
}
