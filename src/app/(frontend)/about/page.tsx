import type { Metadata } from 'next'

import { Container, ResponsiveGrid } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ButtonLink } from '@/components/ui/button'
import { Heading, Text } from '@/components/ui/typography'
import { homepageContent } from '@/config/homepage'

export const metadata: Metadata = {
  title: 'About',
  description: 'How Codedway brings product strategy, experience design, and software engineering together.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About | Codedway',
    description: 'A clear, connected approach to product strategy, experience design, and software engineering.',
    type: 'website',
    url: '/about',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | Codedway',
    description: 'A clear, connected approach to product strategy, experience design, and software engineering.',
  },
}

export default function AboutPage() {
  return (
    <main id="top">
      <Section spacing="roomy">
        <Container>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-ui-muted">About Codedway</p>
          <Heading as={1} className="mt-6 max-w-5xl" size="display">
            Product thinking, experience design, and engineering in one clear conversation.
          </Heading>
          <Text className="mt-8 max-w-3xl" muted size="lead">
            {homepageContent.metadata.description}
          </Text>
        </Container>
      </Section>

      <Section tone="alternate">
        <Container>
          <Heading as={2} className="max-w-3xl" size="h2">How we approach the work</Heading>
          <ResponsiveGrid className="mt-12" columns={3}>
            {homepageContent.positioning.statements.map((statement) => (
              <article className="border-t border-ui-border pt-6" key={statement.title}>
                <Heading as={3} size="h4">{statement.title}</Heading>
                <Text className="mt-4" muted>{statement.description}</Text>
              </article>
            ))}
          </ResponsiveGrid>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <Heading as={2} className="max-w-3xl !text-ui-inverse-text" size="h2">
                Good work is a human practice.
              </Heading>
              <Text className="mt-5 max-w-2xl !text-ui-inverse-muted" size="lead">
                {homepageContent.culture.introduction}
              </Text>
            </div>
            <ButtonLink href="/contact" size="lg">Start a conversation</ButtonLink>
          </div>
        </Container>
      </Section>
    </main>
  )
}
