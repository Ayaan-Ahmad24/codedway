'use client'

import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { useEffect, useRef } from 'react'

type RevealProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  delay?: number
}

export function Reveal({ children, className = '', delay = 0, ...props }: RevealProps) {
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
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      {...props}
      ref={elementRef}
      className={`reveal ${className}`.trim()}
      data-motion="idle"
      style={{ '--reveal-delay': `${Math.max(0, delay)}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}
