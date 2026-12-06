import { expect, test } from '@playwright/test'

import { buildApplicationMessage } from '@/lib/careers/email-message'

test('career email uses the verified sender, applicant reply-to, alternatives, and attachment bytes', () => {
  const cv = Buffer.from('%PDF-1.7\n%%EOF')
  const message = buildApplicationMessage(
    {
      consent: true,
      coverMessage: 'I build <reliable> systems.\nThank you.',
      cv: { content: cv, contentType: 'application/pdf', filename: 'codedway-cv-test.pdf' },
      email: 'applicant@codedway.example',
      fullName: 'QA Applicant',
      jobReference: 'qa-engineer (42)',
      jobSlug: 'qa-engineer',
      jobTitle: 'QA Engineer',
      submittedAt: new Date('2026-10-29T12:00:00.000Z'),
    },
    { from: 'careers@codedway.example', notificationEmail: 'recruitment@codedway.example' },
  )

  expect(message.subject).toBe('[Codedway Careers] Application — QA Engineer')
  expect(message.from.address).toBe('careers@codedway.example')
  expect(message.replyTo.address).toBe('applicant@codedway.example')
  expect(message.to).toBe('recruitment@codedway.example')
  expect(message.text).toContain('Reference: qa-engineer (42)')
  expect(message.text).toContain('I build <reliable> systems.')
  expect(message.html).toContain('I build &lt;reliable&gt; systems.<br>Thank you.')
  expect(message.attachments[0]).toMatchObject({ contentType: 'application/pdf', filename: 'codedway-cv-test.pdf' })
  expect(message.attachments[0].content.equals(cv)).toBe(true)
  expect(message.disableFileAccess).toBe(true)
  expect(message.disableUrlAccess).toBe(true)
})
