'use client'

import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'

/** Tilts toward the pointer in 3D and moves a light across the surface. Transform and custom properties only. */
export function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--tilt-x', `${(0.5 - py) * 6}deg`)
        element.style.setProperty('--tilt-y', `${(px - 0.5) * 8}deg`)
        element.style.setProperty('--light-x', `${px * 100}%`)
        element.style.setProperty('--light-y', `${py * 100}%`)
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(frame)
      element.style.setProperty('--tilt-x', '0deg')
      element.style.setProperty('--tilt-y', '0deg')
    }

    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div className={`tilt-card ${className}`.trim()} ref={ref}>
      {children}
    </div>
  )
}
