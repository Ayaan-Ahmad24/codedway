'use client'

import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'

/** A soft lime light that follows the pointer across the section. */
export function Spotlight({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
        element.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
      })
    }
    element.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className={`spotlight ${className}`.trim()} ref={ref}>
      {children}
    </div>
  )
}
