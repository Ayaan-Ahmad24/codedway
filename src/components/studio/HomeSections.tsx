import Link from 'next/link'
import type { CSSProperties } from 'react'

import { Reveal } from '@/components/motion/Reveal'
import { commitments, faqs, processSteps, serviceOffers, siteFacts } from '@/config/site'
import type { PricingPlan, ShowcaseProject, ShowcaseTestimonial } from '@/content/sample'
import { CountUp } from './CountUp'
import { Glyph } from './Glyph'
import { ArrowIcon, CheckIcon, PlusIcon } from './icons'
import { Magnetic } from './Magnetic'
import { NeonLines } from './NeonLines'
import { ProjectArt } from './ProjectArt'
import { ServicesIndex } from './ServicesIndex'
import { Spotlight } from './Spotlight'
import { TiltCard } from './TiltCard'
import { VoiceDeck } from './VoiceDeck'

export function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="studio-section tone-light" id="services">
      <div className="studio-container">
        <Reveal className="studio-heading">
          <h2 className="studio-title" id="services-title">
            Six ways we help you ship.
          </h2>
          <p className="studio-lede">
            Pick one, or let us combine them. Every engagement starts with a free call and a fixed quote.
          </p>
        </Reveal>
        <ServicesIndex services={serviceOffers} />
      </div>
    </section>
  )
}

export interface WorkItem extends Omit<ShowcaseProject, 'result' | 'resultLabel'> {
  readonly result?: string
  readonly resultLabel?: string
}

