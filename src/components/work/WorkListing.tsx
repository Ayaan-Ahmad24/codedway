import Link from 'next/link'

import { ArrowIcon } from '@/components/studio/icons'
import { WorkGrid } from '@/components/studio/HomeSections'
import { Magnetic } from '@/components/studio/Magnetic'
import { PageHero } from '@/components/studio/PageHero'
import { sampleProjects, showSampleContent } from '@/content/sample'
import { projectToWorkItem } from '@/lib/showcase'
import type { Project } from '@/payload-types'

import { ContactBand } from '../content/ContactBand'

export function WorkListing({ projects }: { projects: Project[] }) {
  const items = projects.length ? projects.map(projectToWorkItem) : showSampleContent ? sampleProjects : []

  return (
    <main id="top">
      <PageHero
        accentLast
        actions={
          <Magnetic>
            <Link className="studio-button studio-button--primary" href="/contact">
              <span>Start a project</span>
              <ArrowIcon />
            </Link>
          </Magnetic>
        }
        lede="Case studies are published only once the client has approved their name, the work and the results."
        title="Work we can show you."
        visual="slides"
      />

      <section aria-label="Case studies" className="page-body studio-section--night">
        <div className="studio-container">
          {items.length > 0 ? (
            <WorkGrid headingLevel={2} projects={items} />
          ) : (
            <div className="empty-state empty-state--night">
              <h2>Case studies are on their way.</h2>
              <p>
                We publish a case study only after the client approves it. Ask us on a call and we will walk you
                through work relevant to your project.
              </p>
              <Link className="studio-button studio-button--primary" href="/contact">
                <span>Book a call</span>
                <ArrowIcon />
              </Link>
            </div>
          )}
        </div>
      </section>

      <ContactBand />
    </main>
  )
}
