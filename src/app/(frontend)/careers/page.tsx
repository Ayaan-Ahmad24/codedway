import type { Metadata } from 'next'

import { CareersListing } from '@/components/careers/CareersListing'
import { getCareersContent, getSiteSettings } from '@/lib/cms/globals'
import { getPublishedJobs } from '@/lib/cms/public-content'

const description = 'Explore genuine open and recently closed roles at Codedway, with clear responsibilities, requirements, and working arrangements.'

export async function generateMetadata(): Promise<Metadata> {
  const hasPublishedJobs = (await getPublishedJobs()).length > 0
  return {
    title: 'Careers',
    description,
    alternates: { canonical: '/careers' },
    robots: hasPublishedJobs ? undefined : { follow: true, index: false },
    openGraph: { title: 'Careers | Codedway', description: 'Build useful technology with thoughtful people.', type: 'website', url: '/careers' },
    twitter: { card: 'summary_large_image', title: 'Careers | Codedway', description: 'Build useful technology with thoughtful people.' },
  }
}

export default async function CareersPage() {
  const [jobs, content, settings] = await Promise.all([getPublishedJobs(), getCareersContent(), getSiteSettings()])
  return <CareersListing content={content} email={settings.email} jobs={jobs} />
}
