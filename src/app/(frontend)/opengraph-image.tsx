import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Codedway — Thoughtful digital products, built with clarity'
export const size = { height: 630, width: 1200 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const logo = await readFile(path.join(process.cwd(), 'public/brand/codedway-mark.svg'), 'utf8')
  const logoSource = `data:image/svg+xml;base64,${Buffer.from(logo).toString('base64')}`

  return new ImageResponse(
    <div style={{ background: '#FAF9F6', color: '#1D2226', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', padding: '72px 80px', width: '100%' }}>
      <div style={{ alignItems: 'center', display: 'flex', fontSize: 30, fontWeight: 800, gap: 18 }}>
        {/* ImageResponse renders this embedded SVG server-side; next/image is not supported here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" height={29} src={logoSource} width={56} />
        Codedway
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 920 }}>
        <div style={{ fontSize: 72, fontWeight: 750, letterSpacing: '-3px', lineHeight: 1.06 }}>
          Complex software, made clear—and built to last.
        </div>
        <div style={{ color: '#60696C', fontSize: 28, lineHeight: 1.4, marginTop: 28 }}>
          Product strategy, experience design, and dependable software engineering.
        </div>
      </div>
    </div>,
    size,
  )
}
