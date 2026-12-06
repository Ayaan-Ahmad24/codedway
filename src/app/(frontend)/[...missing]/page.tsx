import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { follow: false, index: false },
}

/**
 * Any public URL that matches no other route lands here and renders the
 * site's own not-found page inside the public layout. Explicit routes
 * (/admin, /api, /llms.txt, /robots.txt, /sitemap.xml) are more specific and win.
 */
export default function MissingPage() {
  notFound()
}
