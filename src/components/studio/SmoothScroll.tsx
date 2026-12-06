'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'

/**
 * Weighted, inertial scrolling for the public site. Native scroll position is
 * kept, so CSS scroll timelines, sticky elements and anchors all still work.
 * Off for reduced motion and for touch, where native momentum is better.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = window.matchMedia('(pointer: coarse)')
    if (reduced.matches || coarse.matches) return

    const lenis = new Lenis({
      anchors: { offset: -80 },
      autoRaf: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // Let nested scroll areas (menus, dialogs) scroll natively.
      prevent: (node) => node.closest('[data-lenis-prevent], dialog, [role="dialog"]') !== null,
    })
    document.documentElement.classList.add('lenis')

    const onReducedChange = () => {
      if (reduced.matches) lenis.destroy()
    }
    reduced.addEventListener('change', onReducedChange)

    return () => {
      reduced.removeEventListener('change', onReducedChange)
      document.documentElement.classList.remove('lenis')
      lenis.destroy()
    }
  }, [])

  return null
}
