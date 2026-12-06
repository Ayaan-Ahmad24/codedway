'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * The hero's signature: a field of points carried by slow interfering waves.
 * Where the waves line up the points brighten into the brand lime, and the
 * pointer pushes a ripple through the field. Colours come from CSS tokens.
 *
 * - Pauses off-screen, in background tabs, and from its own pause control.
 * - Reduced motion: one still frame, no loop.
 * - Without scripting the hero still reads; the canvas is decoration only.
 */
export function SignalField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const pausedRef = useRef(false)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d', { alpha: true })
    if (!context) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(motionQuery.matches)

    const styles = getComputedStyle(canvas)
    const accent = styles.getPropertyValue('--color-lime').trim() || 'rgb(200 255 87)'
    const ink = styles.getPropertyValue('--color-night-text').trim() || 'rgb(243 245 241)'

    let width = 0
    let height = 0
    let ratio = 1
    let frame = 0
    let visible = true
    let start = performance.now()
    const pointer = { x: -9999, y: -9999, energy: 0 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const draw = (time: number) => {
      const t = (time - start) / 1000
      context.clearRect(0, 0, width, height)
      const gap = width < 640 ? 22 : 26
      const cols = Math.ceil(width / gap) + 1
      const rows = Math.ceil(height / gap) + 1
      pointer.energy *= 0.96

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const baseX = col * gap
          const baseY = row * gap
          const nx = baseX / width
          const ny = baseY / height

          const wave =
            Math.sin(nx * 6.2 + t * 0.55) * 0.5 +
            Math.sin(ny * 4.1 - t * 0.42 + nx * 2.4) * 0.35 +
            Math.sin((nx + ny) * 9.5 + t * 0.8) * 0.15

          const dx = baseX - pointer.x
          const dy = baseY - pointer.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          const ripple =
            pointer.energy * Math.max(0, 1 - distance / 220) * Math.sin(distance / 18 - t * 7)

          const lift = wave * 7 + ripple * 10
          const x = baseX + Math.cos(wave * 2 + t * 0.3) * 2
          const y = baseY + lift

          const crest = Math.max(0, wave + ripple * 0.6 - 0.45) / 0.55
          const fade = Math.min(1, 0.35 + nx * 1.4) * Math.min(1, (1 - ny) * 1.2 + 0.45)
          const radius = 0.9 + crest * 2.1

          context.globalAlpha = Math.max(0.08, (0.22 + crest * 0.78) * fade)
          context.fillStyle = crest > 0.35 ? accent : ink
          context.beginPath()
          context.arc(x, y, radius, 0, Math.PI * 2)
          context.fill()
        }
      }
      context.globalAlpha = 1
    }

    const loop = (time: number) => {
      if (visible && !pausedRef.current && !document.hidden) {
        draw(time)
      } else {
        start += 16
      }
      frame = requestAnimationFrame(loop)
    }

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.energy = Math.min(1, pointer.energy + 0.12)
    }

    resize()
    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (motionQuery.matches) draw(start + 4000)
    })
    resizeObserver.observe(canvas)

    const intersection = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting)
    })
    intersection.observe(canvas)

    if (motionQuery.matches) {
      draw(start + 4000)
    } else {
      frame = requestAnimationFrame(loop)
      canvas.parentElement?.addEventListener('pointermove', onPointer, { passive: true })
    }

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersection.disconnect()
      canvas.parentElement?.removeEventListener('pointermove', onPointer)
    }
  }, [])

  return (
    <>
      <canvas aria-hidden="true" className="signal-field" ref={canvasRef} />
      {reduced ? null : (
        <button
          aria-pressed={paused}
          className="signal-toggle"
          onClick={() => setPaused((value) => !value)}
          type="button"
        >
          {paused ? 'Play background motion' : 'Pause background motion'}
        </button>
      )}
    </>
  )
}
