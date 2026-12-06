'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Counts the leading number of a value up once it scrolls into view.
 * Renders the final value on the server and without scripting.
 */
export function CountUp({ value }: { value: string }) {
  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/)
  const [display, setDisplay] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !match) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const [, prefix, numberText, suffix] = match
    const target = Number(numberText)
    const decimals = numberText.includes('.') ? numberText.split('.')[1]?.length ?? 0 : 0
    let frame = 0

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        const started = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, (now - started) / 1400)
          const eased = 1 - Math.pow(1 - progress, 4)
          setDisplay(`${prefix}${(target * eased).toFixed(decimals)}${suffix}`)
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
    // The value is static per render; re-running on match identity is unnecessary.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return (
    <span aria-label={value} ref={ref}>
      <span aria-hidden="true">{display}</span>
    </span>
  )
}
