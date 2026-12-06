import { RichText } from '@payloadcms/richtext-lexical/react'

import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { EditorialEyebrow } from '@/components/content/EditorialEyebrow'
import { Heading, Text } from '@/components/ui/typography'
import { isJobAcceptingApplications } from '@/lib/cms/jobs'
import type { Job } from '@/payload-types'

import { ApplicationForm } from './ApplicationForm'

function Requirements({ heading, items }: { heading: string; items: Job['requirements'] }) {
  return (
    <div>
      <Heading as={2} size="h3">{heading}</Heading>
      <ul className="mt-6 border-t border-ui-border">
        {items.map((entry) => <li className="grid grid-cols-[1rem_1fr] gap-4 border-b border-ui-border py-4" key={entry.id ?? entry.item}><span aria-hidden="true" className="mt-2 size-2 bg-brand-lime" />{entry.item}</li>)}
      </ul>
    </div>
  )
}

export function JobDetail({ job }: { job: Job }) {
  const accepting = isJobAcceptingApplications(job)
  const deadline = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(job.applicationDeadline))

  return (
    <main id="top">
      <Section className="border-b border-ui-border" spacing="roomy">
        <Container>
          <EditorialEyebrow>{job.department}</EditorialEyebrow>
          <Heading as={1} className="mt-7 max-w-4xl" size="display">{job.title}</Heading>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-ui-muted">
            <span>{job.location}</span><span>{job.workMode}</span><span>{job.employmentType}</span>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container size="content">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <RichText className="article-prose" data={job.description} />
            <aside className="border-l border-ui-border pl-6" aria-label="Application details">
              <EditorialEyebrow>Status</EditorialEyebrow>
              <p className="mt-3 font-heading text-xl font-semibold">{accepting ? 'Applications open' : 'Applications closed'}</p>
              <Text className="mt-4" muted>Application deadline: <time dateTime={job.applicationDeadline}>{deadline}</time></Text>
            </aside>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <Requirements heading="Responsibilities" items={job.responsibilities} />
            <Requirements heading="Requirements" items={job.requirements} />
          </div>
        </Container>
      </Section>

      <Section id="apply" tone={accepting ? 'alternate' : 'dark'}>
        <Container size="content">
          {accepting ? (
            <>
              <EditorialEyebrow>Apply</EditorialEyebrow>
              <Heading className="mt-5" size="h2">Apply for {job.title}</Heading>
              <Text className="mt-5 max-w-2xl" muted>Your application is sent directly to the recruitment mailbox and is not retained in the website database.</Text>
              <ApplicationForm jobSlug={job.slug} jobTitle={job.title} />
            </>
          ) : (
            <>
              <EditorialEyebrow className="!text-ui-inverse-muted">Applications closed</EditorialEyebrow>
              <Heading className="mt-5 !text-ui-inverse-text" size="h2">This role is not accepting applications.</Heading>
              <p className="mt-5 max-w-2xl text-ui-inverse-muted">The position remains available for reference, but the application form is disabled.</p>
            </>
          )}
        </Container>
      </Section>
    </main>
  )
}
