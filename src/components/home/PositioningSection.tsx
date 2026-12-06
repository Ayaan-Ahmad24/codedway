import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { StaggerReveal } from '@/components/motion/StaggerReveal'
import { Heading, Text } from '@/components/ui/typography'
import { homepageContent } from '@/config/homepage'

export function PositioningSection() {
  const { heading, introduction, statements } = homepageContent.positioning

  return (
    <Section className="anchor-section positioning-section relative overflow-hidden border-t border-ui-inverse-border" id="about" spacing="roomy" tone="dark">
      <div aria-hidden="true" className="absolute inset-y-0 left-[52%] hidden w-px bg-brand-white/15 lg:block" />
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="mb-6 font-body text-xs font-semibold uppercase tracking-[0.24em] text-ui-inverse-muted">
                A clearer way forward
              </p>
              <Heading
                className="max-w-[10ch] text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.96] tracking-[-0.055em] text-ui-inverse-text"
                size="display"
              >
                {heading}
              </Heading>
            </div>
            <div className="flex items-end lg:col-span-6 lg:pl-10">
              <Text className="max-w-xl text-ui-inverse-muted" size="lead">
                {introduction}
              </Text>
            </div>
        </div>

        <StaggerReveal className="mt-14 grid border-t border-ui-inverse-border md:grid-cols-3 lg:mt-20">
          {statements.map((statement, index) => (
            <article
              className="border-b border-ui-inverse-border py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              key={statement.title}
            >
              <span className="font-body text-xs font-semibold tracking-[0.18em] text-brand-lime">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold tracking-[-0.025em] text-ui-inverse-text">
                {statement.title}
              </h3>
              <p className="mt-3 max-w-xs font-body text-sm leading-6 text-ui-inverse-muted">
                {statement.description}
              </p>
            </article>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  )
}
