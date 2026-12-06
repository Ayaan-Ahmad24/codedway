import type { Metadata } from 'next'

import { WorkListing } from '@/components/work/WorkListing'
import { getPublishedProjects } from '@/lib/cms/public-content'

const description = 'Read approved Codedway case studies, published only with verified outcomes and permission.'

export async function generateMetadata(): Promise<Metadata> {
  const hasPublishedProjects = (await getPublishedProjects()).length > 0
  return {
    title: 'Work',
    description,
    alternates: { canonical: '/work' },
    robots: hasPublishedProjects ? undefined : { follow: true, index: false },
    openGraph: {
      title: 'Work | Codedway',
      description,
      type: 'website',
      url: '/work',
    },
    twitter: {
      card: 'summary_large_image',
      description,
      title: 'Work | Codedway',
    },
  }
}

export default async function WorkPage() {
  const projects = await getPublishedProjects()
  return <WorkListing projects={projects} />
}

