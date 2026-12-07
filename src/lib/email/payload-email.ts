import nodemailer from 'nodemailer'
import type { EmailAdapter } from 'payload'

/**
 * Payload's email transport, used for password reset messages. It reuses the
 * site's SMTP settings (the same server as careers mail). Without SMTP, local
 * development writes the message to the server console; Production refuses
 * to start sending without SMTP. Delivery errors are logged by code only and
 * never thrown, so a reset request cannot reveal whether an account exists.
 */
type SmtpSettings = { from: string; host: string; password: string; port: number; secure: boolean; user: string }

function readSmtp(): SmtpSettings | null {
  const host = process.env.SMTP_HOST?.trim()
  const from = process.env.SMTP_FROM?.trim()
  const user = process.env.SMTP_USER?.trim()
  const password = process.env.SMTP_PASSWORD?.trim()
  const portValue = process.env.SMTP_PORT?.trim()
  const secureValue = process.env.SMTP_SECURE?.trim().toLowerCase()
  if (!host || !from || !user || !password || !portValue || !secureValue) return null

  const port = Number(portValue)
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('SMTP_PORT must be an integer between 1 and 65535')
  if (!['true', 'false'].includes(secureValue)) throw new Error('SMTP_SECURE must be true or false')
  if (/[\r\n<>\s]/.test(from) || !/^[^@]+@[^@]+\.[^@]+$/.test(from)) throw new Error('SMTP_FROM must be a single valid email address')
  return { from, host, password, port, secure: secureValue === 'true', user }
}

export const payloadEmail: EmailAdapter = ({ payload }) => {
  const smtp = readSmtp()
  const production = process.env.VERCEL_ENV === 'production' || process.env.NODE_ENV === 'production'

  return {
    name: 'codedway-smtp',
    defaultFromAddress: smtp?.from ?? 'no-reply@localhost',
    defaultFromName: 'Codedway',
    sendEmail: async (message) => {
      if (!smtp) {
        if (production) {
          payload.logger.error('Email not sent: SMTP is not configured.')
          return null
        }
        payload.logger.warn(`[dev only] SMTP not configured. Email "${String(message.subject)}" not sent; its content follows.`)
        payload.logger.info(typeof message.html === 'string' ? message.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') : '')
        return null
      }

      const transport = nodemailer.createTransport({
        auth: { pass: smtp.password, user: smtp.user },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        host: smtp.host,
        port: smtp.port,
        requireTLS: !smtp.secure,
        secure: smtp.secure,
        socketTimeout: 20_000,
        tls: { minVersion: 'TLSv1.2' },
      })
      try {
        return await transport.sendMail({ ...message, from: `"Codedway" <${smtp.from}>` })
      } catch (error) {
        const code = typeof error === 'object' && error && 'code' in error ? String((error as { code?: unknown }).code) : 'SMTP_FAILURE'
        payload.logger.error(`Email delivery failed (${code.slice(0, 32)}).`)
        return null
      } finally {
        transport.close()
      }
    },
  }
}
