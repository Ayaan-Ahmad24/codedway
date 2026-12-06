import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Heading, Text } from '@/components/ui/typography'

export interface LegalSection {
  body: readonly string[]
  heading: string
}

export function LegalPage({
  introduction,
  sections,
  title,
}: {
  introduction: string
  sections: readonly LegalSection[]
  title: string
}) {
  return (
    <main id="top">
      <Section spacing="roomy">
        <Container size="content">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-ui-muted">
            Legal information
          </p>
          <Heading as={1} className="mt-6" size="display">{title}</Heading>
          <Text className="mt-7 max-w-3xl" muted size="lead">{introduction}</Text>
          <div className="mt-10 border-l-4 border-brand-lime bg-ui-alternate px-5 py-4">
            <p className="font-heading text-sm font-bold text-ui-text">Draft pending legal review</p>
            <p className="mt-2 text-sm leading-6 text-ui-muted">
              This text documents the website’s current technical behavior but has not been approved as legal advice or a final company policy.
            </p>
          </div>

          <div className="mt-14 grid gap-12">
            {sections.map((section) => (
              <section className="border-t border-ui-border pt-7" key={section.heading}>
                <Heading as={2} size="h3">{section.heading}</Heading>
                <div className="mt-5 grid gap-4">
                  {section.body.map((paragraph) => <Text key={paragraph}>{paragraph}</Text>)}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  )
}
