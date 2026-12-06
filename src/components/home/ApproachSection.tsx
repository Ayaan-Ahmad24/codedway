import { Container } from '../layout/container'
import { Section } from '../layout/section'
import { Reveal } from '../motion/Reveal'
import { StaggerReveal } from '../motion/StaggerReveal'
import { Heading, Text } from '../ui/typography'
import { homepageContent } from '../../config/homepage'

export function ApproachSection() {
  const { heading, introduction, steps } = homepageContent.approach

  return (
    <Section id="approach" tone="dark">
      <Container>
        <Reveal>
          <div>
            <p className="mb-7 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-ui-inverse-muted">
              Our development approach
            </p>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <Heading as={2} size="h1" className="max-w-3xl text-ui-inverse-text lg:col-span-7">
                {heading}
              </Heading>
              <Text className="max-w-xl text-ui-inverse-muted lg:col-span-4 lg:col-start-9" size="lead">
                {introduction}
              </Text>
            </div>
          </div>
        </Reveal>

        <div className="approach-field relative mt-12 lg:mt-20">
          <svg aria-hidden="true" className="absolute inset-x-0 top-8 hidden h-24 w-full md:block" fill="none" preserveAspectRatio="none" viewBox="0 0 1000 100">
            <path className="approach-route-muted" d="M8 62C176 6 292 94 458 48S736 12 992 58" pathLength="1" />
            <path className="approach-route" d="M8 62C176 6 292 94 458 48S736 12 992 58" pathLength="1" />
          </svg>
          <StaggerReveal className="relative grid md:grid-cols-4 md:gap-7">
          {steps.map((step) => (
            <article
              className="approach-step group relative border-l border-ui-inverse-border py-6 pl-8 last:pb-0 md:border-l-0 md:pb-0 md:pl-0 md:pt-0 md:even:mt-16"
              key={step.number}
            >
              <span className="mb-2 block font-heading text-xs font-semibold tracking-[0.18em] text-brand-lime md:mb-14">{step.number}</span>
              <Heading as={3} size="h4" className="text-ui-inverse-text">
                {step.title}
              </Heading>
              <Text className="mt-3 text-ui-inverse-muted">{step.description}</Text>
            </article>
          ))}
          </StaggerReveal>
        </div>
      </Container>
    </Section>
  )
}
