import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { EditorialEyebrow } from '@/components/content/EditorialEyebrow'
import { Heading } from '@/components/ui/typography'
import { isJobAcceptingApplications } from '@/lib/cms/jobs'
import { PageHero } from '@/components/studio/PageHero'
import type { Job } from '@/payload-types'
import { ArrowIcon } from '@/components/studio/icons'
import { FeatureSection, StepsSection } from '@/components/studio/PageSections'
import type { CareersContent } from '@/lib/cms/globals'

import { ContactBand } from '../content/ContactBand'

const employmentLabels: Record<Job['employmentType'], string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  contract: 'Contract',
  temporary: 'Temporary',
  internship: 'Internship',
}

export function CareersListing({ content, email, jobs }: { content: CareersContent; email: string; jobs: Job[] }) {
  return (
    <main id="top">
      <PageHero
        accentLast
        lede={content.hero.lede}
        title={content.hero.title}
        video={{ deep: true, poster: content.hero.poster, src: content.hero.video }}
        visual="video"
      />

      <FeatureSection
        id="careers-life"
        items={content.values.items}
        lede={content.values.lede}
        title={content.values.title}
      />

      <Section tone="surface">
        <Container>
          {jobs.length ? (
            <div className="border-t border-ui-border">
              {jobs.map((job) => {
                const accepting = isJobAcceptingApplications(job)
                return (
                  <article className="grid gap-5 border-b border-ui-border py-8 md:grid-cols-[minmax(0,1fr)_minmax(16rem,.65fr)_auto] md:items-center" key={job.id}>
                    <div>
                      <EditorialEyebrow>{job.department}</EditorialEyebrow>
                      <Heading as={2} className="mt-3" size="h3">{job.title}</Heading>
                    </div>
                    <p className="text-sm leading-6 text-ui-muted">{job.location}, {job.workMode}, {employmentLabels[job.employmentType]}</p>
                    <Link className="studio-button studio-button--outline self-start md:self-center" href={`/careers/${job.slug}`}>
                      <span>{accepting ? 'View role' : 'View closed role'}</span>
                      <ArrowIcon />
                    </Link>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="empty-state">
              <h2>{content.empty.title}</h2>
              <p>
                {content.empty.lede}{' '}
                <a className="text-link" href={`mailto:${email}`}>
                  {email}
                </a>
              </p>
            </div>
          )}
        </Container>
      </Section>

      <StepsSection
        id="careers-steps"
        lede={content.hiring.lede}
        steps={content.hiring.steps}
        title={content.hiring.title}
      />

      <ContactBand heading="No role that fits yet?" label="Introduce yourself" />
    </main>
  )
}
