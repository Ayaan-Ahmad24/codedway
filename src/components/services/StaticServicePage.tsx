import Link from 'next/link'
import type { CSSProperties } from 'react'

import { Reveal } from '@/components/motion/Reveal'
import { Glyph } from '@/components/studio/Glyph'
import { ArrowIcon, CheckIcon, PlusIcon } from '@/components/studio/icons'
import { Magnetic } from '@/components/studio/Magnetic'
import { PageHero } from '@/components/studio/PageHero'
import { TiltCard } from '@/components/studio/TiltCard'
import { getServicePage, type ServicePage } from '@/config/service-pages'
import type { ServiceOffer } from '@/config/site'
import { serviceOffers } from '@/config/site'

import { ContactBand } from '../content/ContactBand'

/**
 * A full service page built from code content (src/config/service-pages.ts),
 * used until the same service is published in the CMS.
 */
export function StaticServicePage({ offer, page }: { offer: ServiceOffer; page: ServicePage }) {
  const related = page.related
    .map((slug) => ({ offer: serviceOffers.find((item) => item.slug === slug), page: getServicePage(slug) }))
    .filter((item): item is { offer: ServiceOffer; page: ServicePage } => Boolean(item.offer && item.page))

  return (
    <main id="top">
      <PageHero
        actions={
          <>
            <Magnetic>
              <Link className="studio-button studio-button--primary" href={`/contact?service=${offer.slug}`}>
                <span>Get a fixed quote</span>
                <ArrowIcon />
              </Link>
            </Magnetic>
            <a className="studio-button studio-button--ghost" href="#how-it-runs">
              How it runs
            </a>
          </>
        }
        aside={
          <dl className="hero-facts">
            <div>
              <dt>Typical timeline</dt>
              <dd>{offer.timeline}</dd>
            </div>
            <div>
              <dt>Usual stack</dt>
              <dd>{offer.stack.slice(0, 3).join(', ')}</dd>
            </div>
            <div>
              <dt>Pricing</dt>
              <dd>Fixed quote after a free call</dd>
            </div>
          </dl>
        }
        context={
          <span className="svc-context">
            <span className="svc-context__icon">
              <Glyph name={page.icon} />
            </span>
            <Link href="/services">All services</Link>
          </span>
        }
        lede={page.intro}
        title={page.headline}
        visual="orbit"
      />

      <section aria-labelledby="svc-fit" className="studio-section tone-light">
        <div className="studio-container svc-split">
          <Reveal>
            <h2 className="studio-title" id="svc-fit">
              Who this is for.
            </h2>
            <p className="studio-lede">{offer.summary}</p>
          </Reveal>
          <ul className="svc-fit">
            {page.idealFor.map((item) => (
              <li key={item}>
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="svc-get" className="studio-section studio-section--night tone-dark">
        <div className="studio-container">
          <Reveal className="studio-heading">
            <h2 className="studio-title" id="svc-get">
              What you get.
            </h2>
            <p className="studio-lede">Delivered with every {offer.name.toLowerCase()} project.</p>
          </Reveal>
          <ul className="svc-outcomes">
            {page.outcomes.map((outcome, index) => (
              <li key={outcome.title} style={{ '--i': index } as CSSProperties}>
                <TiltCard className="svc-outcome">
                  <span className="svc-outcome__index">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{outcome.title}</h3>
                  <p>{outcome.text}</p>
                </TiltCard>
              </li>
            ))}
          </ul>
          <div className="svc-deliverables">
            <h3>Deliverables</h3>
            <ul className="chip-row chip-row--dark">
              {offer.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
              {offer.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-it-runs-title" className="studio-section tone-light" id="how-it-runs">
        <div className="studio-container process">
          <div className="process__intro">
            <h2 className="studio-title" id="how-it-runs-title">
              How it runs.
            </h2>
            <p className="studio-lede">The same four stages, a preview link every Friday, and a fixed price agreed first.</p>
          </div>
          <div className="process__track">
            <ol className="process__steps">
              {page.phases.map((phase, index) => (
                <li className="process-step" key={phase.title} style={{ '--i': index } as CSSProperties}>
                  <span className="process-step__number">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="process-step__title">{phase.title}</h3>
                    <p className="process-step__duration">{phase.duration}</p>
                    <p className="process-step__text">{phase.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="svc-faq" className="studio-section studio-section--raised tone-light">
        <div className="studio-container faq">
          <div className="faq__aside">
            <h2 className="studio-title" id="svc-faq">
              Questions about {offer.name.toLowerCase()}.
            </h2>
          </div>
          <div className="faq__list">
            {page.faqs.map((item, index) => (
              <details className="faq-item" key={item.question} open={index === 0}>
                <summary>
                  <h3>{item.question}</h3>
                  <PlusIcon />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {related.length ? (
        <section aria-labelledby="svc-related" className="studio-section tone-light">
          <div className="studio-container">
            <h2 className="studio-title" id="svc-related">
              Often paired with.
            </h2>
            <ul className="svc-related">
              {related.map((item) => (
                <li key={item.offer.slug}>
                  <Link className="svc-related__card" href={`/services/${item.offer.slug}`}>
                    <span className="svc-related__icon">
                      <Glyph name={item.page.icon} size={22} />
                    </span>
                    <span className="svc-related__name">{item.offer.name}</span>
                    <span className="svc-related__text">{item.offer.summary}</span>
                    <span className="svc-related__more">Read about {item.offer.name.toLowerCase()}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ContactBand heading={`Planning ${offer.name.toLowerCase()}?`} label="Get a fixed quote" />
    </main>
  )
}
