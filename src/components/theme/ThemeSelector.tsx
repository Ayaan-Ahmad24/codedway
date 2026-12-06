'use client'

import { useTheme } from 'next-themes'
import { useEffect, useSyncExternalStore } from 'react'

const subscribe = () => () => undefined

export function ThemeSelector() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)
  const { resolvedTheme, setTheme, theme } = useTheme()

  useEffect(() => {
    const color = resolvedTheme === 'dark' ? '#15191B' : '#FAF9F6'

    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
      meta.content = color
    })
  }, [resolvedTheme])

  return (
    <label className="relative">
      <span className="sr-only">Color theme</span>
      <select
        aria-label="Color theme"
        className="min-h-11 rounded-full border border-ui-border bg-ui-surface px-3 text-sm font-semibold text-ui-text shadow-sm outline-none transition-colors hover:bg-ui-alternate focus-visible:ring-3 focus-visible:ring-ui-focus focus-visible:ring-offset-2 focus-visible:ring-offset-ui-canvas motion-reduce:transition-none sm:px-4"
        disabled={!mounted}
        onChange={(event) => setTheme(event.target.value)}
        value={mounted ? (theme ?? 'system') : 'system'}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </label>
  )
}
