import { randomUUID } from 'node:crypto'

import config from '@payload-config'
import { getPayload } from 'payload'

import { parseInquiry } from '@/lib/contact/inquiry'
import { consumeInquiryRateLimit } from '@/lib/contact/rate-limit'
import { getServerEnv, getSiteUrl } from '@/lib/env'
import { readBoundedJson } from '@/lib/http/read-bounded-json'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const MAX_REQUEST_BYTES = 32 * 1024
const responseHeaders = {
  'Cache-Control': 'no-store',
  'Referrer-Policy': 'no-referrer',
}

function json(body: unknown, status: number, headers?: Record<string, string>) {
  return Response.json(body, { headers: { ...responseHeaders, ...headers }, status })
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get('origin')
  const fetchSite = request.headers.get('sec-fetch-site')
  if (!origin || (fetchSite && fetchSite !== 'same-origin')) return false
  try {
    return new URL(origin).origin === getSiteUrl()
  } catch {
    return false
  }
}

export async function POST(request: Request) {
  const requestId = randomUUID()
  if (!isSameOrigin(request)) {
    return json({ message: 'This request could not be verified.', ok: false }, 403)
  }
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return json({ message: 'Submit the contact form as JSON.', ok: false }, 415)
  }

  const declaredLengthHeader = request.headers.get('content-length')
  const declaredLength = declaredLengthHeader ? Number(declaredLengthHeader) : null
  if (declaredLength !== null && (!Number.isSafeInteger(declaredLength) || declaredLength < 1)) {
    return json({ message: 'The inquiry form could not be read.', ok: false }, 400)
  }
  if (declaredLength !== null && declaredLength > MAX_REQUEST_BYTES) {
    return json({ message: 'The inquiry is too large to submit.', ok: false }, 413)
  }

  const body = await readBoundedJson(request, MAX_REQUEST_BYTES)
  if (body.kind === 'too-large') {
    return json({ message: 'The inquiry is too large to submit.', ok: false }, 413)
  }
  if (body.kind === 'invalid') {
    return json({ message: 'The inquiry form could not be read.', ok: false }, 400)
  }

  const parsed = parseInquiry(body.value)
  if (parsed.kind === 'spam') {
    return json({ message: 'Thanks. Your inquiry has been received.', ok: true }, 200)
  }
  if (parsed.kind === 'invalid') {
    return json(
      { fieldErrors: parsed.errors, message: 'Review the highlighted fields and try again.', ok: false },
      400,
    )
  }

  const retryAfter = consumeInquiryRateLimit(
    request.headers,
    parsed.data.email,
    getServerEnv().PAYLOAD_SECRET,
  )
  if (retryAfter !== null) {
    return json(
      { message: 'Too many inquiry attempts. Please wait and try again.', ok: false },
      429,
      { 'Retry-After': String(retryAfter) },
    )
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'inquiries',
      data: {
        ...parsed.data,
        privacyConsent: true,
        status: 'new',
        submittedAt: new Date().toISOString(),
      },
      overrideAccess: true,
    })
  } catch {
    console.error('Contact inquiry storage failed.', { code: 'INQUIRY_CREATE_FAILED', requestId })
    return json(
      { message: 'We could not save your inquiry. Please try again or email codedwayofficial@gmail.com.', ok: false },
      503,
    )
  }

  return json(
    { message: 'Thanks. Your inquiry has been received, and we will review it.', ok: true },
    201,
  )
}
