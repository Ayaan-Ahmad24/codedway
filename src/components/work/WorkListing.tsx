import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Reveal } from '@/components/motion/Reveal'
import { StaggerReveal } from '@/components/motion/StaggerReveal'
import { ButtonLink } from '@/components/ui/button'
import { TextLink } from '@/components/ui/link'
import { Heading, Text } from '@/components/ui/typography'
import type { Project } from '@/payload-types'

import { ContactBand } from '../content/ContactBand'
import { EditorialEyebrow } from '../content/EditorialEyebrow'

export function WorkListing({ projects }: { projects: Project[] }) {
  return (
    <main id="top">
      <Section className="border-b border-ui-border" spacing="roomy">
        <Container>
          <EditorialEyebrow>Selected work</EditorialEyebrow>
          <Heading as={1} className="mt-7 max-w-4xl" size="display">
            Verified work, shared with care.
          </Heading>
          <Text className="mt-7 max-w-2xl" muted size="lead">
            Approved case studies appear here only when the work, identity, and outcomes are cleared
            for publication.
          </Text>
          <ButtonLink className="mt-9" href="mailto:hello@codedway.com" size="lg">
            Start a conversation <span aria-hidden="true">↗</span>
          </ButtonLink>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          {projects.length > 0 ? (
            <StaggerReveal className="border-t border-ui-border">
              {projects.map((project, index) => (
                <article
                  className="grid gap-6 border-b border-ui-border py-10 md:grid-cols-[5rem_minmax(0,0.9fr)_minmax(15rem,0.7fr)] md:py-14"
                  key={project.id}
                >
                  <span className="font-heading text-xs font-bold tracking-[0.18em] text-ui-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <EditorialEyebrow>Case study</EditorialEyebrow>
                    <Heading as={2} className="mt-4" size="h2">
                      {project.title}
                    </Heading>
                    {project.client?.name ? (
                      <p className="mt-4 text-sm font-semibold text-ui-muted">For {project.client.name}</p>
                    ) : null}
                  </div>
                  <div>
                    <Text muted>{project.summary}</Text>
                    <TextLink className="mt-5" href={`/work/${project.slug}`}>
                      Read the case study <span aria-hidden="true">↗</span>
                    </TextLink>
                  </div>
                </article>
              ))}
            </StaggerReveal>
          ) : (
            <Reveal>
              <div className="grid gap-10 border-y border-ui-border py-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:py-16">
                <Heading as={2} className="max-w-xl" size="h2">
                  Quality requires care.
                </Heading>
                <div className="border-l border-ui-border pl-6 md:pl-10">
                  <Text muted size="lg">
                    We publish work only with permission and when the full story can be told
                    accurately. Approved case studies will appear here when they are ready.
                  </Text>
                  <TextLink className="mt-5" href="mailto:hello@codedway.com">
                    Discuss your project <span aria-hidden="true">↗</span>
                  </TextLink>
                </div>
              </div>
            </Reveal>
          )}
        </Container>
      </Section>

      <ContactBand />
    </main>
  )
}

