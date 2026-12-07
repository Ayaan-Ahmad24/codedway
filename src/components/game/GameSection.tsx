import Link from 'next/link'

import { BugSquash } from './BugSquash'

/** The Bug Squash mini game with a short heading, for the homepage and the 404 page. */
export function GameSection({ id = 'bug-squash', title = 'Take a 30-second break.' }: { id?: string; title?: string }) {
  return (
    <section aria-labelledby={`${id}-title`} className="studio-section tone-light game-section" id={id}>
      <div className="studio-container game-section__layout">
        <div className="game-section__copy">
          <h2 className="studio-title" id={`${id}-title`}>
            {title}
          </h2>
          <p className="studio-lede">
            Squash the bugs before they reach checkout. Tap or click them, or tab to one and press Enter.
          </p>
          <p className="game-section__aside">
            Real bugs are less fun.{' '}
            <Link className="text-link" href="/services/care">
              Our care plans
            </Link>{' '}
            catch them before your customers do.
          </p>
        </div>
        <BugSquash />
      </div>
    </section>
  )
}
