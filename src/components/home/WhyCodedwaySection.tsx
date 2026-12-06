import { Container } from '../layout/container'
import { Section } from '../layout/section'
import { Reveal } from '../motion/Reveal'
import { StaggerReveal } from '../motion/StaggerReveal'
import { Heading, Text } from '../ui/typography'
import { homepageContent } from '../../config/homepage'

export function WhyCodedwaySection() {
  const { heading, statements } = homepageContent.why

  return (
    <Section id="why-codedway" tone="canvas">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <p className="mb-7 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-ui-muted">
              Why Codedway
            </p>
            <Heading as={2} size="display" className="max-w-[10ch]">
              {heading}
            </Heading>
            <p aria-hidden="true" className="mt-8 hidden font-heading text-[clamp(4rem,11vw,9rem)] font-bold leading-[0.78] tracking-[-0.08em] text-ui-alternate sm:block">
              Clear.
            </p>
          </Reveal>

          <StaggerReveal className="self-end border-t border-ui-border lg:col-span-5">
            {statements.map((statement) => (
              <article
                className="group grid grid-cols-[1rem_1fr] gap-5 border-b border-ui-border py-6 sm:py-7"
                key={statement.title}
              >
                <span aria-hidden="true" className="mt-2 size-2 bg-ui-border transition-colors duration-200 group-hover:bg-brand-lime motion-reduce:transition-none" />
                <div>
                  <Heading as={3} size="h4" className="mb-2 text-lg sm:text-xl">
                    {statement.title}
                  </Heading>
                  <Text muted className="max-w-md">
                    {statement.description}
                  </Text>
                </div>
              </article>
            ))}
          </StaggerReveal>
        </div>
      </Container>
    </Section>
  )
}
