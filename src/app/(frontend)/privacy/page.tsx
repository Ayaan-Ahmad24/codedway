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
    heading: 'Legal framework',
    body: [
      'Codedway operates from Pakistan. This website is intended to comply with the Prevention of Electronic Crimes Act, 2016 (PECA), as amended, including its protections against unauthorised access to information systems and data, and against the unlawful collection, use or disclosure of identity information.',
      'We collect only the information needed to answer an inquiry or review an application, we do not sell personal information, and we do not publish anything a visitor submits.',
    ],
  },
  {
    heading: 'Your choices',
    body: [
      'You can ask to see, correct or delete the inquiry information we hold about you by emailing codedwayofficial@gmail.com from the address you used. We aim to respond within 30 days.',
      'The website does not use advertising or cross-site tracking cookies. If analytics are added later, this notice will be updated before they are switched on.',
    ],
  },
  {
    heading: 'Disclosure to authorities',
    body: [
      'Information is disclosed to a government authority only when Pakistani law requires it, such as a lawful request under PECA, and only to the extent required.',
    ],
  },
  {
    heading: 'Complaints and reporting misuse',
    body: [
      'To report misuse of this website, impersonation of Codedway, or a privacy concern, email codedwayofficial@gmail.com with the subject “Privacy”. We acknowledge reports within two business days.',
    ],
  },
  {
    heading: 'Questions',
    body: ['Questions about this draft notice can be sent to codedwayofficial@gmail.com.'],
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
