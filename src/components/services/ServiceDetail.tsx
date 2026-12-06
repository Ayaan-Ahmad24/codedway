import { Container, ResponsiveGrid } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Reveal } from '@/components/motion/Reveal'
import { StaggerReveal } from '@/components/motion/StaggerReveal'
import { ButtonLink } from '@/components/ui/button'
import { TextLink } from '@/components/ui/link'
import { Heading, Text } from '@/components/ui/typography'
import type { Service } from '@/payload-types'

import { AssetFigure } from '../content/AssetFigure'
import { ContactBand } from '../content/ContactBand'
import { EditorialEyebrow } from '../content/EditorialEyebrow'

const categoryLabels: Record<Service['category'], string> = {
  strategy: 'Strategy & discovery',
  design: 'Experience design',
  engineering: 'Product engineering',
  platforms: 'Platforms & systems',
}

function NumberedList({ items }: { items: Array<{ item: string; id?: string | null }> }) {
  return (
    <ol className="grid gap-x-10 md:grid-cols-2">
      {items.map((entry, index) => (
        <li className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-current/20 py-5" key={entry.id ?? entry.item}>
          <span className="font-heading text-xs font-bold text-brand-lime">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-heading text-lg font-semibold">{entry.item}</span>
        </li>
      ))}
    </ol>
  )
}

export function ServiceDetail({ service }: { service: Service }) {
  return (
    <main id="top">
      <Section className="border-b border-ui-border" spacing="roomy">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end">
            <div>
              <EditorialEyebrow>Service</EditorialEyebrow>
              <Heading as={1} className="mt-7 max-w-4xl" size="display">
                {service.name}
              </Heading>
              <Text className="mt-7 max-w-2xl" muted size="lead">
                {service.summary}
              </Text>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="mailto:hello@codedway.com" size="lg">
                  Discuss your project <span aria-hidden="true">↗</span>
                </ButtonLink>
                <ButtonLink href="/services" size="lg" variant="secondary">
                  Explore all services
                </ButtonLink>
              </div>
            </div>
            <aside className="border-l border-ui-border pl-6 lg:pl-8" aria-label="Service details">
              <EditorialEyebrow>Service category</EditorialEyebrow>
              <p className="mt-3 font-heading text-lg font-semibold">
                {categoryLabels[service.category]}
              </p>
              <TextLink className="mt-6" href="mailto:hello@codedway.com" muted>
                Ask about this service <span aria-hidden="true">↗</span>
              </TextLink>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <Reveal className="grid gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
            <div>
              <EditorialEyebrow>Overview</EditorialEyebrow>
              <Heading as={2} className="mt-5" size="h2">
                A clear foundation for the work.
              </Heading>
            </div>
            <Text className="whitespace-pre-line border-l border-ui-border pl-6 md:pl-10" muted size="lg">
              {service.description}
            </Text>
          </Reveal>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <EditorialEyebrow className="!text-ui-inverse-muted">Capabilities</EditorialEyebrow>
          <Heading as={2} className="mt-5 max-w-3xl !text-ui-inverse-text" size="h2">
            Core capabilities delivered through this service.
          </Heading>
          <StaggerReveal className="mt-10 text-ui-inverse-text">
            <NumberedList items={service.capabilities} />
          </StaggerReveal>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <EditorialEyebrow>Deliverables</EditorialEyebrow>
          <Heading as={2} className="mt-5 max-w-3xl" size="h2">
            What the engagement can produce.
          </Heading>
          <StaggerReveal className="mt-10">
            <NumberedList items={service.deliverables} />
          </StaggerReveal>
        </Container>
      </Section>

      {service.technologies?.length ? (
        <Section tone="alternate">
          <Container>
            <EditorialEyebrow>Technologies</EditorialEyebrow>
            <Heading as={2} className="mt-5 max-w-2xl" size="h2">
              Technology in service of the work.
            </Heading>
            <ul className="mt-10 flex flex-wrap border-l border-t border-ui-border">
              {service.technologies.map((technology) => (
                <li
                  className="flex min-h-16 items-center gap-3 border-b border-r border-ui-border px-5 font-heading text-sm font-semibold"
                  key={technology.id ?? technology.name}
                >
                  <span aria-hidden="true" className="size-2 bg-brand-lime" />
                  {technology.name}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {service.media?.length ? (
        <Section tone="surface">
          <Container>
            <EditorialEyebrow>Approved media</EditorialEyebrow>
            <ResponsiveGrid className="mt-8" columns={2}>
              {service.media.map((item, index) => (
                <AssetFigure key={item.id ?? item.url} priority={index === 0} {...item} />
              ))}
            </ResponsiveGrid>
          </Container>
        </Section>
      ) : null}

      {service.faqs?.length ? (
        <Section tone="surface">
          <Container size="content">
            <EditorialEyebrow>Frequently asked questions</EditorialEyebrow>
            <Heading as={2} className="mt-5 max-w-2xl" size="h2">
              Useful answers before we begin.
            </Heading>
            <div className="mt-10 border-t border-ui-border">
              {service.faqs.map((faq) => (
                <details className="group border-b border-ui-border" key={faq.id ?? faq.question}>
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 font-heading text-lg font-semibold focus-visible:outline-offset-[-3px] [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span aria-hidden="true" className="text-2xl font-light group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <Text className="max-w-3xl pb-6" muted>
                    {faq.answer}
                  </Text>
                </details>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <ContactBand heading="Ready to explore this service together?" label="Discuss your project" />
    </main>
  )
}

