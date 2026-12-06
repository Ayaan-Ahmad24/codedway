import { Container } from '../layout/container'
import { Section } from '../layout/section'
import { Reveal } from '../motion/Reveal'
import { StaggerReveal } from '../motion/StaggerReveal'
import { Heading, Text } from '../ui/typography'
import { homepageContent } from '../../config/homepage'

export function TechnologySection() {
  const { heading, introduction, items } = homepageContent.technology

  return (
    <Section id="technology" tone="light">
      <Container>
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-7 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-ui-muted">
                Technology expertise
              </p>
              <Heading as={2} size="h1" className="max-w-3xl">
                {heading}
              </Heading>
            </div>
            <Text muted className="max-w-xl lg:col-span-4 lg:col-start-9" size="lead">
              {introduction}
            </Text>
          </div>
        </Reveal>

        <StaggerReveal className="mt-10 grid grid-cols-2 border-y border-ui-border sm:mt-14 sm:grid-cols-3 lg:mt-16 lg:grid-cols-6">
          {items.map((item, index) => (
            <div
              className="technology-index group flex min-h-28 flex-col justify-between border-b border-ui-border p-4 odd:border-r sm:min-h-32 sm:border-r sm:p-5 sm:nth-[3n]:border-r-0 sm:nth-last-[-n+3]:border-b-0 lg:min-h-36 lg:border-b-0 lg:nth-[3n]:border-r lg:last:border-r-0"
              key={item}
            >
              <span className="font-heading text-xs font-semibold tracking-[0.18em] text-ui-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex items-end justify-between gap-4">
                <Heading as={3} size="h4" className="text-lg xl:text-xl">
                  {item}
                </Heading>
                <span
                  className="mb-1 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-lime transition-transform duration-300 motion-safe:group-hover:scale-150"
                  aria-hidden="true"
                />
              </div>
            </div>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  )
}
