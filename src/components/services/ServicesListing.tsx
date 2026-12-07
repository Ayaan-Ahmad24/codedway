import Link from 'next/link'

import { Reveal } from '@/components/motion/Reveal'
import { CheckIcon, ArrowIcon } from '@/components/studio/icons'
import { Magnetic } from '@/components/studio/Magnetic'
import { PageHero } from '@/components/studio/PageHero'
import { TechLogo } from '@/components/studio/TechLogo'
import { processSteps, siteFacts, type ServiceOffer } from '@/config/site'

import { ContactBand } from '../content/ContactBand'

export function ServicesListing({ services }: { services: readonly ServiceOffer[] }) {
  return (
    <main id="top">
      <PageHero
        accentLast
        actions={
          <Magnetic>
            <Link className="studio-button studio-button--primary" href="/contact">
              <span>Get a fixed quote</span>
              <ArrowIcon />
            </Link>
          </Magnetic>
        }
        aside={
          <dl className="hero-facts">
            <div>
              <dt>First step</dt>
              <dd>{processSteps[0].title}, {processSteps[0].duration}</dd>
            </div>
            <div>
              <dt>Pricing</dt>
              <dd>Fixed quote before work starts</dd>
            </div>
            <div>
              <dt>Ownership</dt>
              <dd>Code and accounts in your name</dd>
            </div>
          </dl>
        }
        lede="Design, engineering and care for web, mobile and AI products, scoped in writing and priced before we start."
        title="Everything you need to ship."
        visual="orbit"
      />

      <section aria-label="Services" className="page-body">
        <div className="studio-container">
            <ol className="offer-list">
              {services.map((offer, index) => (
                <li className="offer" id={offer.slug} key={offer.slug}>
                  <span className="offer__number">{String(index + 1).padStart(2, '0')}</span>
                  <Reveal>
                    <h2 className="offer__name">{offer.name}</h2>
                    <p className="offer__summary">{offer.summary}</p>
                    <Link className="studio-button studio-button--outline offer__cta" href={`/services/${offer.slug}`}>
                      <span>Explore {offer.name.toLowerCase()}</span>
                      <ArrowIcon />
                    </Link>
                  </Reveal>
                  <div className="offer__details">
                    <div>
                      <h3>What you get</h3>
                      <ul>
                        {offer.deliverables.map((item) => (
                          <li key={item}>
                            <CheckIcon />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3>Typical timeline</h3>
                      <p>{offer.timeline}</p>
                    </div>
                    <div>
                      <h3>Usual stack</h3>
                      <ul className="logo-row">
                        {offer.stack.map((item) => (
                          <li key={item}>
                            <TechLogo name={item} size={16} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          <p className="services-footnote">
            Not sure which fits? Email <a className="text-link" href={`mailto:${siteFacts.email}`}>{siteFacts.email}</a> with a
            few lines about the problem and we will point you to the right starting place.
          </p>
        </div>
      </section>

      <ContactBand />
    </main>
  )
}
