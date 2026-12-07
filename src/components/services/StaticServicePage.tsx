import Link from 'next/link'
import type { CSSProperties } from 'react'

import { Reveal } from '@/components/motion/Reveal'
import { Glyph } from '@/components/studio/Glyph'
import { CheckIcon, PlusIcon } from '@/components/studio/icons'
import { FeatureSection } from '@/components/studio/PageSections'
import { TechChips } from '@/components/studio/TechLogo'
import { NeonLines } from '@/components/studio/NeonLines'
import { TiltCard } from '@/components/studio/TiltCard'
import { getServicePage, type ServicePage } from '@/config/service-pages'
import type { ServiceOffer } from '@/config/site'
import { serviceOffers } from '@/config/site'

import { getServiceExtras } from '@/config/service-extras'

import { ContactBand } from '../content/ContactBand'
import { ServiceHero } from './ServiceHero'

/**
 * A full service page built from code content (src/config/service-pages.ts),
 * used until the same service is published in the CMS.
 */
export function StaticServicePage({ offer, page }: { offer: ServiceOffer; page: ServicePage }) {
  const related = page.related
    .map((slug) => ({ offer: serviceOffers.find((item) => item.slug === slug), page: getServicePage(slug) }))
    .filter((item): item is { offer: ServiceOffer; page: ServicePage } => Boolean(item.offer && item.page))
  const extras = getServiceExtras(page.slug)

  return (
    <main id="top">
      <ServiceHero offer={offer} page={page} tools={extras?.tools ?? offer.stack} />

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

      {extras ? (
        <section aria-labelledby="svc-problems" className="studio-section studio-section--raised tone-light">
          <div className="studio-container">
            <Reveal className="studio-heading">
              <h2 className="studio-title" id="svc-problems">
                Problems we fix.
              </h2>
              <p className="studio-lede">What usually brings people to us for {offer.name.toLowerCase()}, and what we do about it.</p>
            </Reveal>
            <ol className="svc-problems">
              {extras.problems.map((item, index) => (
                <li key={item.problem} style={{ '--i': index } as CSSProperties}>
                  <TiltCard className="svc-problem">
                    <p className="svc-problem__before">
                      <span className="svc-problem__tag">The problem</span>
                      {item.problem}
                    </p>
                    <p className="svc-problem__after">
                      <span className="svc-problem__tag svc-problem__tag--fix">
                        <CheckIcon />
                        What we do
                      </span>
                      {item.fix}
                    </p>
                  </TiltCard>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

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

      {extras ? (
        <FeatureSection
          id="svc-examples"
          items={extras.examples}
          lede="A few of the things this service covers. Yours may be one of them, or something new."
          title="What we can build."
        />
      ) : null}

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

      {extras ? (
        <section aria-labelledby="svc-keep" className="studio-section studio-section--night tone-dark neon-host">
          <NeonLines count={5} />
          <div className="studio-container svc-keep">
            <div>
              <h2 className="studio-title" id="svc-keep">
                Yours to keep.
              </h2>
              <p className="studio-lede">Everything below is handed over at the end, in your name.</p>
              <ul className="svc-keep__list">
                {extras.handover.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="svc-keep__subtitle">Tools we use for this</h3>
              <TechChips dark items={extras.tools} />
            </div>
          </div>
        </section>
      ) : null}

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
