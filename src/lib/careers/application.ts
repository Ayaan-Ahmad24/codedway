export const MAX_CV_BYTES = 3 * 1024 * 1024

export type ApplicationField =
  | 'consent'
  | 'coverMessage'
  | 'cv'
  | 'email'
  | 'fullName'
  | 'jobSlug'
  | 'linkedinUrl'
  | 'phone'

export type ApplicationFieldErrors = Partial<Record<ApplicationField, string>>

export type ParsedApplication = {
  consent: true
  coverMessage?: string
  cv: File
  email: string
  fullName: string
  jobSlug: string
  linkedinUrl?: string
  phone?: string
}

export type ApplicationParseResult =
  | { kind: 'invalid'; errors: ApplicationFieldErrors }
  | { kind: 'spam' }
  | { data: ParsedApplication; kind: 'valid' }

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/

function formString(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.normalize('NFKC').trim() : ''
}

function hasUnsafeControls(value: string, allowLines = false) {
  const pattern = allowLines ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/ : /[\u0000-\u001f\u007f]/
  return pattern.test(value)
}

function optionalText(
  value: string,
  maximum: number,
  label: string,
  errors: ApplicationFieldErrors,
  field: ApplicationField,
  allowLines = false,
) {
  if (!value) return undefined
  if (value.length > maximum || hasUnsafeControls(value, allowLines)) {
    errors[field] = `${label} is invalid or too long.`
    return undefined
  }
  return value
}

export function parseApplicationForm(formData: FormData): ApplicationParseResult {
  if (formString(formData, 'website')) return { kind: 'spam' }

  const errors: ApplicationFieldErrors = {}
  const fullName = formString(formData, 'fullName')
  const email = formString(formData, 'email').toLowerCase()
  const jobSlug = formString(formData, 'jobSlug').toLowerCase()
  const phone = optionalText(formString(formData, 'phone'), 40, 'Phone number', errors, 'phone')
  const coverMessage = optionalText(
    formString(formData, 'coverMessage'),
    6000,
    'Cover message',
    errors,
    'coverMessage',
    true,
  )
  const linkedinValue = formString(formData, 'linkedinUrl')
  let linkedinUrl: string | undefined

  if (!fullName || fullName.length > 120 || hasUnsafeControls(fullName)) {
    errors.fullName = 'Enter your full name.'
  }
  if (email.length > 254 || hasUnsafeControls(email) || !emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!slugPattern.test(jobSlug) || jobSlug.length > 96) {
    errors.jobSlug = 'Select a valid position.'
  }

  if (linkedinValue) {
    try {
      const parsed = new URL(linkedinValue)
      const hostname = parsed.hostname.toLowerCase()
      if (
        linkedinValue.length > 2048 ||
        parsed.protocol !== 'https:' ||
        parsed.username ||
        parsed.password ||
        (hostname !== 'linkedin.com' && !hostname.endsWith('.linkedin.com'))
      ) {
        throw new Error('invalid')
      }
      linkedinUrl = parsed.toString()
    } catch {
      errors.linkedinUrl = 'Enter a valid LinkedIn profile URL.'
    }
  }

  const consentValue = formString(formData, 'consent').toLowerCase()
  if (!['1', 'on', 'true'].includes(consentValue)) {
    errors.consent = 'Consent is required to submit an application.'
  }

  const cv = formData.get('cv')
  if (!(cv instanceof File) || !cv.name || cv.size === 0) {
    errors.cv = 'Attach your CV as a PDF or DOCX file.'
  } else if (cv.size > MAX_CV_BYTES) {
    errors.cv = 'The CV must be 3 MB or smaller.'
  }

  if (Object.keys(errors).length > 0 || !(cv instanceof File)) {
    return { errors, kind: 'invalid' }
  }

  return {
    data: {
      consent: true,
      coverMessage,
      cv,
      email,
      fullName,
      jobSlug,
      linkedinUrl,
      phone,
    },
    kind: 'valid',
  }
}

export function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;',
    }
    return entities[character]
  })
}
