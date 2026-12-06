'use client'

import Link from 'next/link'

import { useEffect } from 'react'

export default function PublicError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('Public route render failed.', { digest: error.digest })
  }, [error])

  return (
    <main className="mx-auto flex min-h-[65vh] w-full max-w-4xl flex-col justify-center px-5 py-20 sm:px-8" id="top">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-ui-muted">Something went wrong</p>
      <h1 className="mt-6 font-heading text-4xl font-semibold tracking-[-0.045em] text-ui-text sm:text-5xl">
        This page could not be loaded.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-ui-muted">
        Try the request again. If the problem continues, return home and contact Codedway.
      </p>
      <div className="mt-9 flex flex-wrap gap-4">
        <button className="min-h-12 rounded-full bg-brand-lime px-6 font-semibold text-brand-charcoal" onClick={reset} type="button">
          Try again
        </button>
        <Link className="inline-flex min-h-12 items-center rounded-full border border-ui-border px-6 font-semibold text-ui-text" href="/">
          Return home
        </Link>
      </div>
    </main>
  )
}
