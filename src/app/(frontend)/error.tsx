'use client'

import Link from 'next/link'

import { useEffect } from 'react'

export default function PublicError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('Public route render failed.', { digest: error.digest })
  }, [error])

  return (
    <main id="top">
      <section aria-labelledby="error-title" className="page-hero page-hero--compact">
        <div className="studio-container page-hero__inner">
          <div className="page-hero__copy">
            <p className="page-hero__context">Something went wrong</p>
            <h1 className="page-hero__title" id="error-title">
              This page could not be loaded.
            </h1>
            <p className="page-hero__lede">Try again. If it keeps happening, return home and email us.</p>
            <div className="page-hero__actions">
              <button className="studio-button studio-button--primary" onClick={reset} type="button">
                Try again
              </button>
              <Link className="studio-button studio-button--ghost" href="/">
                Return home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
