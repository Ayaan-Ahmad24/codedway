import { PageHero } from '@/components/studio/PageHero'
import type { Guide } from '@/content/guides'

import { ContactBand } from '../content/ContactBand'
import { GuideCard } from './GuideCard'

/** The Insights index built from Codedway's guides, shown until CMS articles exist. */
export function GuidesListing({ guides }: { guides: readonly Guide[] }) {
  const [lead, ...rest] = guides
  const categories = Array.from(new Set(guides.map((guide) => guide.category)))

  return (
    <main id="top">
      <PageHero
        accentLast
        aside={
          <dl className="hero-facts">
            <div>
              <dt>Guides</dt>
              <dd>{guides.length} practical reads</dd>
            </div>
            <div>
              <dt>Topics</dt>
              <dd>{categories.join(', ')}</dd>
            </div>
            <div>
              <dt>Written by</dt>
              <dd>The people who build the products</dd>
            </div>
          </dl>
        }
        lede="Plain-English guides for founders and teams planning software: briefs, budgets, stacks, AI and owning what you pay for."
        title="Notes from the workshop."
        visual="lines"
      />

      <section aria-label="Guides" className="studio-section tone-light">
        <div className="studio-container">
          {lead ? (
            <div className="guide-lead">
              <GuideCard featured guide={lead} headingLevel={2} index={0} />
            </div>
          ) : null}
          <ul className="guide-grid">
            {rest.map((guide, index) => (
              <li key={guide.slug}>
                <GuideCard guide={guide} headingLevel={2} index={index + 1} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand heading="Have a question we have not covered?" label="Ask us directly" />
    </main>
  )
}
