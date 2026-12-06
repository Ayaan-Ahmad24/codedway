'use client'

import type { HTMLAttributes } from 'react'
import { useEffect, useRef } from 'react'

export function StaggerReveal({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    element.dataset.motion = 'waiting'

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        element.dataset.motion = 'visible'
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      {...props}
      ref={elementRef}
      className={`stagger-reveal ${className}`.trim()}
      data-motion="idle"
    />
  )
}
