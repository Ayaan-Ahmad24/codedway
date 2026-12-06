/**
 * Draws the face of each product layer onto a canvas, used as a texture in
 * the 3D layers scene. Every colour comes from the site's CSS tokens.
 */

export type LayerKind = 'plan' | 'design' | 'code' | 'ship'

export interface Palette {
  readonly lime: string
  readonly ivory: string
  readonly stone: string
  readonly charcoal: string
  readonly slate: string
  readonly night: string
  readonly nightRaised: string
  readonly nightText: string
  readonly nightMuted: string
  readonly font: string
}

export function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement)
  const token = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback
  return {
    lime: token('--color-lime', '#c8ff57'),
    ivory: token('--color-ivory', '#faf9f6'),
    stone: token('--color-stone', '#f0f0ec'),
    charcoal: token('--color-charcoal', '#1d2226'),
    slate: token('--color-slate', '#60696c'),
    night: token('--color-night', '#070909'),
    nightRaised: token('--color-night-raised', '#15191b'),
    nightText: token('--color-night-text', '#f3f5f1'),
    nightMuted: token('--color-night-muted', '#9aa5a1'),
    font: getComputedStyle(document.body).fontFamily || 'sans-serif',
  }
}

export const LAYER_WIDTH = 1280
export const LAYER_HEIGHT = 800

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

function plan(ctx: CanvasRenderingContext2D, c: Palette) {
  ctx.fillStyle = c.stone
  ctx.fillRect(0, 0, LAYER_WIDTH, LAYER_HEIGHT)
  ctx.strokeStyle = c.slate
  ctx.lineWidth = 3
  ctx.setLineDash([14, 10])
  const boxes: [number, number, number, number, string][] = [
    [70, 60, 1140, 80, 'Navigation'],
    [70, 180, 680, 300, 'Booking form'],
    [790, 180, 420, 140, 'Next slot'],
    [790, 340, 420, 140, 'Reminders'],
    [70, 520, 360, 210, 'Doctor list'],
    [460, 520, 360, 210, 'Clinic map'],
    [850, 520, 360, 210, 'Payments'],
  ]
  ctx.font = `600 30px ${c.font}`
  for (const [x, y, w, h, label] of boxes) {
    rounded(ctx, x, y, w, h, 18)
    ctx.stroke()
    ctx.fillStyle = c.slate
    ctx.fillText(label, x + 24, y + 48)
  }
  ctx.setLineDash([])
}

function design(ctx: CanvasRenderingContext2D, c: Palette) {
  ctx.fillStyle = c.ivory
  ctx.fillRect(0, 0, LAYER_WIDTH, LAYER_HEIGHT)
  ctx.fillStyle = c.charcoal
  ctx.font = `700 34px ${c.font}`
  ctx.fillText('Clinic', 80, 112)
  ctx.font = `500 26px ${c.font}`
  ctx.fillStyle = c.slate
  ctx.fillText('Doctors', 820, 108)
  ctx.fillText('Visits', 960, 108)
  ctx.fillStyle = c.charcoal
  ctx.font = `800 84px ${c.font}`
  ctx.fillText('Book a visit', 80, 300)
  ctx.fillText('in a minute.', 80, 390)
  ctx.fillStyle = c.lime
  rounded(ctx, 80, 450, 300, 84, 42)
  ctx.fill()
  ctx.fillStyle = c.charcoal
  ctx.font = `700 30px ${c.font}`
  ctx.fillText('Choose a time', 120, 502)
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i === 1 ? c.charcoal : c.stone
    rounded(ctx, 800, 200 + i * 170, 400, 140, 24)
    ctx.fill()
    ctx.fillStyle = i === 1 ? c.lime : c.charcoal
    ctx.font = `700 30px ${c.font}`
    ctx.fillText(['9:30 am', '11:00 am', '2:15 pm'][i] ?? '', 840, 262 + i * 170)
    ctx.fillStyle = i === 1 ? c.nightMuted : c.slate
    ctx.font = `500 24px ${c.font}`
    ctx.fillText('General check-up', 840, 302 + i * 170)
  }
}

function code(ctx: CanvasRenderingContext2D, c: Palette) {
  ctx.fillStyle = c.nightRaised
  ctx.fillRect(0, 0, LAYER_WIDTH, LAYER_HEIGHT)
  const lines: [string, string][] = [
    ['export async function bookVisit(input: Booking) {', c.nightText],
    ['  const slot = await slots.reserve(input.slotId)', c.nightText],
    ['  if (!slot) throw new SlotTaken(input.slotId)', c.nightMuted],
    ['', c.nightText],
    ['  const visit = await db.visit.create({', c.nightText],
    ['    data: { ...input, status: "confirmed" },', c.lime],
    ['  })', c.nightText],
    ['', c.nightText],
    ['  await reminders.schedule(visit, { before: "24h" })', c.nightText],
    ['  return visit', c.lime],
    ['}', c.nightText],
  ]
  ctx.font = `500 32px ui-monospace, SFMono-Regular, Menlo, monospace`
  lines.forEach(([text, colour], index) => {
    ctx.fillStyle = c.nightMuted
    ctx.fillText(String(index + 1).padStart(2, ' '), 60, 120 + index * 56)
    ctx.fillStyle = colour
    ctx.fillText(text, 140, 120 + index * 56)
  })
}

function ship(ctx: CanvasRenderingContext2D, c: Palette) {
  ctx.fillStyle = c.night
  ctx.fillRect(0, 0, LAYER_WIDTH, LAYER_HEIGHT)
  ctx.fillStyle = c.lime
  ctx.beginPath()
  ctx.arc(96, 104, 12, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = c.nightText
  ctx.font = `700 34px ${c.font}`
  ctx.fillText('Live', 124, 116)
  ctx.fillStyle = c.nightMuted
  ctx.font = `500 26px ${c.font}`
  ctx.fillText('Bookings this week', 80, 200)

  // A smooth line chart drawn from a fixed curve.
  const points = Array.from({ length: 12 }, (_, i) => {
    const x = 80 + i * 100
    const y = 600 - (Math.sin(i * 0.7) * 60 + i * 26 + 40)
    return [x, y] as const
  })
  ctx.strokeStyle = c.lime
  ctx.lineWidth = 7
  ctx.lineJoin = 'round'
  ctx.beginPath()
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  ctx.stroke()
  ctx.globalAlpha = 0.14
  ctx.fillStyle = c.lime
  ctx.lineTo(1180, 700)
  ctx.lineTo(80, 700)
  ctx.closePath()
  ctx.fill()
  ctx.globalAlpha = 1
  ctx.strokeStyle = c.nightMuted
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(80, 700)
  ctx.lineTo(1200, 700)
  ctx.stroke()
}

const painters: Record<LayerKind, (ctx: CanvasRenderingContext2D, c: Palette) => void> = { code, design, plan, ship }

export function paintLayer(kind: LayerKind, palette: Palette) {
  const canvas = document.createElement('canvas')
  canvas.width = LAYER_WIDTH
  canvas.height = LAYER_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  rounded(ctx, 0, 0, LAYER_WIDTH, LAYER_HEIGHT, 44)
  ctx.clip()
  painters[kind](ctx, palette)
  return canvas
}
