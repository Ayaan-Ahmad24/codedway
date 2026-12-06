'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { BrandLogo } from '@/components/brand/BrandLogo'
import { ThemeSelector } from '@/components/theme/ThemeSelector'
import type { ServiceCategory } from '@/config/navigation'
import { primaryCallToAction, primaryNavigation } from '@/config/navigation'

import { ChevronIcon, CloseIcon, MenuIcon, NavigationIcon } from './NavigationIcon'

const focusableSelector = 'a[href], button:not([disabled]), select:not([disabled])'

interface MobileNavigationProps {
  hasOpenJobs: boolean
  hasPublishedInsights: boolean
  hasPublishedWork: boolean
  serviceCategories: ServiceCategory[]
}

export function MobileNavigation({
  hasOpenJobs,
  hasPublishedInsights,
  hasPublishedWork,
  serviceCategories,
}: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [servicesExpanded, setServicesExpanded] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const closeNavigation = useCallback((restoreFocus = false) => {
    setIsOpen(false)
    setServicesExpanded(false)
    if (restoreFocus) requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeNavigation(true)
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(focusableSelector))
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [closeNavigation, isOpen])

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        aria-label="Open navigation"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-ui-border bg-ui-surface text-ui-text transition-colors hover:bg-ui-alternate focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ui-focus motion-reduce:transition-none"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <MenuIcon />
      </button>

      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-50 transition-[visibility] ${isOpen ? 'visible' : 'invisible delay-300 motion-reduce:delay-0'}`}
        id="mobile-navigation"
        inert={!isOpen}
      >
        <button
          aria-hidden="true"
          className={`absolute inset-0 bg-brand-charcoal/55 transition-opacity duration-300 motion-reduce:transition-none ${isOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => closeNavigation(true)}
          tabIndex={-1}
          type="button"
        />

        <div
          ref={panelRef}
          className={`absolute inset-y-0 right-0 flex w-[min(90vw,25rem)] flex-col overflow-y-auto border-l border-ui-border bg-ui-surface px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] shadow-[-28px_0_80px_-40px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between border-b border-ui-border pb-5">
            <BrandLogo className="text-xl" />
            <button
              ref={closeButtonRef}
              aria-label="Close navigation"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-ui-border text-ui-text transition-colors hover:bg-ui-alternate focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ui-focus motion-reduce:transition-none"
              onClick={() => closeNavigation(true)}
              type="button"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="py-5">
            <ul className="space-y-2">
              {primaryNavigation.map((item) => {
                if (
                  'disclosure' in item &&
                  item.disclosure === 'services' &&
                  serviceCategories.length > 0
                ) {
                  return (
                    <li key={item.label}>
                      <button
                        aria-controls="mobile-services"
                        aria-expanded={servicesExpanded}
                        className="flex min-h-13 w-full items-center justify-between rounded-2xl px-3 text-left font-heading text-lg font-semibold transition-colors hover:bg-ui-alternate focus-visible:outline-3 focus-visible:outline-ui-focus motion-reduce:transition-none"
                        onClick={() => setServicesExpanded((expanded) => !expanded)}
                        type="button"
                      >
                        {item.label}
                        <ChevronIcon className={`size-5 transition-transform duration-200 motion-reduce:transition-none ${servicesExpanded ? 'rotate-180' : ''}`} />
                      </button>
                      <div
                        aria-hidden={!servicesExpanded}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${servicesExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                        id="mobile-services"
                        inert={!servicesExpanded}
                      >
                        <div className="overflow-hidden">
                          <div className="space-y-5 px-2 py-4">
                            {serviceCategories.map((category) => (
                              <section key={category.title} aria-labelledby={`mobile-${category.title.toLowerCase().replaceAll(' ', '-')}`}>
                                <h2 className="mb-2 px-2 text-xs font-bold uppercase tracking-[0.12em] text-ui-muted" id={`mobile-${category.title.toLowerCase().replaceAll(' ', '-')}`}>
                                  {category.title}
                                </h2>
                                <div className="space-y-1">
                                  {category.items.map((service) => (
                                    <a
                                      className="flex min-h-14 items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-ui-alternate focus-visible:outline-3 focus-visible:outline-ui-focus motion-reduce:transition-none"
                                      href={service.href}
                                      key={service.label}
                                      onClick={() => closeNavigation()}
                                    >
                                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-ui-border">
                                        <NavigationIcon className="size-[1.125rem]" name={service.icon} />
                                      </span>
                                      <span className="font-heading text-sm font-semibold">{service.label}</span>
                                    </a>
                                  ))}
                                </div>
                              </section>
                            ))}
                          </div>
                        </div>
                      </div>
                    </li>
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
                  <li key={item.label}>
                    <a
                      className="flex min-h-13 items-center rounded-2xl px-3 font-heading text-lg font-semibold transition-colors hover:bg-ui-alternate focus-visible:outline-3 focus-visible:outline-ui-focus motion-reduce:transition-none"
                      href={item.href}
                      onClick={() => closeNavigation()}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mt-2 space-y-4 border-t border-ui-border pt-5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-semibold text-ui-muted">Appearance</span>
              <ThemeSelector />
            </div>
            <a
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-lime px-5 font-heading text-sm font-bold text-brand-charcoal transition-transform active:scale-[0.98] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ui-focus motion-reduce:transform-none motion-reduce:transition-none"
              href={primaryCallToAction.href}
              onClick={() => closeNavigation()}
            >
              {primaryCallToAction.label}
              <NavigationIcon className="size-4" name="arrow-up-right" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
