import Link from 'next/link'
import type { CSSProperties } from 'react'

import { Glyph } from '@/components/studio/Glyph'
import { HeroGlobe } from '@/components/studio/hero/HeroGlobe'
import { ArrowIcon } from '@/components/studio/icons'
import { Magnetic } from '@/components/studio/Magnetic'
import { TechLogo } from '@/components/studio/TechLogo'
import { TiltCard } from '@/components/studio/TiltCard'
import type { ServicePage } from '@/config/service-pages'
import type { ServiceOffer } from '@/config/site'

/**
 * A service page hero: copy on the left; on the right a stack of floating
 * cards naming what the service delivers, over the dimmed globe; a strip of
 * the tools used underneath.
 */
export function ServiceHero({ offer, page, tools }: { offer: ServiceOffer; page: ServicePage; tools: readonly string[] }) {
  return (
    <section aria-labelledby="service-hero-title" className="svc-hero">
      <div className="svc-hero__globe">
        <HeroGlobe />
      </div>
      <div className="studio-container svc-hero__inner">
        <div className="svc-hero__copy">
          <p className="svc-hero__context">
            <span className="svc-hero__icon">
              <Glyph name={page.icon} size={22} />
            </span>
            <span>{offer.name}</span>
            <Link className="svc-hero__all" href="/services">
              All services
            </Link>
          </p>
          <h1 className="svc-hero__title" id="service-hero-title">
            {page.headline}
          </h1>
          <p className="svc-hero__lede">{page.intro}</p>
          <div className="svc-hero__actions">
            <Magnetic>
              <Link className="studio-button studio-button--primary" href={`/contact?service=${offer.slug}`}>
                <span>Get a fixed quote</span>
                <ArrowIcon />
              </Link>
            </Magnetic>
            <a className="studio-button studio-button--ghost" href="#how-it-runs">
              How it runs
            </a>
          </div>
        </div>

        <ul aria-label={`What ${offer.name.toLowerCase()} includes`} className="svc-hero__stack">
          {page.outcomes.slice(0, 3).map((item, index) => (
            <li key={item.title} style={{ '--i': index } as CSSProperties}>
              <TiltCard className="svc-float">
                <span className="svc-float__index">{String(index + 1).padStart(2, '0')}</span>
                <strong className="svc-float__title">{item.title}</strong>
                <span className="svc-float__text">{item.text}</span>
              </TiltCard>
            </li>
          ))}
          <li className="svc-hero__timeline" style={{ '--i': 3 } as CSSProperties}>
            <span>Typical timeline</span>
            <strong>{offer.timeline}</strong>
          </li>
        </ul>
      </div>

      <div className="studio-container">
        <div className="svc-hero__tools">
          <p>Built with</p>
          <ul>
            {tools.map((tool) => (
              <li key={tool} title={tool}>
                <TechLogo name={tool} size={18} />
                <span>{tool}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
