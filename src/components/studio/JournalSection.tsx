import Link from 'next/link'

import { GuideCard } from '@/components/insights/GuideCard'
import { Reveal } from '@/components/motion/Reveal'
import { guides } from '@/content/guides'

import { ArrowIcon } from './icons'

/** Homepage teaser for the three newest guides. */
export function JournalSection() {
  const latest = guides.slice(0, 3)
  if (!latest.length) return null

  return (
    <section aria-labelledby="journal-title" className="studio-section tone-light" id="journal">
      <div className="studio-container">
        <Reveal className="studio-heading studio-heading--split">
          <h2 className="studio-title" id="journal-title">
            Plain advice before you spend a rupee.
          </h2>
          <div className="journal-head">
            <p className="studio-lede">Guides on briefs, budgets, stacks and AI, written by the people who build the products.</p>
            <Link className="studio-button studio-button--outline" href="/insights">
              <span>All guides</span>
              <ArrowIcon />
            </Link>
          </div>
        </Reveal>
        <ul className="guide-grid">
          {latest.map((guide, index) => (
            <li key={guide.slug}>
              <GuideCard guide={guide} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
