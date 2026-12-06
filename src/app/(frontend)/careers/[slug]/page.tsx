import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { JobDetail } from '@/components/careers/JobDetail'
import { isJobAcceptingApplications } from '@/lib/cms/jobs'
import { getPublishedJobBySlug } from '@/lib/cms/public-content'
import { getSiteUrl } from '@/lib/env'
import type { Job } from '@/payload-types'

interface JobPageProps { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const job = await getPublishedJobBySlug((await params).slug)
  if (!job) notFound()
  const title = job.seo?.title || job.title
  const description = job.seo?.description || `${job.title} in ${job.department} at Codedway.`
  const canonical = `/careers/${job.slug}`
  return {
    title,
    description,
    alternates: { canonical },
    robots: job.seo?.noIndex ? { follow: false, index: false } : undefined,
    openGraph: { title, description, type: 'website', url: canonical },
    twitter: { card: 'summary_large_image', description, title },
  }
}

function jobSchema(job: Job) {
  if (!isJobAcceptingApplications(job) || job.workMode === 'remote') return null
  const employmentType: Record<Job['employmentType'], string> = {
    'full-time': 'FULL_TIME', 'part-time': 'PART_TIME', contract: 'CONTRACTOR', temporary: 'TEMPORARY', internship: 'INTERN',
  }
  const salary = job.salary?.minimum != null && job.salary.maximum != null && job.salary.currency && job.salary.interval
    ? { '@type': 'MonetaryAmount', currency: job.salary.currency, value: { '@type': 'QuantitativeValue', minValue: job.salary.minimum, maxValue: job.salary.maximum, unitText: job.salary.interval.toUpperCase() } }
    : undefined
  return {
    '@context': 'https://schema.org', '@type': 'JobPosting',
    title: job.title, description: job.seo?.description || `${job.title} in ${job.department} at Codedway.`,
    datePosted: job.createdAt, validThrough: job.applicationDeadline,
    employmentType: employmentType[job.employmentType],
    hiringOrganization: { '@type': 'Organization', name: 'Codedway', sameAs: getSiteUrl() },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: job.location } },
    baseSalary: salary, url: `${getSiteUrl()}/careers/${job.slug}`,
  }
}

export default async function JobPage({ params }: JobPageProps) {
  const job = await getPublishedJobBySlug((await params).slug)
  if (!job) notFound()
  const schema = jobSchema(job)
  return <>{schema ? <script dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} type="application/ld+json" /> : null}<JobDetail job={job} /></>
}
