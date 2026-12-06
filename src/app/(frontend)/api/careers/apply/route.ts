import { randomUUID } from 'node:crypto'

import config from '@payload-config'
import { getPayload } from 'payload'

import { parseApplicationForm } from '@/lib/careers/application'
import { CvValidationError, validateCv } from '@/lib/careers/cv'
import {
  ApplicationDeliveryError,
  sendJobApplication,
} from '@/lib/careers/mailer'
import { consumeApplicationRateLimit } from '@/lib/careers/rate-limit'
import { isJobAcceptingApplications } from '@/lib/cms/jobs'
import { getServerEnv, getSiteUrl } from '@/lib/env'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const MAX_REQUEST_BYTES = 3 * 1024 * 1024 + 384 * 1024
const responseHeaders = {
  'Cache-Control': 'no-store',
  'Referrer-Policy': 'no-referrer',
}

type PublicJob = {
  _status?: 'draft' | 'published' | null
  applicationDeadline?: string | null
  id: number | string
  slug?: string | null
  jobStatus?: 'closed' | 'open' | null
  title?: string | null
}

function json(body: unknown, status: number, headers?: Record<string, string>) {
  return Response.json(body, {
    headers: { ...responseHeaders, ...headers },
    status,
  })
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

  const contentType = request.headers.get('content-type')?.toLowerCase() || ''
  if (!contentType.startsWith('multipart/form-data;')) {
    return json({ message: 'Submit the application form with an attached CV.', ok: false }, 415)
  }

  const contentLength = request.headers.get('content-length')
  const declaredLength = contentLength ? Number(contentLength) : Number.NaN
  if (!Number.isSafeInteger(declaredLength) || declaredLength <= 0) {
    return json({ message: 'The request size could not be verified.', ok: false }, 411)
  }
  if (declaredLength > MAX_REQUEST_BYTES) {
    return json({ message: 'The application is too large to submit.', ok: false }, 413)
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return json({ message: 'The application form could not be read.', ok: false }, 400)
  }

  const parsed = parseApplicationForm(formData)
  if (parsed.kind === 'spam') {
    return json({ message: 'Your application has been received.', ok: true }, 200)
  }
  if (parsed.kind === 'invalid') {
    return json(
      { fieldErrors: parsed.errors, message: 'Review the highlighted fields and try again.', ok: false },
      400,
    )
  }

  const payload = await getPayload({ config })
  const jobs = await payload.find({
    collection: 'jobs',
    depth: 0,
    draft: false,
    limit: 1,
    overrideAccess: false,
    pagination: false,
    where: {
      and: [
        { _status: { equals: 'published' } },
        { jobStatus: { equals: 'open' } },
        { slug: { equals: parsed.data.jobSlug } },
      ],
    },
  })
  const job = jobs.docs[0] as PublicJob | undefined
  if (!job || !isJobAcceptingApplications(job) || !job.title || !job.slug) {
    return json({ message: 'This position is not accepting applications.', ok: false }, 409)
  }

  const retryAfter = consumeApplicationRateLimit(
    request.headers,
    job.slug,
    getServerEnv().PAYLOAD_SECRET,
  )
  if (retryAfter !== null) {
    return json(
      { message: 'Too many application attempts. Please wait and try again.', ok: false },
      429,
      { 'Retry-After': String(retryAfter) },
    )
  }

  try {
    const cv = await validateCv(parsed.data.cv)
    await sendJobApplication({
      ...parsed.data,
      cv,
      jobReference: `${job.slug} (${job.id})`,
      jobTitle: job.title,
      submittedAt: new Date(),
    }, {
      simulateLocalFailure:
        process.env.CODEDWAY_E2E_SMTP_MODE === 'json' &&
        request.headers.get('x-codedway-e2e-smtp-fail') === '1',
    })
  } catch (error) {
    if (error instanceof CvValidationError) {
      return json(
        {
          fieldErrors: { cv: error.message },
          message: 'Review the highlighted fields and try again.',
          ok: false,
        },
        400,
      )
    }

    const code = error instanceof ApplicationDeliveryError ? error.operationalCode : 'SMTP_FAILURE'
    console.error('Career application delivery failed.', { code, requestId })
    return json(
      {
        message: 'We could not send your application. Nothing was stored; please try again.',
        ok: false,
      },
      503,
    )
  }

  return json(
    {
      message: 'Your application was accepted by our mail server for delivery.',
      ok: true,
    },
    200,
  )
}
