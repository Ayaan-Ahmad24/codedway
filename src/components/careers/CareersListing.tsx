import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { EditorialEyebrow } from '@/components/content/EditorialEyebrow'
import { Heading, Text } from '@/components/ui/typography'
import { isJobAcceptingApplications } from '@/lib/cms/jobs'
import type { Job } from '@/payload-types'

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
      <Section className="border-b border-ui-border" spacing="roomy">
        <Container>
          <EditorialEyebrow>Careers</EditorialEyebrow>
          <Heading as={1} className="mt-7 max-w-4xl" size="display">Build useful technology with thoughtful people.</Heading>
          <Text className="mt-7 max-w-2xl" muted size="lead">Genuine openings are published here with clear expectations, working arrangements, and application deadlines.</Text>
        </Container>
      </Section>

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
                    <p className="text-sm leading-6 text-ui-muted">{job.location} · {job.workMode} · {employmentLabels[job.employmentType]}</p>
                    <Link className="animated-underline min-h-11 self-start font-semibold md:self-center" href={`/careers/${job.slug}`}>
                      {accepting ? 'View role' : 'View closed role'} <span aria-hidden="true">↗</span>
                    </Link>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="border-y border-ui-border py-12">
              <Heading as={2} size="h3">There are no published openings right now.</Heading>
              <Text className="mt-4 max-w-2xl" muted>When a genuine role is approved, the full position and application details will appear here.</Text>
            </div>
          )}
        </Container>
      </Section>
    </main>
  )
}
