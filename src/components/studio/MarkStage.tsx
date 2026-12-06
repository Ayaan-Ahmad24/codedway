'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const MarkObject = dynamic(() => import('./MarkObject').then((module) => module.MarkObject), { ssr: false })

/**
 * Loads the 3D mark after the page is idle, so three.js never weighs on the
 * first paint. Skipped when the visitor asks the browser to save data.
 */
export function MarkStage() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-data: reduce)')
    const update = () => setEnabled(!query.matches)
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
