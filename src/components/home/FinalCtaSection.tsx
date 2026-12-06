import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Reveal } from '@/components/motion/Reveal'
import { ButtonLink } from '@/components/ui/button'
import { Heading, Text } from '@/components/ui/typography'
import { homepageContent } from '@/config/homepage'

function DirectionPath() {
  return (
    <svg
      aria-hidden="true"
      className="h-auto w-full text-brand-lime"
      fill="none"
      viewBox="0 0 420 220"
    >
      <path
        d="M18 190h146c64 0 93-18 132-61L392 22"
        pathLength="1"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M326 22h66v66"
        stroke="currentColor"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeWidth="3"
      />
    </svg>
  )
}

export function FinalCtaSection() {
  const { heading, introduction, action } = homepageContent.contact

  return (
    <Section className="anchor-section relative isolate overflow-hidden" id="contact" spacing="roomy" tone="dark">
      <Container>
        <div className="grid items-end gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-8">
            <Heading
              as={2}
              className="max-w-4xl text-ui-inverse-text lg:text-[4rem] lg:leading-[1.02]"
              size="h1"
            >
              {heading}
            </Heading>
            <Text className="mt-6 max-w-2xl text-ui-inverse-muted" size="lead">
              {introduction}
            </Text>
            <ButtonLink className="mt-9 min-w-44 justify-between" href={action.href} size="lg">
              {action.label}
              <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
                <path
                  d="M5 12h14m-5-5 5 5-5 5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
              </svg>
            </ButtonLink>
          </Reveal>

          <Reveal className="mx-auto w-full max-w-md lg:col-span-4 lg:mx-0 lg:mb-1" delay={140}>
            <DirectionPath />
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
