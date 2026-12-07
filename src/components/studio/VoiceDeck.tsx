'use client'

import { type CSSProperties, type KeyboardEvent, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react'

import type { ShowcaseTestimonial } from '@/content/sample'

const INTERVAL = 6500

function initial(name: string) {
  return name.replace(/^Dr\.\s*/, '').charAt(0)
}

/**
 * Client quotes on a 3D coverflow: the active card faces the visitor, its
 * neighbours turn away into depth. Auto-advances while visible, pauses on
 * hover, focus or the pause button, swipes on touch and answers arrow keys.
 * Without scripts the quotes are a plain grid; reduced motion never autoplays.
 */
export function VoiceDeck({ testimonials }: { testimonials: readonly ShowcaseTestimonial[] }) {
  const count = testimonials.length
  const [active, setActive] = useState(0)
  const [live, setLive] = useState(false)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [visible, setVisible] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ x: number; id: number } | null>(null)

  const go = useCallback((step: number) => setActive((value) => (value + step + count) % count), [count])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setLive(true)
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true)
    })
    const element = rootRef.current
    if (!element) return () => cancelAnimationFrame(frame)
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), { threshold: 0.35 })
    observer.observe(element)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!live || paused || held || !visible || count < 2) return
    const timer = window.setTimeout(() => go(1), INTERVAL)
    return () => window.clearTimeout(timer)
  }, [active, count, go, held, live, paused, visible])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') return
    dragRef.current = { id: event.pointerId, x: event.clientX }
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    dragRef.current = null
    if (!drag || drag.id !== event.pointerId) return
    const dx = event.clientX - drag.x
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
  }

  return (
    <div
      aria-roledescription="carousel"
      className="voice-deck"
      data-js={live ? 'live' : undefined}
      onBlur={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onKeyDown={onKeyDown}
      onPointerCancel={() => (dragRef.current = null)}
      onPointerDown={onPointerDown}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onPointerUp={onPointerUp}
      ref={rootRef}
    >
      <ul className="voice-deck__stage">
        {testimonials.map((item, index) => {
          let offset = index - active
          if (offset > count / 2) offset -= count
          if (offset < -count / 2) offset += count
          const isActive = offset === 0
          return (
            <li
              aria-hidden={live && !isActive ? true : undefined}
              aria-roledescription="slide"
              className="voice-deck__card"
              data-active={isActive ? 'true' : undefined}
              key={item.name}
              style={{ '--d': offset, '--ad': Math.abs(offset) } as CSSProperties}
            >
              <figure className="voice-card">
                <span aria-hidden="true" className="voice-card__mark">
                  “
                </span>
                <blockquote>
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption>
                  <span aria-hidden="true" className="voice__avatar">
                    {initial(item.name)}
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    {[item.role, item.company].filter(Boolean).join(', ')}
                  </span>
                </figcaption>
              </figure>
            </li>
          )
        })}
      </ul>

      {count > 1 ? (
        <div className="voice-deck__controls">
          <button aria-label="Previous quote" className="deck-button" onClick={() => go(-1)} type="button">
            <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="m14 6-6 6 6 6" />
            </svg>
          </button>
          <p aria-live="polite" className="voice-deck__count">
            {active + 1} of {count}
          </p>
          <button aria-label="Next quote" className="deck-button" onClick={() => go(1)} type="button">
            <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="m10 6 6 6-6 6" />
            </svg>
          </button>
          <button
            aria-pressed={paused}
            className="deck-button deck-button--text"
            onClick={() => setPaused((value) => !value)}
            type="button"
          >
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
      ) : null}
    </div>
  )
}
