import { Fragment, type CSSProperties } from 'react'
import Link from 'next/link'

import { siteFacts, techStack } from '@/config/site'
import { showSampleContent } from '@/content/sample'
import { ArrowIcon } from './icons'
import { Magnetic } from './Magnetic'
import { SignalField } from './SignalField'

const headline = ['Software', 'that', 'earns', 'its', 'keep.']

export function HeroStudio() {
  return (
    <section aria-labelledby="hero-title" className="hero-studio">
      <SignalField />

      <div className="studio-container hero-studio__inner">
        <div className="hero-studio__copy">
          {showSampleContent ? (
            <p className="hero-studio__status">
              Booking two new projects for early 2027
            </p>
          ) : null}

          <h1 className="hero-studio__title" id="hero-title">
            {headline.map((word, index) => (
              <Fragment key={word}>
                <span className="hero-word" style={{ '--i': index } as CSSProperties}>
                  <span>{word}</span>
                </span>
                {index < headline.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </h1>

          <p className="hero-studio__lede">
            Senior designers and engineers building web, mobile and AI products.
          </p>

          <div className="hero-studio__actions">
            <Magnetic>
              <Link className="studio-button studio-button--primary" href="/contact">
                <span>Start a project</span>
                <ArrowIcon />
              </Link>
            </Magnetic>
            <Link className="studio-button studio-button--ghost" href="/#process">
              How we work
            </Link>
          </div>
        </div>

        <div aria-hidden="true" className="mark-slot mark-slot--hero" data-orb-anchor="" data-tone="dark" />

        <dl className="hero-studio__facts">
          <div>
            <dt>Based in</dt>
            <dd>{siteFacts.country}, working worldwide</dd>
          </div>
          <div>
            <dt>Replies</dt>
            <dd>{siteFacts.responseTime}</dd>
          </div>
          <div>
            <dt>You own</dt>
            <dd>All code, designs and accounts</dd>
          </div>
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
