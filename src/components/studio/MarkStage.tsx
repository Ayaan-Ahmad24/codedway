'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const MarkObject = dynamic(() => import('./MarkObject').then((module) => module.MarkObject), { ssr: false })

/**
 * Loads the 3D mark only on wide screens with a fine pointer, after the page
 * is interactive, so three.js never weighs on phones or the first paint.
 */
export function MarkStage() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 64rem) and (pointer: fine)')
    const update = () => setEnabled(query.matches)
    const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 300))
    const handle = idle(update)
    query.addEventListener('change', update)
    return () => {
      if (window.cancelIdleCallback && typeof handle === 'number') window.cancelIdleCallback(handle)
      query.removeEventListener('change', update)
    }
  }, [])

  return enabled ? <MarkObject /> : null
}
