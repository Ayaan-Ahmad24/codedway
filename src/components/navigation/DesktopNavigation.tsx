'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react'

import { Glyph } from '@/components/studio/Glyph'
import { NeonLines } from '@/components/studio/NeonLines'
import type { ServiceCategory } from '@/config/navigation'
import { featuredServiceLink, megaMenuQuickLinks, primaryCallToAction, primaryNavigation } from '@/config/navigation'
import { siteFacts } from '@/config/site'

import { ChevronIcon } from './NavigationIcon'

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

/**
 * Desktop navigation. Services opens a mega menu: a disclosure inside the
 * navigation landmark (not an ARIA menu). Click toggles it; Escape closes it
 * and returns focus; clicking outside closes it.
 */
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

  const services = serviceCategories.flatMap((category) => category.items)

  return (
    <nav aria-label="Primary navigation" className="nav-desktop" ref={navigationRef}>
      <ul className="nav-desktop__list">
        {primaryNavigation.map((item) => {
          const isServices = 'disclosure' in item && item.disclosure === 'services'
          const isActive = isActiveHref(item.href, pathname, hash)

          if (isServices && services.length > 0) {
            return (
              <li key={item.label}>
                <button
                  aria-controls="services-mega-menu"
                  aria-expanded={isServicesOpen}
                  className="nav-link"
                  data-active={isServicesOpen || isActive ? 'true' : undefined}
                  onClick={() => setIsServicesOpen((open) => !open)}
                  ref={servicesTriggerRef}
                  type="button"
                >
                  {item.label}
                  <ChevronIcon className="nav-link__chevron" />
                </button>

                <div
                  aria-hidden={!isServicesOpen}
                  className="mega"
                  data-open={isServicesOpen ? 'true' : undefined}
                  id="services-mega-menu"
                  inert={!isServicesOpen}
                >
                  <div className="mega__panel">
                    <section aria-labelledby="mega-services-title" className="mega__services">
                      <h2 className="mega__heading" id="mega-services-title">
                        What we build
                      </h2>
                      <ul className="mega__grid">
                        {services.map((service, index) => (
                          <li key={service.href} style={{ '--i': index } as CSSProperties}>
                            <a className="mega-item" href={service.href} onClick={() => closeServices()}>
                              <span className="mega-item__icon">
                                <Glyph name={service.icon} />
                              </span>
                              <span>
                                <span className="mega-item__title">{service.label}</span>
                                <span className="mega-item__text">{service.description}</span>
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                      <ul className="mega__quick">
                        {megaMenuQuickLinks.map((link) => (
                          <li key={link.href}>
                            <a href={link.href} onClick={() => closeServices()}>
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <aside aria-label="Start a project" className="mega__feature neon-host">
                      <NeonLines count={4} />
                      <span className="mega__feature-icon">
                        <Glyph name="spark" />
                      </span>
                      <p className="mega__feature-title">{featuredServiceLink.label}</p>
                      <p className="mega__feature-text">{featuredServiceLink.description}</p>
                      <Link className="studio-button studio-button--primary" href="/contact" onClick={() => closeServices()}>
                        <span>Get a fixed quote</span>
                        <Glyph name="arrow-up-right" size={16} />
                      </Link>
                      <a className="mega__feature-mail" href={`mailto:${siteFacts.email}`}>
                        {siteFacts.email}
                      </a>
                    </aside>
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
                aria-current={isActive ? 'location' : undefined}
                className="nav-link"
                data-active={isActive ? 'true' : undefined}
                href={item.href}
                onClick={() => closeServices()}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>

      <a className="nav-cta" href={primaryCallToAction.href}>
        <span>{primaryCallToAction.label}</span>
        <Glyph name="arrow-up-right" size={16} />
      </a>
    </nav>
  )
}
