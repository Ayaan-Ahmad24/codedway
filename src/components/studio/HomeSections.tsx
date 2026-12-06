import Link from 'next/link'

import { Reveal } from '@/components/motion/Reveal'
import { commitments, faqs, processSteps, serviceOffers, siteFacts } from '@/config/site'
import type { PricingPlan, ShowcaseProject, ShowcaseTestimonial } from '@/content/sample'
import { CountUp } from './CountUp'
import { ArrowIcon, CheckIcon, PlusIcon } from './icons'
import { Magnetic } from './Magnetic'
import { ProjectArt } from './ProjectArt'
import { ServicesIndex } from './ServicesIndex'
import { Spotlight } from './Spotlight'
import { TiltCard } from './TiltCard'

export function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="studio-section tone-light" id="services">
      <div className="studio-container services-shell">
        <div aria-hidden="true" className="mark-slot mark-slot--services" data-orb-anchor="" data-tone="light" />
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
        <span className="process__rail" aria-hidden="true">
          <span className="process__rail-fill" />
        </span>
        <ol className="process__steps">
          {processSteps.map((step) => (
            <li className="process-step" key={step.number}>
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
  const [lead, ...rest] = testimonials

  return (
    <section aria-labelledby="voices-title" className="studio-section tone-dark" id="clients">
      <div className="studio-container">
        <h2 className="visually-hidden" id="voices-title">
          What clients say
        </h2>
        {lead ? (
          <Reveal>
            <figure className="voice voice--lead">
              <blockquote>
                <p>{lead.quote}</p>
              </blockquote>
              <figcaption>
                <span className="voice__avatar" aria-hidden="true">
                  {lead.name.replace(/^Dr\.\s*/, '').charAt(0)}
                </span>
                <span>
                  <strong>{lead.name}</strong>
                  {lead.role}, {lead.company}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ) : null}
        <div className="voice-grid">
          {rest.map((item, index) => (
            <Reveal delay={index * 90} key={item.name}>
              <figure className="voice">
                <blockquote>
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption>
                  <span className="voice__avatar" aria-hidden="true">
                    {item.name.replace(/^Dr\.\s*/, '').charAt(0)}
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    {item.role}, {item.company}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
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
          {plans.map((plan) => (
            <li className={plan.featured ? 'plan plan--featured' : 'plan'} key={plan.name}>
              <h3 className="plan__name">{plan.name}</h3>
              <p className="plan__price">{plan.price}</p>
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
                className="studio-button studio-button--outline"
                href={`/contact?plan=${encodeURIComponent(plan.name)}`}
              >
                Get a quote
              </Link>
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
          <div aria-hidden="true" className="mark-slot mark-slot--faq" data-orb-anchor="" data-tone="light" />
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
      <Spotlight className="closing__inner">
        <div className="studio-container closing__content">
          <div aria-hidden="true" className="mark-slot mark-slot--closing" data-orb-anchor="" data-tone="dark" />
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
