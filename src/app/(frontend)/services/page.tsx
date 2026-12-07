import type { Metadata } from 'next'

import { ServicesListing } from '@/components/services/ServicesListing'
import { getServiceCatalog } from '@/lib/cms/services'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore Codedway services for product strategy, experience design, engineering, and digital platforms.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services | Codedway',
    description: 'Explore Codedway services for product strategy, experience design, engineering, and digital platforms.',
    type: 'website',
    url: '/services',
  },
  twitter: {
    card: 'summary_large_image',
    description: 'Explore Codedway services for product strategy, experience design, engineering, and digital platforms.',
    title: 'Services | Codedway',
  },
}

export default async function ServicesPage() {
  const catalog = await getServiceCatalog()
  return <ServicesListing services={catalog.map((view) => view.offer)} />
}

