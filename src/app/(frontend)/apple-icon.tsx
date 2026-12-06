import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const size = { height: 180, width: 180 }
export const contentType = 'image/png'

export default async function AppleIcon() {
  const icon = await readFile(path.join(process.cwd(), 'src/app/(frontend)/icon.svg'), 'utf8')
  const source = `data:image/svg+xml;base64,${Buffer.from(icon).toString('base64')}`

  return new ImageResponse(
    // ImageResponse renders this embedded SVG server-side; next/image is not supported here.
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" height={180} src={source} width={180} />,
    size,
  )
}
