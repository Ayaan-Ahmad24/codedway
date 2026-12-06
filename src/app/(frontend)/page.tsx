import type { Metadata } from 'next'

import { ApproachSection } from '@/components/home/ApproachSection'
import { CultureSection } from '@/components/home/CultureSection'
import {
  CareersSection,
  InsightsSection,
  SelectedWorkSection,
  TestimonialsSection,
} from '@/components/home/DeferredHomepageSections'
import { FaqSection } from '@/components/home/FaqSection'
import { FinalCtaSection } from '@/components/home/FinalCtaSection'
import { HomeHero } from '@/components/home/HomeHero'
import { PositioningSection } from '@/components/home/PositioningSection'
import { ServicesSection } from '@/components/home/ServicesSection'
import { TechnologySection } from '@/components/home/TechnologySection'
import { WhyCodedwaySection } from '@/components/home/WhyCodedwaySection'
import { homepageContent } from '@/config/homepage'
import {
  getOpenJobs,
  getPublishedArticles,
  getPublishedProjects,
  getPublishedTestimonials,
} from '@/lib/cms/public-content'
import { getSiteUrl } from '@/lib/env'

export const metadata: Metadata = {
  title: { absolute: homepageContent.metadata.title },
  description: homepageContent.metadata.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: homepageContent.metadata.title,
    description: homepageContent.metadata.description,
    type: 'website',
    url: '/',
    siteName: 'Codedway',
  },
  twitter: {
    card: 'summary',
    title: homepageContent.metadata.title,
    description: homepageContent.metadata.description,
  },
}

export const revalidate = 60

function getStructuredData() {
  const siteUrl = getSiteUrl()

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Codedway',
        url: siteUrl,
        description: homepageContent.metadata.description,
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Codedway',
        url: siteUrl,
        inLanguage: 'en',
        description: homepageContent.metadata.description,
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: homepageContent.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  }
}

export default async function HomePage() {
  const [projects, testimonials, articles, jobs] = await Promise.all([
    getPublishedProjects(),
    getPublishedTestimonials(),
    getPublishedArticles(),
    getOpenJobs(),
  ])
  const featuredProjects = projects.filter((project) => project.featured)
  const featuredTestimonials = testimonials.filter((testimonial) => testimonial.featured)
  const selectedWork = featuredProjects.length
    ? {
        status: 'published' as const,
        content: featuredProjects.map((project) => ({
          href: `/work/${project.slug}`,
          summary: project.summary,
          title: project.title,
        })),
      }
    : homepageContent.selectedWork
  const testimonialSection = featuredTestimonials.length
    ? {
        status: 'published' as const,
        content: featuredTestimonials.map((testimonial) => ({
          attribution: `${testimonial.clientName}, ${testimonial.role}, ${testimonial.company}`,
          quote: testimonial.quote,
        })),
      }
    : homepageContent.testimonials
  const insightsSection = articles.length
    ? {
        status: 'published' as const,
        content: articles.slice(0, 3).map((article) => ({
          href: `/insights/${article.slug}`,
          title: article.title,
        })),
      }
    : homepageContent.insights
  const careersSection = jobs.length
    ? {
        status: 'published' as const,
        content: jobs.slice(0, 4).map((job) => ({
          href: `/careers/${job.slug}`,
          title: job.title,
        })),
      }
    : homepageContent.careers
  const structuredData = JSON.stringify(getStructuredData()).replaceAll('<', '\\u003c')

  return (
    <main id="top">
      <script dangerouslySetInnerHTML={{ __html: structuredData }} type="application/ld+json" />
      <HomeHero />
      <PositioningSection />
      <ServicesSection />
      <SelectedWorkSection section={selectedWork} />
      <WhyCodedwaySection />
      <ApproachSection />
      <TechnologySection />
      <CultureSection />
      <TestimonialsSection section={testimonialSection} />
      <InsightsSection section={insightsSection} />
      <CareersSection section={careersSection} />
      <FaqSection />
      <FinalCtaSection />
    </main>
  )
}
