import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { EditorialEyebrow } from '@/components/content/EditorialEyebrow'
import { Heading } from '@/components/ui/typography'
import { isJobAcceptingApplications } from '@/lib/cms/jobs'
import { PageHero } from '@/components/studio/PageHero'
import type { Job } from '@/payload-types'
import { ArrowIcon } from '@/components/studio/icons'

const employmentLabels: Record<Job['employmentType'], string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  contract: 'Contract',
  temporary: 'Temporary',
  internship: 'Internship',
}

export function CareersListing({ jobs }: { jobs: Job[] }) {
  return (
    <main id="top">
      <PageHero
        accentLast
        lede="Real openings only, each with the role, location and application deadline written down."
        title="Build useful software with us."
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
              <h2>No open roles right now.</h2>
              <p>
                When a role opens it appears here with the full description and how to apply. Until then you are
                welcome to introduce yourself at codedwayofficial@gmail.com.
              </p>
            </div>
          )}
        </Container>
      </Section>
    </main>
  )
}