export function WorkSection({
  projects,
  stats,
}: {
  projects: readonly WorkItem[]
  stats: readonly { value: string; label: string }[]
}) {
  if (!projects.length) return null

  return (
    <section aria-labelledby="work-title" className="studio-section studio-section--night tone-dark" id="work">
      <div className="studio-container">
        <Reveal className="studio-heading studio-heading--split">
          <h2 className="studio-title" id="work-title">
            Work that is out in the world.
          </h2>
          {stats.length ? (
            <dl className="stat-row">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>
                    <CountUp value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Reveal>

        <WorkGrid headingLevel={3} projects={projects} />
      </div>
    </section>
  )
}

export function WorkGrid({
  headingLevel = 3,
  projects,
}: {
  headingLevel?: 2 | 3
  projects: readonly WorkItem[]
}) {
  const Title = headingLevel === 2 ? 'h2' : 'h3'

  return (
  <ul className="work-grid">
    {projects.map((project, index) => (
      <li className={index % 3 === 0 ? 'work-grid__item work-grid__item--wide' : 'work-grid__item'} key={project.slug}>
        <Reveal delay={(index % 2) * 90}>
          <TiltCard>
            <Link className="work-card" href={project.href}>
              <div className="work-card__media">
                <ProjectArt art={project.art} label={`Cover art for ${project.title}`} />
              </div>
              <div className="work-card__body">
                <p className="work-card__meta">
                  <span>{project.client}</span>
                  <span>{project.sector}</span>
                  <span>{project.year}</span>
                </p>
                <Title className="work-card__title">{project.title}</Title>
                <p className="work-card__summary">{project.summary}</p>
                {project.result ? (
                  <p className="work-card__result">
                    <strong>{project.result}</strong>
                    <span>{project.resultLabel}</span>
                  </p>
                ) : null}
                <ul className="work-card__stack" aria-label="Built with">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Link>
          </TiltCard>
        </Reveal>
      </li>
    ))}
  </ul>
  )
}

export function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="studio-section tone-light" id="process">
      <div className="studio-container process">
        <div className="process__intro">
          <h2 className="studio-title" id="process-title">
            How a project runs.
          </h2>
          <p className="studio-lede">
            Four stages, the same every time, so you always know what happens next and what it costs.
          </p>
          <ul className="commitments">
            {commitments.map((item) => (
              <li key={item.title}>
                <CheckIcon />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="process__track">
        <ol className="process__steps">
          {processSteps.map((step, index) => (
            <li className="process-step" key={step.number} style={{ '--i': index } as CSSProperties}>
              <span className="process-step__number">{step.number}</span>
              <div>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__duration">{step.duration}</p>
                <p className="process-step__text">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}

export function VoicesSection({ testimonials }: { testimonials: readonly ShowcaseTestimonial[] }) {
  if (!testimonials.length) return null

  return (
    <section aria-labelledby="voices-title" className="studio-section tone-dark neon-host voices" id="clients">
      <NeonLines count={5} />
      <div className="studio-container voices__layout">
        <Reveal className="voices__head">
          <h2 className="studio-title" id="voices-title">
            In their words.
          </h2>
          <p className="studio-lede">Founders and teams on what it was like to build with us.</p>
        </Reveal>
        <VoiceDeck testimonials={testimonials} />
      </div>
    </section>
  )
}

const planIcons = ['compass', 'code', 'care'] as const

function splitPrice(price: string) {
  const match = /^(from)\s+(.+)$/i.exec(price)
  return match ? { lead: match[1], value: match[2] } : { lead: '', value: price }
}

export function PricingSection({ plans }: { plans: readonly PricingPlan[] }) {
  if (!plans.length) return null

  return (
    <section aria-labelledby="pricing-title" className="studio-section studio-section--raised tone-light" id="pricing">
      <div className="studio-container">
        <Reveal className="studio-heading">
          <h2 className="studio-title" id="pricing-title">
            Clear prices, agreed up front.
          </h2>
          <p className="studio-lede">Starting points for planning. Your fixed quote follows a free scoping call.</p>
        </Reveal>
        <ul className="pricing-grid">
          {plans.map((plan, index) => {
            const price = splitPrice(plan.price)
            return (
              <li key={plan.name}>
                <TiltCard className={plan.featured ? 'plan plan--featured neon-host' : 'plan'}>
                  {plan.featured ? <NeonLines count={4} /> : null}
                  <div className="plan__top">
                    <span className="plan__icon">
                      <Glyph name={planIcons[index % planIcons.length] ?? 'code'} size={22} />
                    </span>
                    <h3 className="plan__name">{plan.name}</h3>
                  </div>
                  <p className="plan__price">
                    {price.lead ? <span className="plan__from">{price.lead}</span> : null}
                    <span>{price.value}</span>
                  </p>
                  <p className="plan__cadence">{plan.cadence}</p>
                  <p className="plan__description">{plan.description}</p>
                  <ul className="plan__includes">
                    {plan.includes.map((item) => (
                      <li key={item}>
                        <CheckIcon />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    className={plan.featured ? 'studio-button studio-button--primary' : 'studio-button studio-button--outline'}
                    href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                  >
                    <span>Get a quote</span>
                    <ArrowIcon />
                  </Link>
                </TiltCard>
              </li>
            )
          })}
        </ul>
        <ul className="promise-strip">
          {commitments.slice(0, 3).map((item, index) => (
            <li key={item.title}>
              <span className="promise-strip__icon">
                <Glyph name={(['care', 'compass', 'spark'] as const)[index] ?? 'spark'} size={18} />
              </span>
              <span>
                <strong>{item.title}</strong>
                {item.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="studio-section tone-light" id="faq">
      <div className="studio-container faq">
        <div className="faq__aside">
          <h2 className="studio-title" id="faq-title">
            Questions clients ask first.
          </h2>
          <p className="studio-lede">
            Anything else, email <a className="text-link" href={`mailto:${siteFacts.email}`}>{siteFacts.email}</a>.
          </p>
        </div>
        <div className="faq__list">
          {faqs.map((item, index) => (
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
  )
}

export function ClosingSection() {
  return (
    <section aria-labelledby="closing-title" className="closing tone-dark" id="start">
      <Spotlight className="closing__inner neon-host">
        <NeonLines count={6} />
        <div className="studio-container closing__content">
          <h2 className="closing__title" id="closing-title">
            Have something to build?
          </h2>
          <p className="closing__lede">Tell us about it. You will hear back {siteFacts.responseTime}.</p>
          <div className="hero-studio__actions">
            <Magnetic>
              <Link className="studio-button studio-button--primary studio-button--large" href="/contact">
                <span>Start a project</span>
                <ArrowIcon />
              </Link>
            </Magnetic>
            <a className="studio-button studio-button--ghost" href={`mailto:${siteFacts.email}`}>
              {siteFacts.email}
            </a>
          </div>
        </div>
      </Spotlight>
    </section>
  )
}
