import type { Metadata, Viewport } from 'next'
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/navigation/SiteHeader'
import { SmoothScroll } from '@/components/studio/SmoothScroll'
import { ThemeProvider } from '@/components/theme/ThemeProvider'
import { getSiteUrl, isIndexableProduction } from '@/lib/env'

import './globals.css'
import './studio.css'

const bodyFont = DM_Sans({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const headingFont = Plus_Jakarta_Sans({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
})

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Codedway — Web, mobile and AI software studio',
    template: '%s | Codedway',
  },
  description:
    'Codedway designs and builds web apps, mobile apps and AI features for startups and growing businesses.',
  robots: {
    follow: isIndexableProduction,
    index: isIndexableProduction,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { color: '#FAF9F6', media: '(prefers-color-scheme: light)' },
    { color: '#0B0E0F', media: '(prefers-color-scheme: dark)' },
  ],
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable}`}
      suppressHydrationWarning
    >
      {/* Browser extensions (for example ColorZilla) add attributes to <body> before hydration. */}
      <body suppressHydrationWarning>
        <ThemeProvider>
          <div className="min-h-screen bg-ui-canvas text-ui-text">
            <a
              className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-brand-lime px-5 py-3 font-semibold text-brand-charcoal transition-transform focus:translate-y-0 motion-reduce:transition-none"
              href="#main-content"
            >
              Skip to main content
            </a>
            <SiteHeader />
            <div id="main-content" tabIndex={-1}>{children}</div>
            <SiteFooter />
            <SmoothScroll />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
