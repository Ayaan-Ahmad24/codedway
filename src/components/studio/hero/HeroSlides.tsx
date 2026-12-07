'use client'

import { useEffect, useState } from 'react'

import { type LayerKind, paintLayer, readPalette } from '../layers-art'

const slides: readonly { kind: LayerKind; label: string }[] = [
  { kind: 'design', label: 'Designed screens' },
  { kind: 'ship', label: 'Live dashboards' },
  { kind: 'code', label: 'Typed, tested code' },
  { kind: 'plan', label: 'Written plans' },
]

/**
 * A crossfading slideshow of product screens, each drifting slowly (a Ken
 * Burns pan done with transform). Screens are painted in code; real project
 * screenshots can replace them. Holds on the first slide for reduced motion.
 */
export function HeroSlides() {
  const [images, setImages] = useState<string[]>([])
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    // Painted after the first frame so the hero text renders first.
    const frame = requestAnimationFrame(() => {
      const palette = readPalette()
      setImages(slides.map((slide) => paintLayer(slide.kind, palette).toDataURL('image/png')))
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (paused || !images.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 4200)
    return () => window.clearInterval(timer)
  }, [images.length, paused])

  if (!images.length) return null

  return (
    <div className="hero-slides" data-js="live">
      <div aria-hidden="true" className="hero-slides__stage">
        {images.map((src, index) => (
          // eslint-disable-next-line @next/next/no-img-element -- generated in the browser, nothing to optimise
          <img
            alt=""
            className="hero-slides__slide"
            data-active={index === active ? 'true' : undefined}
            height={800}
            key={slides[index]?.kind}
            src={src}
            width={1280}
          />
        ))}
      </div>
      <div className="hero-slides__bar">
        <p aria-live="polite" className="hero-slides__label">
          {slides[active]?.label}
        </p>
        <button
          aria-pressed={paused}
          className="hero-slides__toggle"
          onClick={() => setPaused((value) => !value)}
          type="button"
        >
          {paused ? 'Play slideshow' : 'Pause slideshow'}
        </button>
      </div>
    </div>
  )
}
