import Link from 'next/link'

import { BrandLogo } from '@/components/brand/BrandLogo'
import { Container } from './container'

export function SiteFooter() {
  return (
    <footer className="border-t border-ui-inverse-border bg-ui-inverse py-12 text-ui-inverse-text lg:py-16">
      <Container>
        <div className="grid gap-12 border-b border-ui-inverse-border pb-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-start lg:pb-16">
          <div>
            <Link
              aria-label="Codedway home"
              className="animated-underline inline-flex min-h-11 items-center text-2xl focus-visible:outline-ui-accent"
              href="/"
            >
              <BrandLogo imageClassName="w-11" />
            </Link>
            <p className="mt-4 max-w-md text-base leading-7 text-ui-inverse-muted">
              Thoughtful digital products, shaped with clarity and built to last.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-12 gap-y-1 text-sm">
            <Link className="animated-underline inline-flex min-h-11 items-center" href="/services">
              Services
            </Link>
            <Link className="animated-underline inline-flex min-h-11 items-center" href="/about">
              About
            </Link>
            <Link className="animated-underline inline-flex min-h-11 items-center" href="/#faq">
              FAQs
            </Link>
            <Link className="animated-underline inline-flex min-h-11 items-center" href="/contact">
              Contact
            </Link>
          </nav>
        </div>

        <div className="flex flex-col gap-5 pt-8 text-sm text-ui-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Codedway</p>
          <div className="flex flex-wrap items-center gap-x-6">
            <Link className="animated-underline inline-flex min-h-11 items-center" href="/privacy">Privacy</Link>
            <Link className="animated-underline inline-flex min-h-11 items-center" href="/terms">Terms</Link>
            <a
              className="animated-underline inline-flex min-h-11 items-center font-semibold text-ui-inverse-text focus-visible:outline-ui-accent"
              href="mailto:hello@codedway.com"
            >
              hello@codedway.com
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
