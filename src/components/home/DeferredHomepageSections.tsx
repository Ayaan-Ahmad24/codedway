import type {
  HomepageCareer,
  HomepageInsight,
  HomepageProject,
  HomepageSectionState,
  HomepageTestimonial,
} from '@/config/homepage'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Reveal } from '@/components/motion/Reveal'
import { TextLink } from '@/components/ui/link'
import { Heading, Text } from '@/components/ui/typography'

type DeferredProps<T, TReason extends string> = {
  section: HomepageSectionState<readonly T[], TReason>
}

function hasPublishedContent<T, TReason extends string>(
  section: HomepageSectionState<readonly T[], TReason>,
): section is { readonly content: readonly T[]; readonly status: 'published' } {
  return section.status === 'published' && section.content.length > 0
}

function ProofSection({
  children,
  heading,
  id,
}: {
  children: React.ReactNode
  heading: string
  id: string
}) {
  return (
    <Section className="anchor-section" id={id}>
      <Container>
        <Reveal>
          <Heading>{heading}</Heading>
          <div className="mt-10 border-t border-ui-border">{children}</div>
        </Reveal>
      </Container>
    </Section>
  )
}

export function SelectedWorkSection({
  section,
}: DeferredProps<HomepageProject, 'verified-projects-required'>) {
  if (!hasPublishedContent(section)) return null
  return (
    <ProofSection heading="Selected work" id="work">
      {section.content.map((project) => (
        <article className="grid gap-4 border-b border-ui-border py-8 md:grid-cols-2" key={project.title}>
          <Heading as={3} size="h4">{project.title}</Heading>
          <div>
            <Text muted>{project.summary}</Text>
            <TextLink className="mt-3" href={project.href}>View project</TextLink>
          </div>
        </article>
      ))}
    </ProofSection>
  )
}

export function TestimonialsSection({
  section,
}: DeferredProps<HomepageTestimonial, 'verified-testimonials-required'>) {
  if (!hasPublishedContent(section)) return null
  return (
    <ProofSection heading="What clients say" id="testimonials">
      {section.content.map((testimonial) => (
        <blockquote className="border-b border-ui-border py-8" key={testimonial.attribution}>
          <p className="max-w-4xl font-heading text-2xl leading-snug">“{testimonial.quote}”</p>
          <footer className="mt-4 text-sm text-ui-muted">{testimonial.attribution}</footer>
        </blockquote>
      ))}
    </ProofSection>
  )
}

export function InsightsSection({
  section,
}: DeferredProps<HomepageInsight, 'published-articles-required'>) {
  if (!hasPublishedContent(section)) return null
  return (
    <ProofSection heading="Insights" id="insights">
      {section.content.map((insight) => (
        <TextLink className="flex border-b border-ui-border py-5 text-lg" href={insight.href} key={insight.href}>
          {insight.title}
        </TextLink>
      ))}
    </ProofSection>
  )
}

export function CareersSection({
  section,
}: DeferredProps<HomepageCareer, 'confirmed-open-roles-required'>) {
  if (!hasPublishedContent(section)) return null
  return (
    <ProofSection heading="Careers" id="careers">
      {section.content.map((career) => (
        <TextLink className="flex border-b border-ui-border py-5 text-lg" href={career.href} key={career.href}>
          {career.title}
        </TextLink>
      ))}
    </ProofSection>
  )
}
