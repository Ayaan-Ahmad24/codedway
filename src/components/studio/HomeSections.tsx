import Link from 'next/link'
import type { CSSProperties } from 'react'

import { Reveal } from '@/components/motion/Reveal'
import type { ServiceOffer } from '@/config/site'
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

type Heading = { readonly title: string; readonly lede: string }

export function ServicesSection({ lede, services, title }: Heading & { services: readonly ServiceOffer[] }) {
  return (
    <section aria-labelledby="services-title" className="studio-section tone-light" id="services">
      <div className="studio-container">
        <Reveal className="studio-heading">
          <h2 className="studio-title" id="services-title">
            {title}
          </h2>
          <p className="studio-lede">{lede}</p>
        </Reveal>
        <ServicesIndex services={services} />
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
  title = 'Work that is out in the world.',
}: {
  projects: readonly WorkItem[]
  stats: readonly { value: string; label: string }[]
  title?: string
}) {
  if (!projects.length) return null

  return (
    <section aria-labelledby="work-title" className="studio-section studio-section--night tone-dark" id="work">
      <div className="studio-container">
        <Reveal className="studio-heading studio-heading--split">
          <h2 className="studio-title" id="work-title">
            {title}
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

export function ProcessSection({
  commitments,
  lede,
  steps,
  title,
}: Heading & {
  commitments: readonly { title: string; description: string }[]
  steps: readonly { title: string; duration: string; text: string }[]
}) {
  return (
    <section aria-labelledby="process-title" className="studio-section tone-light" id="process">
      <div className="studio-container process">
        <div className="process__intro">
          <h2 className="studio-title" id="process-title">
            {title}
          </h2>
          <p className="studio-lede">{lede}</p>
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
          {steps.map((step, index) => (
            <li className="process-step" key={step.title} style={{ '--i': index } as CSSProperties}>
              <span className="process-step__number">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="process-step__title">{step.title}</h3>
                {step.duration ? <p className="process-step__duration">{step.duration}</p> : null}
                <p className="process-step__text">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}

export function VoicesSection({
  lede,
  testimonials,
  title,
}: Heading & { testimonials: readonly ShowcaseTestimonial[] }) {
  if (!testimonials.length) return null

  return (
    <section aria-labelledby="voices-title" className="studio-section tone-dark neon-host voices" id="clients">
      <NeonLines count={5} />
      <div className="studio-container voices__layout">
        <Reveal className="voices__head">
          <h2 className="studio-title" id="voices-title">
            {title}
          </h2>
          <p className="studio-lede">{lede}</p>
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

export function PricingSection({
  commitments,
  lede,
  plans,
  title,
}: Heading & {
  commitments: readonly { title: string; description: string }[]
  plans: readonly PricingPlan[]
}) {
  if (!plans.length) return null

  return (
    <section aria-labelledby="pricing-title" className="studio-section studio-section--raised tone-light" id="pricing">
      <div className="studio-container">
        <Reveal className="studio-heading">
          <h2 className="studio-title" id="pricing-title">
            {title}
          </h2>
          <p className="studio-lede">{lede}</p>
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

export function FaqSection({
  email,
  items,
  title,
}: {
  email: string
  items: readonly { question: string; answer: string }[]
  title: string
}) {
  return (
    <section aria-labelledby="faq-title" className="studio-section tone-light" id="faq">
      <div className="studio-container faq">
        <div className="faq__aside">
          <h2 className="studio-title" id="faq-title">
            {title}
          </h2>
          <p className="studio-lede">
            Anything else, email <a className="text-link" href={`mailto:${email}`}>{email}</a>.
          </p>
        </div>
        <div className="faq__list">
          {items.map((item, index) => (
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

export function ClosingSection({
  button,
  email,
  lede,
  responseTime,
  title,
}: {
  button: string
  email: string
  lede: string
  responseTime: string
  title: string
}) {
  return (
    <section aria-labelledby="closing-title" className="closing tone-dark" id="start">
      <Spotlight className="closing__inner neon-host">
        <NeonLines count={6} />
        <div className="studio-container closing__content">
          <h2 className="closing__title" id="closing-title">
            {title}
          </h2>
          <p className="closing__lede">
            {lede} You will hear back {responseTime}.
          </p>
          <div className="hero-studio__actions">
            <Magnetic>
              <Link className="studio-button studio-button--primary studio-button--large" href="/contact">
                <span>{button}</span>
                <ArrowIcon />
              </Link>
            </Magnetic>
            <a className="studio-button studio-button--ghost" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </div>
      </Spotlight>
    </section>
  )
}
