import type { Metadata } from 'next'

import { ContactForm } from '@/components/contact/ContactForm'
import Link from 'next/link'

import { CheckIcon } from '@/components/studio/icons'
import { PageHero } from '@/components/studio/PageHero'
import { FeatureSection, QuestionsSection } from '@/components/studio/PageSections'
import { contactChannels, contactChecklist, contactQuestions } from '@/config/page-content'
import { processSteps, siteFacts } from '@/config/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Tell Codedway about the digital product, platform, or software challenge you are working through.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact | Codedway',
    description: 'Start a focused conversation about your digital product or software challenge.',
    type: 'website',
    url: '/contact',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Codedway',
    description: 'Start a focused conversation about your digital product or software challenge.',
  },
}

export default function ContactPage() {
  return (
    <main id="top">
      <PageHero
        accentLast
        lede={`Tell us what you are building. A real person replies ${siteFacts.responseTime}, usually with a time for a free 30‑minute call.`}
        size="compact"
        title="Let’s talk about your project."
        visual="orbit"
      />

      <section aria-label="Contact form" className="page-body">
        <div className="studio-container split">
          <div className="split__sticky">
            <h2 className="studio-title studio-title--small">What happens next</h2>
            <ol className="next-steps">
              {processSteps.slice(0, 2).map((step) => (
                <li key={step.number}>
                  <span>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <dl className="contact-facts">
              <div>
                <dt>Email</dt>
                <dd>
                  <a className="text-link" href={`mailto:${siteFacts.email}`}>
                    {siteFacts.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{siteFacts.workingHours}</dd>
              </div>
              <div>
                <dt>Privacy</dt>
                <dd>
                  We use your details only to reply. Read the <Link className="text-link" href="/privacy">privacy notice</Link>.
                </dd>
              </div>
            </dl>
          </div>
          <div className="form-panel">
            <ContactForm />
          </div>
        </div>
      </section>

      <FeatureSection
        id="contact-channels"
        items={contactChannels}
        lede="The form is quickest, but any of these reaches the same people."
        title="Other ways to reach us."
        tone="dark"
      />

      <section aria-labelledby="contact-checklist" className="studio-section tone-light">
        <div className="studio-container svc-split">
          <div>
            <h2 className="studio-title" id="contact-checklist">
              What helps us quote fast.
            </h2>
            <p className="studio-lede">
              None of this is required. The more you share, the more exact the first quote. Our guide on{' '}
              <Link className="text-link" href="/insights/how-to-write-a-software-brief">
                writing a software brief
              </Link>{' '}
              goes further.
            </p>
          </div>
          <ul className="svc-fit">
            {contactChecklist.map((item) => (
              <li key={item}>
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuestionsSection id="contact-faq" items={contactQuestions} title="Before you write." />
    </main>
  )
}
