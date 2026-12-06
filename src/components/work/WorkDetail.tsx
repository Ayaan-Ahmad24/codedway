import { Container, ResponsiveGrid } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ButtonLink } from '@/components/ui/button'
import { TextLink } from '@/components/ui/link'
import { Heading, Text } from '@/components/ui/typography'
import type { Project, Service } from '@/payload-types'

import { AssetFigure } from '../content/AssetFigure'
import { ContactBand } from '../content/ContactBand'
import { EditorialEyebrow } from '../content/EditorialEyebrow'

interface WorkDetailProps {
  project: Project
  relatedServices: Service[]
}

export function WorkDetail({ project, relatedServices }: WorkDetailProps) {
  return (
    <main id="top">
      <Section className="border-b border-ui-border" spacing="roomy">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(20rem,0.6fr)] lg:items-center">
            <div>
              <EditorialEyebrow>Case study</EditorialEyebrow>
              <Heading as={1} className="mt-7" size="display">
                {project.title}
              </Heading>
              <Text className="mt-7 max-w-2xl" muted size="lead">
                {project.summary}
              </Text>
              {project.client?.name ? (
                <p className="mt-5 font-heading text-sm font-semibold text-ui-muted">
                  Published with permission from {project.client.name}
                </p>
              ) : null}
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="mailto:hello@codedway.com" size="lg">
                  Plan a project <span aria-hidden="true">↗</span>
                </ButtonLink>
                <ButtonLink href="/work" size="lg" variant="secondary">
                  View all work
                </ButtonLink>
              </div>
            </div>
            {project.media?.[0] ? <AssetFigure priority {...project.media[0]} /> : null}
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <div className="grid gap-10 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
            <div>
              <EditorialEyebrow className="!text-ui-inverse-muted">The brief</EditorialEyebrow>
              <Heading as={2} className="mt-5 !text-ui-inverse-text" size="h2">
                Context before conclusions.
              </Heading>
            </div>
            <Text className="whitespace-pre-line border-l border-ui-inverse-border pl-6 !text-ui-inverse-muted md:pl-10" size="lg">
              {project.description}
            </Text>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <EditorialEyebrow>Scope</EditorialEyebrow>
          <Heading as={2} className="mt-5 max-w-2xl" size="h2">
            What the work covered.
          </Heading>
          <ol className="mt-10 grid gap-x-10 md:grid-cols-2">
            {project.scope.map((entry, index) => (
              <li className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-ui-border py-5" key={entry.id ?? entry.item}>
                <span className="font-heading text-xs font-bold text-ui-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-heading text-lg font-semibold">{entry.item}</span>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {project.media && project.media.length > 1 ? (
        <Section tone="alternate">
          <Container>
            <EditorialEyebrow>Approved project media</EditorialEyebrow>
            <ResponsiveGrid className="mt-8" columns={2}>
              {project.media.slice(1).map((item) => (
                <AssetFigure key={item.id ?? item.url} {...item} />
              ))}
            </ResponsiveGrid>
          </Container>
        </Section>
      ) : null}

      {project.outcomes?.length ? (
        <Section tone="surface">
          <Container>
            <EditorialEyebrow>Verified outcomes</EditorialEyebrow>
            <Heading as={2} className="mt-5 max-w-2xl" size="h2">
              Outcomes stated without embellishment.
            </Heading>
            <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
              {project.outcomes.map((outcome) => (
                <li className="border-t border-ui-border py-6" key={outcome.id ?? outcome.statement}>
                  <Text size="lg">{outcome.statement}</Text>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {relatedServices.length ? (
        <Section tone="dark">
          <Container>
            <EditorialEyebrow className="!text-ui-inverse-muted">Related services</EditorialEyebrow>
            <Heading as={2} className="mt-5 !text-ui-inverse-text" size="h2">
              Capabilities that supported the work.
            </Heading>
            <div className="mt-9 grid gap-x-8 border-t border-ui-inverse-border md:grid-cols-2">
              {relatedServices.map((service) => (
                <TextLink
                  className="min-h-16 border-b border-ui-inverse-border !text-ui-inverse-text"
                  href={`/services/${service.slug}`}
                  key={service.id}
                >
                  {service.name} <span aria-hidden="true">↗</span>
                </TextLink>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <ContactBand heading="Have a project that needs a clear path forward?" label="Plan a project" />
    </main>
  )
}

