'use client'

import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

import type { ServiceCategory } from '@/config/navigation'
import { featuredServiceLink, primaryCallToAction, primaryNavigation } from '@/config/navigation'
import { ThemeSelector } from '@/components/theme/ThemeSelector'

import { ChevronIcon, NavigationIcon } from './NavigationIcon'

function isActiveHref(href: string, pathname: string, hash: string) {
  if (href.startsWith('#')) return pathname === '/' && hash === href
  if (href.startsWith('mailto:')) return false
  return pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
}

interface DesktopNavigationProps {
  hasOpenJobs: boolean
  hasPublishedInsights: boolean
  hasPublishedWork: boolean
  serviceCategories: ServiceCategory[]
}

export function DesktopNavigation({
  hasOpenJobs,
  hasPublishedInsights,
  hasPublishedWork,
  serviceCategories,
}: DesktopNavigationProps) {
  const pathname = usePathname()
  const [hash, setHash] = useState('')
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const navigationRef = useRef<HTMLElement>(null)
  const servicesTriggerRef = useRef<HTMLButtonElement>(null)

  const closeServices = useCallback((restoreFocus = false) => {
    setIsServicesOpen(false)
    if (restoreFocus) requestAnimationFrame(() => servicesTriggerRef.current?.focus())
  }, [])

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash)
    updateHash()
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  useEffect(() => {
    if (!isServicesOpen) return

    const onPointerDown = (event: PointerEvent) => {
      if (!navigationRef.current?.contains(event.target as Node)) closeServices()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeServices(true)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [closeServices, isServicesOpen])

  return (
    <nav ref={navigationRef} aria-label="Primary navigation" className="hidden items-center gap-2 lg:flex">
      <div className="flex items-center gap-1">
        {primaryNavigation.map((item) => {
          const isServices = 'disclosure' in item && item.disclosure === 'services'
          const isActive = isActiveHref(item.href, pathname, hash)

          if (isServices && serviceCategories.length > 0) {
            return (
              <div key={item.label}>
                <button
                  ref={servicesTriggerRef}
                  aria-controls="services-mega-menu"
                  aria-expanded={isServicesOpen}
                  className={`group inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors duration-200 hover:bg-ui-alternate focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ui-focus motion-reduce:transition-none ${isServicesOpen || isActive ? 'text-ui-text' : 'text-ui-muted'}`}
                  onClick={() => setIsServicesOpen((open) => !open)}
                  type="button"
                >
                  {item.label}
                  <ChevronIcon className={`size-4 transition-transform duration-200 motion-reduce:transition-none ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>

                <div
                  aria-hidden={!isServicesOpen}
                  className={`absolute inset-x-0 top-full border-y border-ui-border bg-ui-surface shadow-[0_28px_80px_-36px_rgba(0,0,0,0.38)] transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transform-none motion-reduce:transition-none ${isServicesOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}
                  id="services-mega-menu"
                  inert={!isServicesOpen}
                >
                  <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_1fr_0.82fr] gap-6 px-8 py-7 xl:px-12">
                    {serviceCategories.map((category) => (
                      <section key={category.title} aria-labelledby={`mega-${category.title.toLowerCase().replaceAll(' ', '-')}`}>
                        <h2 className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.14em] text-ui-muted" id={`mega-${category.title.toLowerCase().replaceAll(' ', '-')}`}>
                          {category.title}
                        </h2>
                        <div className="space-y-1">
                          {category.items.map((service) => (
                            <a
                              className="group flex min-h-16 gap-4 rounded-xl p-3 transition-colors duration-200 hover:bg-ui-alternate focus-visible:outline-3 focus-visible:outline-ui-focus motion-reduce:transition-none"
                              href={service.href}
                              key={service.label}
                              onClick={() => closeServices()}
                            >
                              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-ui-border bg-ui-surface text-ui-text transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none">
                                <NavigationIcon name={service.icon} />
                              </span>
                              <span>
                                <span className="font-heading text-sm font-bold text-ui-text">{service.label}</span>
                                <span className="mt-1 block text-sm leading-5 text-ui-muted">{service.description}</span>
                              </span>
                            </a>
                          ))}
                        </div>
                      </section>
                    ))}

                    <aside className="flex flex-col justify-between rounded-2xl bg-brand-charcoal p-5 text-brand-white" aria-label="Featured service information">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-brand-lime text-brand-charcoal">
                        <NavigationIcon name={featuredServiceLink.icon} />
                      </span>
                      <div className="mt-7">
                        <p className="font-heading text-xl font-semibold">{featuredServiceLink.label}</p>
                        <p className="mt-2 text-sm leading-6 text-[#B3BEBA]">{featuredServiceLink.description}</p>
                        <a
                          className="mt-5 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-bold text-brand-lime underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-lime motion-reduce:transition-none"
                          href={featuredServiceLink.href}
                          onClick={() => closeServices()}
                        >
                          View services
                          <NavigationIcon className="size-4" name="arrow-up-right" />
                        </a>
                      </div>
                    </aside>
                  </div>
                </div>
              </div>
            )
          }

          if ('availability' in item) {
            const unavailable =
              (item.availability === 'published-work' && !hasPublishedWork) ||
              (item.availability === 'published-insights' && !hasPublishedInsights) ||
              (item.availability === 'open-jobs' && !hasOpenJobs)
            if (unavailable) return null
          }

          return (
            <a
              aria-current={isActive ? 'location' : undefined}
              className={`relative inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold transition-colors duration-200 after:absolute after:inset-x-3 after:bottom-1.5 after:h-px after:origin-left after:bg-ui-text after:transition-transform after:duration-200 hover:text-ui-text focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ui-focus motion-reduce:transition-none motion-reduce:after:transition-none ${isActive ? 'text-ui-text after:scale-x-100' : 'text-ui-muted after:scale-x-0 hover:after:scale-x-100'}`}
              href={item.href}
              key={item.label}
              onClick={() => closeServices()}
            >
              {item.label}
            </a>
          )
        })}
      </div>

      <ThemeSelector />
      <a
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ui-text px-5 font-heading text-sm font-bold text-ui-canvas transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ui-focus motion-reduce:transform-none motion-reduce:transition-none"
        href={primaryCallToAction.href}
      >
        {primaryCallToAction.label}
        <NavigationIcon className="size-4" name="arrow-up-right" />
      </a>
    </nav>
  )
}
