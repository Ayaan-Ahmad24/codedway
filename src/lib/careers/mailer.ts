import 'server-only'

import nodemailer from 'nodemailer'

import { buildApplicationMessage, type JobApplicationEmail } from './email-message'
import { getSmtpEnv } from '@/lib/env'

export class ApplicationDeliveryError extends Error {
  readonly operationalCode: string

  constructor(code = 'SMTP_FAILURE') {
    super('Application delivery failed')
    this.name = 'ApplicationDeliveryError'
    this.operationalCode = code
  }
}

const knownCodes = new Set([
  'EAUTH',
  'ECONNECTION',
  'EENVELOPE',
  'EMESSAGE',
  'ETIMEDOUT',
])

export async function sendJobApplication(
  application: JobApplicationEmail,
  options: { simulateLocalFailure?: boolean } = {},
) {
  const env = getSmtpEnv()
  if (options.simulateLocalFailure) {
    if (env.mode !== 'json') throw new ApplicationDeliveryError()
    throw new ApplicationDeliveryError('SMTP_TEST_FAILURE')
  }
  const transport =
    env.mode === 'json'
      ? nodemailer.createTransport({ jsonTransport: true })
      : nodemailer.createTransport({
          auth: { pass: env.password, user: env.user },
          connectionTimeout: 10_000,
          greetingTimeout: 10_000,
          host: env.host,
          pool: false,
          port: env.port,
          requireTLS: !env.secure,
          secure: env.secure,
          socketTimeout: 20_000,
          tls: { minVersion: 'TLSv1.2' },
        })

  try {
    const result = await transport.sendMail({
      ...buildApplicationMessage(application, env),
    })

    if (env.mode === 'smtp') {
      const accepted = Array.isArray(result.accepted) ? result.accepted.map(String) : []
      if (!accepted.some((address) => address.toLowerCase() === env.notificationEmail.toLowerCase())) {
        throw new ApplicationDeliveryError('SMTP_NOT_ACCEPTED')
      }
    }
  } catch (error) {
    if (error instanceof ApplicationDeliveryError) throw error
    const rawCode =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code)
        : ''
    throw new ApplicationDeliveryError(knownCodes.has(rawCode) ? rawCode : 'SMTP_FAILURE')
  } finally {
    try {
      transport.close()
    } catch {
      // Closing an already-settled transport must not change the delivery result.
    }
  }
}
