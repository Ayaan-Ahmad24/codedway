import { Container } from '@/components/layout/container'
import { ButtonLink } from '@/components/ui/button'
import { Heading, Text } from '@/components/ui/typography'

interface ContactBandProps {
  heading?: string
  label?: string
}

export function ContactBand({
  heading = 'Bring the challenge. We’ll help make the path clear.',
  label = "Let's talk",
}: ContactBandProps) {
  return (
    <section className="border-y border-ui-inverse-border bg-ui-inverse py-16 text-ui-inverse-text md:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.42fr)] md:items-end">
          <div>
            <Heading as={2} className="max-w-3xl !text-ui-inverse-text" size="h2">
              {heading}
            </Heading>
            <Text className="mt-5 max-w-xl !text-ui-inverse-muted">
              Share what you are working through, and we can begin with a focused conversation.
            </Text>
            <ButtonLink className="mt-8" href="/contact" size="lg">
              {label}
              <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
          <div aria-hidden="true" className="hidden justify-end md:flex">
            <span className="h-px w-40 bg-brand-lime" />
            <span className="-ml-px -mt-3 size-6 border-r-2 border-t-2 border-brand-lime" />
          </div>
        </div>
      </Container>
    </section>
  )
}

