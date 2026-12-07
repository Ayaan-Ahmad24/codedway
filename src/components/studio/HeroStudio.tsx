import { Fragment, type CSSProperties } from 'react'
import Link from 'next/link'

import { techStack } from '@/config/site'
import { ArrowIcon } from './icons'
import { Magnetic } from './Magnetic'
import { SignalField } from './SignalField'

export interface HeroContent {
  readonly announcement?: string
  readonly headline: string
  readonly lede: string
  readonly primary: string
  readonly secondary: string
  readonly facts: readonly { label: string; value: string }[]
}

export function HeroStudio({ announcement, facts, headline: title, lede, primary, secondary }: HeroContent) {
  const headline = title.split(/\s+/).filter(Boolean)
  return (
    <section aria-labelledby="hero-title" className="hero-studio">
      <SignalField />

      <div className="studio-container hero-studio__inner">
        <div className="hero-studio__copy">
          {announcement ? <p className="hero-studio__status">{announcement}</p> : null}

          <h1 className="hero-studio__title" id="hero-title">
            {headline.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className="hero-word" style={{ '--i': index } as CSSProperties}>
                  <span>{word}</span>
                </span>
                {index < headline.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </h1>

          <p className="hero-studio__lede">
            {lede}
          </p>

          <div className="hero-studio__actions">
            <Magnetic>
              <Link className="studio-button studio-button--primary" href="/contact">
                <span>{primary}</span>
                <ArrowIcon />
              </Link>
            </Magnetic>
            <Link className="studio-button studio-button--ghost" href="/#process">
              {secondary}
            </Link>
          </div>
        </div>

        <dl className="hero-studio__facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="marquee" aria-label="Technologies we build with">
        <ul className="marquee__track">
          {[...techStack, ...techStack].map((item, index) => (
            <li aria-hidden={index >= techStack.length ? true : undefined} key={`${item}-${index}`}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
