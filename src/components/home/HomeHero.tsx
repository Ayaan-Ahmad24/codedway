import { Container } from '@/components/layout/container'
import { ButtonLink } from '@/components/ui/button'
import { Heading, Text } from '@/components/ui/typography'
import { homepageContent } from '@/config/homepage'

import { HeroPracticeMap } from './HeroPracticeMap'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 16 16">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function HomeHero() {
  const { heading, introduction, primaryAction, secondaryAction } = homepageContent.hero

  return (
    <section className="hero-section relative isolate overflow-hidden bg-ui-canvas" aria-labelledby="home-hero-heading">
      <Container className="relative grid items-center gap-6 py-14 sm:gap-14 sm:py-18 md:gap-16 lg:min-h-[38rem] lg:grid-cols-12 lg:gap-10 lg:py-18 xl:min-h-[40rem] xl:gap-16" size="wide">
        <div className="relative z-10 lg:col-span-6">
          <Heading
            as={1}
            className="hero-enter max-w-[14ch] text-[clamp(2.65rem,7.1vw,4.5rem)] leading-[0.94] tracking-[-0.058em]"
            id="home-hero-heading"
            size="h1"
          >
            {heading}
          </Heading>
          <Text className="hero-enter hero-enter-delay-1 mt-7 max-w-2xl text-[1.05rem] leading-8 sm:mt-8 sm:text-xl" muted>
            {introduction}
          </Text>
          <div className="hero-enter hero-enter-delay-2 mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:items-center">
            <ButtonLink className="w-full sm:w-auto" href={primaryAction.href} size="lg" variant="primary">
              <span className="relative z-10 text-brand-charcoal">{primaryAction.label}</span>
              <span className="relative z-10 text-brand-charcoal"><ArrowIcon /></span>
            </ButtonLink>
            <ButtonLink className="w-full sm:w-auto" href={secondaryAction.href} size="lg" variant="secondary">
              {secondaryAction.label}
              <ArrowIcon />
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroPracticeMap />
        </div>
      </Container>
      <div aria-hidden="true" className="hero-section-bridge h-5 border-t border-ui-border bg-ui-surface sm:h-7" />
    </section>
  )
}
