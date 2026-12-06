'use client'

import Link from 'next/link'
import { useState } from 'react'

import type { ServiceOffer } from '@/config/site'
import { ArrowIcon, CheckIcon } from './icons'

/**
 * A numbered index of services. On wide screens the hovered or focused row
 * drives a sticky detail panel; on narrow screens every row carries its own
 * details, so nothing depends on hover.
 */
export function ServicesIndex({ services }: { services: readonly ServiceOffer[] }) {
  const [active, setActive] = useState(0)
  const current = services[active] ?? services[0]

  return (
    <div className="services-index">
      <ol className="services-index__list">
        {services.map((service, index) => (
          <li
            className="services-index__row"
            data-active={index === active ? 'true' : undefined}
            key={service.slug}
            onFocus={() => setActive(index)}
            onPointerEnter={() => setActive(index)}
          >
            <Link className="services-index__link" href={`/contact?service=${service.slug}`}>
              <span className="services-index__number">{String(index + 1).padStart(2, '0')}</span>
              <span className="services-index__name">{service.name}</span>
              <span className="services-index__arrow" aria-hidden="true">
                <ArrowIcon />
              </span>
            </Link>
            <div className="services-index__inline">
              <p>{service.summary}</p>
              <p className="services-index__timeline">{service.timeline}</p>
            </div>
          </li>
        ))}
      </ol>

      {current ? (
        <aside aria-live="polite" className="services-panel" key={current.slug}>
          <p className="services-panel__summary">{current.summary}</p>
          <h3 className="services-panel__label">What you get</h3>
          <ul className="services-panel__list">
            {current.deliverables.map((item) => (
              <li key={item}>
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
          <h3 className="services-panel__label">Typical timeline</h3>
          <p className="services-panel__timeline">{current.timeline}</p>
          <ul className="services-panel__stack" aria-label="Typical stack">
            {current.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      ) : null}
    </div>
  )
}
