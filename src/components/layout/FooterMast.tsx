'use client'

import { type CSSProperties, useEffect, useRef } from 'react'

const WORD = 'codedway'

/**
 * The footer wordmark: outlined letters that fill with lime one by one as the
 * footer scrolls in, a soft glow that follows the pointer, and letters that
 * lift on hover. Decorative; the brand name is already in the footer logo.
 */
export function FooterMast() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const glow = glowRef.current
    if (!wrap || !glow) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
        glow.style.opacity = '1'
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(frame)
      glow.style.opacity = '0'
    }
    wrap.addEventListener('pointermove', onMove)
    wrap.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div aria-hidden="true" className="mast" ref={wrapRef}>
      <span className="mast__glow" ref={glowRef} />
      <p className="mast__word">
        {WORD.split('').map((letter, index) => (
          <span className="mast__letter" key={`${letter}-${index}`} style={{ '--i': index } as CSSProperties}>
            <span className="mast__ghost">{letter}</span>
            <span className="mast__fill">{letter}</span>
          </span>
        ))}
      </p>
    </div>
  )
}
