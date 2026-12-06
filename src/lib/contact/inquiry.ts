export type InquiryField =
  | 'company'
  | 'consent'
  | 'email'
  | 'message'
  | 'name'
  | 'phone'
  | 'topic'

export type InquiryFieldErrors = Partial<Record<InquiryField, string>>

export type ParsedInquiry = {
  company?: string
  email: string
  message: string
  name: string
  phone?: string
  topic: 'existing-product' | 'new-product' | 'other' | 'technical-support'
}

export type InquiryParseResult =
  | { errors: InquiryFieldErrors; kind: 'invalid' }
  | { kind: 'spam' }
  | { data: ParsedInquiry; kind: 'valid' }

const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/
const topics = new Set<ParsedInquiry['topic']>([
  'existing-product',
  'new-product',
  'other',
  'technical-support',
])

function text(value: unknown) {
  return typeof value === 'string' ? value.normalize('NFKC').trim() : ''
}

function hasUnsafeControls(value: string, allowLines = false) {
  const pattern = allowLines
    ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/
    : /[\u0000-\u001f\u007f]/
  return pattern.test(value)
}

function optional(
  value: string,
  maximum: number,
  field: InquiryField,
  errors: InquiryFieldErrors,
) {
  if (!value) return undefined
  if (value.length > maximum || hasUnsafeControls(value)) {
    errors[field] = 'This value is invalid or too long.'
    return undefined
  }
  return value
}

export function parseInquiry(input: unknown): InquiryParseResult {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { errors: { message: 'Complete the inquiry form.' }, kind: 'invalid' }
  }

  const values = input as Record<string, unknown>
  if (text(values.website)) return { kind: 'spam' }

  const errors: InquiryFieldErrors = {}
  const name = text(values.name)
  const email = text(values.email).toLowerCase()
  const company = optional(text(values.company), 160, 'company', errors)
  const phone = optional(text(values.phone), 40, 'phone', errors)
  const topicValue = text(values.topic)
  const message = text(values.message)
  const consent = values.consent === true || ['1', 'on', 'true'].includes(text(values.consent).toLowerCase())

  if (!name || name.length > 120 || hasUnsafeControls(name)) {
    errors.name = 'Enter your name.'
  }
  if (email.length > 254 || hasUnsafeControls(email) || !emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!topics.has(topicValue as ParsedInquiry['topic'])) {
    errors.topic = 'Choose what you would like to discuss.'
  }
  if (!message || message.length > 6000 || hasUnsafeControls(message, true)) {
    errors.message = 'Enter a message of 6,000 characters or fewer.'
  }
  if (!consent) errors.consent = 'Consent is required to send an inquiry.'

  if (Object.keys(errors).length > 0) return { errors, kind: 'invalid' }

  return {
    data: {
      company,
      email,
      message,
      name,
      phone,
      topic: topicValue as ParsedInquiry['topic'],
    },
    kind: 'valid',
  }
}
