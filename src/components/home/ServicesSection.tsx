import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Reveal } from '@/components/motion/Reveal'
import { StaggerReveal } from '@/components/motion/StaggerReveal'
import { NavigationIcon } from '@/components/navigation/NavigationIcon'
import { IconWrapper } from '@/components/ui/icon-wrapper'
import { Heading, Text } from '@/components/ui/typography'
import { serviceCategories } from '@/config/navigation'

export function ServicesSection() {
  return (
    <Section className="anchor-section overflow-hidden" id="services" tone="light">
      <Container size="wide">
        <Reveal>
          <header className="grid gap-7 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <p className="mb-5 font-body text-xs font-semibold uppercase tracking-[0.24em] text-ui-muted">
                Services and capabilities
              </p>
              <Heading className="max-w-[12ch]" size="display">
                From first question to working system.
              </Heading>
            </div>
            <Text className="max-w-md md:col-span-5 md:col-start-8 md:justify-self-end" muted size="lead">
              Strategy, design, and engineering move together, so each decision supports a coherent product.
            </Text>
          </header>
        </Reveal>

        <StaggerReveal className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-24">
          {serviceCategories.map((category, categoryIndex) => (
            <section
              aria-labelledby={`capability-${categoryIndex}`}
              className={`capability-chapter relative ${categoryIndex === 1 ? 'lg:mt-24' : ''}`}
              key={category.title}
            >
              <div className="flex items-center gap-5 border-b border-ui-text pb-5">
                <span aria-hidden="true" className="size-2.5 shrink-0 bg-brand-lime" />
                <h3
                  className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-ui-text"
                  id={`capability-${categoryIndex}`}
                >
                  {category.title}
                </h3>
              </div>

              <div className="min-[360px]:grid min-[360px]:grid-cols-2 min-[360px]:gap-x-5">
                {category.items.map((service) => (
                  <article
                    className="capability-row group grid gap-5 border-b border-ui-border py-7 min-[360px]:content-start min-[360px]:gap-4 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-6 lg:py-9"
                    key={service.label}
                  >
                    <IconWrapper className="transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none" size="sm" tone="accent">
                      <NavigationIcon name={service.icon} />
                    </IconWrapper>
                    <div>
                      <h4 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.035em] text-ui-text">
                        {service.label}
                      </h4>
                      <p className="mt-3 max-w-md font-body text-base leading-7 text-ui-muted">
                        {service.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  )
}
