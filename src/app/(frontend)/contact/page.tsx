import type { Metadata } from 'next'

import { ContactForm } from '@/components/contact/ContactForm'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Heading, Text } from '@/components/ui/typography'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Tell Codedway about the digital product, platform, or software challenge you are working through.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact | Codedway',
    description: 'Start a focused conversation about your digital product or software challenge.',
    type: 'website',
    url: '/contact',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Codedway',
    description: 'Start a focused conversation about your digital product or software challenge.',
  },
}

export default function ContactPage() {
  return (
    <main id="top">
      <Section spacing="roomy">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,0.72fr)_minmax(24rem,1fr)] lg:gap-20">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-ui-muted">Contact</p>
              <Heading as={1} className="mt-6 max-w-3xl" size="display">
                Bring the challenge. We’ll help make the path clear.
              </Heading>
              <Text className="mt-7 max-w-xl" muted size="lead">
                Share what you are working through. We will review the context and respond if Codedway looks like a useful fit.
              </Text>
              <Text className="mt-8 max-w-xl" muted>
                Prefer email? Write to{' '}
                <a className="font-semibold text-ui-text underline underline-offset-4" href="mailto:hello@codedway.com">
                  hello@codedway.com
                </a>.
              </Text>
            </div>
            <div className="border-t border-ui-border pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  )
}
