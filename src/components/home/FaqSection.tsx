import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Reveal } from '@/components/motion/Reveal'
import { Heading, Text } from '@/components/ui/typography'
import { homepageContent } from '@/config/homepage'

export function FaqSection() {
  const { heading, introduction, items } = homepageContent.faq

  return (
    <Section className="anchor-section" id="faq" tone="light">
      <Container>
        <Reveal>
          <header className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <Heading
              as={2}
              className="max-w-3xl md:col-span-8 lg:text-[4rem] lg:leading-[1.02]"
              size="h1"
            >
              {heading}
            </Heading>
            <Text className="max-w-md md:col-span-4 md:justify-self-end" muted size="lg">
              {introduction}
            </Text>
          </header>
        </Reveal>

        <div className="mt-12 border-y border-ui-border md:mt-16 lg:mt-20">
          {items.map((item, index) => (
            <details
              className="faq-disclosure group border-ui-border py-1 not-first:border-t"
              key={item.question}
              open={index === 0}
            >
              <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left marker:content-none md:min-h-24 md:gap-10 md:px-8 md:py-7 [&::-webkit-details-marker]:hidden">
                <span className="max-w-4xl font-heading text-xl font-medium leading-tight tracking-[-0.03em] text-ui-text sm:text-2xl lg:text-3xl">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="relative size-8 shrink-0 text-ui-text md:size-10"
                >
                  <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 bg-current md:w-6" />
                  <span className="absolute left-1/2 top-1/2 h-5 w-px -translate-x-1/2 -translate-y-1/2 bg-current transition-[opacity,transform] duration-200 group-open:rotate-90 group-open:opacity-0 motion-reduce:transition-none md:h-6" />
                </span>
              </summary>
              <div className="pb-7 pr-14 md:px-8 md:pb-9 md:pr-24">
                <Text className="max-w-3xl" muted size="lg">
                  {item.answer}
                </Text>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  )
}
