import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy notice — draft for legal review',
  description: 'Draft information about how the Codedway website currently handles inquiry and career application data.',
  alternates: { canonical: '/privacy' },
  robots: { follow: false, index: false },
}

const sections = [
  {
    heading: 'Information submitted through the website',
    body: [
      'The contact form stores the name, email address, optional company and phone number, selected topic, message, consent record, submission time, and inquiry status in the private Codedway content system.',
      'Career applications are sent directly to the configured recruitment mailbox. Application details and CV attachments are processed in memory for that email and are not stored in the website database, media library, or filesystem.',
    ],
  },
  {
    heading: 'Why the information is used',
    body: [
      'Contact details are used to review and respond to the inquiry. Career application details are used to deliver the application to the recruitment mailbox for review.',
      'The website uses limited technical request data for origin checks, spam controls, and rate limiting. Raw personal data is not intentionally written to application logs.',
    ],
  },
  {
    heading: 'Access and retention',
    body: [
      'Stored inquiries are available only to authenticated administrators. A final retention schedule, deletion process, data-controller identity, and jurisdiction-specific rights procedure require legal and operational approval before launch.',
    ],
  },
  {
    heading: 'Questions',
    body: ['Questions about this draft notice can be sent to hello@codedway.com.'],
  },
] as const

export default function PrivacyPage() {
  return (
    <LegalPage
      introduction="This draft describes the data paths implemented in the current Codedway website."
      sections={sections}
      title="Privacy notice"
    />
  )
}
