import { escapeHtml, type ParsedApplication } from './application'
import type { ValidatedCv } from './cv'

export type JobApplicationEmail = Omit<ParsedApplication, 'cv'> & {
  cv: ValidatedCv
  jobReference: string
  jobTitle: string
  submittedAt: Date
}

function headerValue(value: string) {
  return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim()
}

export function buildApplicationMessage(
  application: JobApplicationEmail,
  addressing: { from: string; notificationEmail: string },
) {
  const submittedAt = application.submittedAt.toISOString()
  const jobTitle = headerValue(application.jobTitle)
  const jobReference = headerValue(application.jobReference)
  const text = [
    `Applicant: ${application.fullName}`,
    `Email: ${application.email}`,
    application.phone ? `Phone: ${application.phone}` : null,
    application.linkedinUrl ? `LinkedIn: ${application.linkedinUrl}` : null,
    `Position: ${jobTitle}`,
    `Reference: ${jobReference}`,
    `Submitted: ${submittedAt}`,
    '',
    'Cover message:',
    application.coverMessage || 'Not provided.',
  ]
    .filter((line): line is string => line !== null)
    .join('\n')

  const html = `
    <h1>Job application</h1>
    <dl>
      <dt>Applicant</dt><dd>${escapeHtml(application.fullName)}</dd>
      <dt>Email</dt><dd>${escapeHtml(application.email)}</dd>
      ${application.phone ? `<dt>Phone</dt><dd>${escapeHtml(application.phone)}</dd>` : ''}
      ${application.linkedinUrl ? `<dt>LinkedIn</dt><dd>${escapeHtml(application.linkedinUrl)}</dd>` : ''}
      <dt>Position</dt><dd>${escapeHtml(jobTitle)}</dd>
      <dt>Reference</dt><dd>${escapeHtml(jobReference)}</dd>
      <dt>Submitted</dt><dd>${escapeHtml(submittedAt)}</dd>
    </dl>
    <h2>Cover message</h2>
    <p>${escapeHtml(application.coverMessage || 'Not provided.').replace(/\r?\n/g, '<br>')}</p>
  `.trim()

  return {
    attachments: [{ content: application.cv.content, contentType: application.cv.contentType, filename: application.cv.filename }],
    disableFileAccess: true,
    disableUrlAccess: true,
    from: { address: addressing.from, name: 'Codedway Careers' },
    html,
    replyTo: { address: application.email, name: application.fullName },
    subject: `[Codedway Careers] Application — ${jobTitle}`,
    text,
    to: addressing.notificationEmail,
  }
}
