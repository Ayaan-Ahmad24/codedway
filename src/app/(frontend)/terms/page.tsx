import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Website terms — draft for legal review',
  description: 'Draft terms for use of the Codedway public website, pending legal and company approval.',
  alternates: { canonical: '/terms' },
  robots: { follow: false, index: false },
}

const sections = [
  {
    heading: 'Website information',
    body: [
      'The website provides general information about Codedway’s services, published work, insights, and genuine open roles. Website content is informational and does not by itself create a client, employment, or other contractual relationship.',
    ],
  },
  {
    heading: 'Permitted use',
    body: [
      'Visitors should not attempt to disrupt the website, access protected administration areas, submit unlawful material, or misuse public forms. Automated abuse and attempts to bypass security controls may be blocked.',
      'Unauthorised access to, interference with, or copying of this website’s systems or data, and the submission of false identity information, may be offences under Pakistan’s Prevention of Electronic Crimes Act, 2016, and may be reported to the relevant authorities.',
    ],
  },
  {
    heading: 'Content and availability',
    body: [
      'Published information may be corrected, updated, or withdrawn. Final ownership language, warranty limitations, governing law, liability terms, and company registration details require legal and company approval before launch.',
    ],
  },
  {
    heading: 'Contact',
    body: ['Questions about these draft terms can be sent to codedwayofficial@gmail.com.'],
  },
] as const

export default function TermsPage() {
  return (
    <LegalPage
      introduction="These website terms are a clearly marked working draft and are not the final approved legal terms."
      sections={sections}
      title="Website terms"
    />
  )
}
