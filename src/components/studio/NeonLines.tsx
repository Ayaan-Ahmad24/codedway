'use client'

import { useEffect, useRef } from 'react'

/**
 * Thin lime lines drifting across a dark band, each carrying a bright pulse
 * that travels along it like a signal. Decorative and behind the content;
 * pauses offscreen, holds a still frame for reduced motion.
 */
export function NeonLines({ count = 7 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    // Normalise the lime token to hex so gradients can fade it.
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-lime').trim() || '#c8ff57'
    const hex = String(ctx.fillStyle).replace('#', '')
    const rgb = [0, 2, 4].map((offset) => parseInt(hex.slice(offset, offset + 2), 16)).join(' ')
    const lime = (alpha: number) => `rgb(${rgb} / ${alpha})`

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lines = Array.from({ length: count }, (_, index) => ({
      amplitude: 0.05 + ((index * 37) % 7) / 70,
      frequency: 1.2 + ((index * 53) % 5) * 0.35,
      offset: (index + 0.5) / count,
      phase: index * 1.7,
      pulse: (index * 0.37) % 1,
      speed: 0.05 + ((index * 29) % 6) * 0.012,
    }))

    let width = 0
    let height = 0
    let visible = false
    let frame = 0
    let last = performance.now()

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const pointAt = (line: (typeof lines)[number], u: number, time: number) => {
      const x = u * width
      const wave =
        Math.sin(u * Math.PI * line.frequency + line.phase + time * 0.25) * line.amplitude +
        Math.sin(u * Math.PI * 3.1 + line.phase * 0.6 - time * 0.18) * line.amplitude * 0.35
      return [x, (line.offset + wave) * height] as const
    }

    const trace = (line: (typeof lines)[number], from: number, to: number, time: number) => {
      ctx.beginPath()
      const steps = Math.max(2, Math.ceil(((to - from) * width) / 14))
      for (let i = 0; i <= steps; i++) {
        const [x, y] = pointAt(line, from + ((to - from) * i) / steps, time)
        if (i) ctx.lineTo(x, y)
        else ctx.moveTo(x, y)
      }
    }

    const draw = (time: number, dt: number) => {
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'
      for (const line of lines) {
        trace(line, 0, 1, time)
        ctx.strokeStyle = lime(0.07)
        ctx.lineWidth = 1
        ctx.stroke()

        line.pulse = (line.pulse + dt * line.speed) % 1.3
        const head = line.pulse
        const tail = Math.max(0, head - 0.22)
        if (head <= 0 || tail >= 1) continue
        const end = Math.min(1, head)
        const [x0] = pointAt(line, tail, time)
        const [x1] = pointAt(line, end, time)
        const gradient = ctx.createLinearGradient(x0, 0, x1, 0)
        gradient.addColorStop(0, lime(0))
        gradient.addColorStop(1, lime(0.95))
        trace(line, tail, end, time)
        ctx.strokeStyle = gradient
        ctx.lineWidth = 7
        ctx.globalAlpha = 0.18
        ctx.stroke()
        ctx.lineWidth = 1.6
        ctx.globalAlpha = 1
        ctx.stroke()
      }
      ctx.globalCompositeOperation = 'source-over'
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (visible && !document.hidden) draw(now / 1000, dt)
    }

    const sizer = new ResizeObserver(() => {
      resize()
      if (reduced) draw(0, 0)
    })
    sizer.observe(canvas)
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting)
    })
    observer.observe(canvas)
    if (!reduced) frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      sizer.disconnect()
      observer.disconnect()
    }
  }, [count])

  return <canvas aria-hidden="true" className="neon-lines" ref={canvasRef} />
}
