import Link from 'next/link'

import { ArrowIcon } from '@/components/studio/icons'
import { Magnetic } from '@/components/studio/Magnetic'
import { Spotlight } from '@/components/studio/Spotlight'
import { siteFacts } from '@/config/site'

interface ContactBandProps {
  heading?: string
  label?: string
}

export function ContactBand({ heading = 'Have something to build?', label = 'Start a project' }: ContactBandProps) {
  return (
    <section aria-label="Start a project" className="closing">
      <Spotlight className="closing__inner">
        <div className="studio-container closing__content closing__content--band">
          <h2 className="closing__title closing__title--band">{heading}</h2>
          <p className="closing__lede">Tell us about it. You will hear back {siteFacts.responseTime}.</p>
          <div className="hero-studio__actions">
            <Magnetic>
              <Link className="studio-button studio-button--primary" href="/contact">
                <span>{label}</span>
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
