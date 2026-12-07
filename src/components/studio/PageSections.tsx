import { type CSSProperties, Fragment } from 'react'

import { Reveal } from '@/components/motion/Reveal'

import { Glyph, type GlyphName } from './Glyph'
import { NeonLines } from './NeonLines'
import { PlusIcon } from './icons'
import { TiltCard } from './TiltCard'

export interface FeatureItem {
  readonly icon: GlyphName
  readonly title: string
  readonly text: string
}

export interface StepItem {
  readonly title: string
  readonly duration?: string
  readonly text: string
}

export interface QuestionItem {
  readonly question: string
  readonly answer: string
}

/** A heading and a grid of tilting icon cards. Dark sections get the neon backdrop. */
export function FeatureSection({
  id,
  items,
  lede,
  title,
  tone = 'light',
}: {
  id: string
  items: readonly FeatureItem[]
  lede?: string
  title: string
  tone?: 'dark' | 'light'
}) {
  const dark = tone === 'dark'
  return (
    <section
      aria-labelledby={id}
      className={dark ? 'studio-section studio-section--night tone-dark neon-host' : 'studio-section tone-light'}
    >
      {dark ? <NeonLines count={5} /> : null}
      <div className="studio-container">
        <Reveal className="studio-heading">
          <h2 className="studio-title" id={id}>
            {title}
          </h2>
          {lede ? <p className="studio-lede">{lede}</p> : null}
        </Reveal>
        <ul className="feature-grid">
          {items.map((item, index) => (
            <li key={item.title} style={{ '--i': index } as CSSProperties}>
              <TiltCard className="feature-card">
                <span className="feature-card__icon">
                  <Glyph name={item.icon} size={22} />
                </span>
                <h3 className="feature-card__title">{item.title}</h3>
                <p className="feature-card__text">{item.text}</p>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** The sticky stacked process cards from the homepage, with any steps. */
export function StepsSection({
  id,
  lede,
  steps,
  title,
}: {
  id: string
  lede?: string
  steps: readonly StepItem[]
  title: string
}) {
  return (
    <section aria-labelledby={id} className="studio-section tone-light">
      <div className="studio-container process">
        <div className="process__intro">
          <h2 className="studio-title" id={id}>
            {title}
          </h2>
          {lede ? <p className="studio-lede">{lede}</p> : null}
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

/** A short FAQ block in the homepage style. */
export function QuestionsSection({
  id,
  items,
  lede,
  title,
}: {
  id: string
  items: readonly QuestionItem[]
  lede?: string
  title: string
}) {
  return (
    <section aria-labelledby={id} className="studio-section studio-section--raised tone-light">
      <div className="studio-container faq">
        <div className="faq__aside">
          <h2 className="studio-title" id={id}>
            {title}
          </h2>
          {lede ? <p className="studio-lede">{lede}</p> : null}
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

/** A large statement on a dark band: one idea, set big. */
export function StatementSection({ id, text, title }: { id: string; text: string; title: string }) {
  return (
    <section aria-labelledby={id} className="studio-section studio-section--night tone-dark neon-host statement">
      <NeonLines count={6} />
      <div className="studio-container">
        <h2 className="statement__label" id={id}>
          {title}
        </h2>
        <p className="statement__text">
          {text.split(' ').map((word, index, words) => (
            <Fragment key={`${word}-${index}`}>
              <span className="statement__word" style={{ '--w': index / words.length } as CSSProperties}>
                {word}
              </span>{' '}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  )
}
