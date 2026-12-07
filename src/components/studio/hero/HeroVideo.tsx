'use client'

import { useEffect, useRef, useState } from 'react'

import { NeonLines } from '../NeonLines'

/**
 * A muted, looping background clip with a pause control. Plays only when on
 * screen and never for reduced motion (the poster stays). Without a clip it
 * falls back to the neon line field.
 */
export function HeroVideo({ deep = false, poster, src }: { deep?: boolean; poster?: string; src?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Leave the poster; label the control to match after this render.
      const frame = requestAnimationFrame(() => setPaused(true))
      return () => cancelAnimationFrame(frame)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !paused) void video.play().catch(() => setPaused(true))
      else video.pause()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [paused])

  if (!src) return <NeonLines count={9} />

  return (
    <>
      <video
        aria-hidden="true"
        className={deep ? 'hero-video hero-video--deep' : 'hero-video'}
        loop
        muted
        playsInline
        poster={poster}
        preload="metadata"
        ref={videoRef}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        aria-pressed={paused}
        className="hero-visual__toggle"
        onClick={() => {
          const video = videoRef.current
          if (!video) return
          if (paused) void video.play()
          else video.pause()
          setPaused(!paused)
        }}
        type="button"
      >
        {paused ? 'Play background video' : 'Pause background video'}
      </button>
    </>
  )
}
