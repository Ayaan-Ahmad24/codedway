import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ButtonLink } from '@/components/ui/button'
import { Heading, Text } from '@/components/ui/typography'

export default function NotFound() {
  return (
    <main id="top">
      <Section spacing="roomy">
        <Container size="content">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-ui-muted">404</p>
          <Heading as={1} className="mt-6 max-w-3xl" size="display">
            This page is not available.
          </Heading>
          <Text className="mt-7 max-w-xl" muted size="lead">
            The content may be unpublished, moved, or no longer available.
          </Text>
          <ButtonLink className="mt-9" href="/" size="lg">
            Return home
          </ButtonLink>
        </Container>
      </Section>
    </main>
  )
}

