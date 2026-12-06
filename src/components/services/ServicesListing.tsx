import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Reveal } from '@/components/motion/Reveal'
import { StaggerReveal } from '@/components/motion/StaggerReveal'
import { ButtonLink } from '@/components/ui/button'
import { TextLink } from '@/components/ui/link'
import { Heading, Text } from '@/components/ui/typography'
import type { Service } from '@/payload-types'

import { ContactBand } from '../content/ContactBand'
import { EditorialEyebrow } from '../content/EditorialEyebrow'

const categoryLabels: Record<Service['category'], string> = {
  strategy: 'Strategy & discovery',
  design: 'Experience design',
  engineering: 'Product engineering',
  platforms: 'Platforms & systems',
}

export function ServicesListing({ services }: { services: Service[] }) {
  return (
    <main id="top">
      <Section className="border-b border-ui-border" spacing="roomy">
        <Container>
          <div className="max-w-4xl">
            <EditorialEyebrow>Services</EditorialEyebrow>
            <Heading as={1} className="mt-7 max-w-3xl" size="display">
              Expertise shaped around the work.
            </Heading>
            <Text className="mt-7 max-w-2xl" muted size="lead">
              Clear product, design, and engineering support—described precisely and published only
              when it is ready.
            </Text>
            <ButtonLink className="mt-9" href="mailto:hello@codedway.com" size="lg">
              Discuss your project
              <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          {services.length > 0 ? (
            <StaggerReveal className="border-t border-ui-border">
              {services.map((service, index) => (
                <article
                  className="grid gap-6 border-b border-ui-border py-9 md:grid-cols-[5rem_minmax(0,1fr)_minmax(15rem,0.65fr)] md:items-start md:py-12"
                  key={service.id}
                >
                  <span className="font-heading text-xs font-bold tracking-[0.18em] text-ui-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <EditorialEyebrow>{categoryLabels[service.category]}</EditorialEyebrow>
                    <Heading as={2} className="mt-4" size="h3">
                      {service.name}
                    </Heading>
                  </div>
                  <div>
                    <Text muted>{service.summary}</Text>
                    <TextLink className="mt-4" href={`/services/${service.slug}`}>
                      Explore this service <span aria-hidden="true">↗</span>
                    </TextLink>
                  </div>
                </article>
              ))}
            </StaggerReveal>
          ) : (
            <Reveal>
              <div className="grid gap-10 border-y border-ui-border py-12 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.6fr)] md:py-16">
                <Heading as={2} className="max-w-2xl" size="h2">
                  Service details are being prepared with care.
                </Heading>
                <div className="border-l border-ui-border pl-6 md:pl-8">
                  <Text muted>
                    Published service details will appear here as they are approved. Have a specific
                    challenge? We are still open to a useful first conversation.
                  </Text>
                  <TextLink className="mt-4" href="mailto:hello@codedway.com">
                    Start a conversation <span aria-hidden="true">↗</span>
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

