import { Container } from '../layout/container'
import { Section } from '../layout/section'
import { Reveal } from '../motion/Reveal'
import { StaggerReveal } from '../motion/StaggerReveal'
import { Heading, Text } from '../ui/typography'
import { homepageContent } from '../../config/homepage'

export function CultureSection() {
  const { heading, introduction, statements } = homepageContent.culture

  return (
    <Section id="culture" tone="alternate">
      <Container>
        <Reveal>
          <div>
            <p className="mb-7 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-ui-muted">
              People and culture
            </p>
            <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
              <Heading as={2} size="display" className="max-w-[11ch] lg:col-span-8">
                {heading}
              </Heading>
              <Text muted className="max-w-xl lg:col-span-4" size="lead">
                {introduction}
              </Text>
            </div>
          </div>
        </Reveal>

        <StaggerReveal className="mt-12 grid border-y border-ui-border md:grid-cols-3 lg:mt-16">
              {statements.map((statement) => (
                <article
                  className="group border-b border-ui-border py-6 last:border-b-0 md:border-b-0 md:border-r md:px-7 md:py-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
                  key={statement.title}
                >
                  <span aria-hidden="true" className="mb-8 block h-1 w-10 bg-brand-lime transition-[width] duration-300 group-hover:w-16 motion-reduce:transition-none" />
                  <Heading as={3} size="h4" className="mb-3 text-lg sm:text-xl">
                    {statement.title}
                  </Heading>
                  <Text muted className="max-w-md">
                    {statement.description}
                  </Text>
                </article>
              ))}
        </StaggerReveal>
      </Container>
    </Section>
  )
}
