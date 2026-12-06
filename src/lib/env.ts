type ServerEnv = Readonly<{
  DATABASE_ENVIRONMENT?: 'development' | 'preview' | 'production'
  DATABASE_ENDPOINT_ID?: string
  DATABASE_URI: string
  PAYLOAD_SECRET: string
  SITE_URL: string
}>

const databaseEnvironments = new Set(['development', 'preview', 'production'] as const)

function databaseEnvironment(databaseUri: string): Pick<ServerEnv, 'DATABASE_ENDPOINT_ID' | 'DATABASE_ENVIRONMENT'> {
  const configured = process.env.DATABASE_ENVIRONMENT?.trim().toLowerCase()
  const configuredEndpoint = process.env.DATABASE_ENDPOINT_ID?.trim().toLowerCase()
  const vercelEnvironment = process.env.VERCEL_ENV?.trim().toLowerCase()

  if (configured && !databaseEnvironments.has(configured as 'development' | 'preview' | 'production')) {
    throw new Error('DATABASE_ENVIRONMENT must be development, preview, or production')
  }
  if (
    vercelEnvironment &&
    databaseEnvironments.has(vercelEnvironment as 'development' | 'preview' | 'production') &&
    configured !== vercelEnvironment
  ) {
    throw new Error('DATABASE_ENVIRONMENT must match VERCEL_ENV')
  }

  if (vercelEnvironment && databaseEnvironments.has(vercelEnvironment as 'development' | 'preview' | 'production')) {
    if (!configuredEndpoint || !/^ep-[a-z0-9-]+$/.test(configuredEndpoint)) {
      throw new Error('DATABASE_ENDPOINT_ID must identify the expected Neon endpoint')
    }
    const hostLabel = new URL(databaseUri).hostname.toLowerCase().split('.')[0]
    if (hostLabel.replace(/-pooler$/, '') !== configuredEndpoint) {
      throw new Error('DATABASE_URI does not match DATABASE_ENDPOINT_ID')
    }
  }

  return {
    DATABASE_ENDPOINT_ID: configuredEndpoint,
    DATABASE_ENVIRONMENT: configured as ServerEnv['DATABASE_ENVIRONMENT'],
  }
}

export type SmtpEnv = Readonly<
  | {
      from: string
      mode: 'json'
      notificationEmail: string
    }
  | {
      from: string
      host: string
      mode: 'smtp'
      notificationEmail: string
      password: string
      port: number
      secure: boolean
      user: string
    }
>

function required(name: keyof ServerEnv): string {
  const value = process.env[name]?.trim()
  if (!value) throw new Error(`Missing required environment variable: ${name}`)
  return value
}

function requiredString(name: string): string {
  const value = process.env[name]?.trim()
  if (!value) throw new Error(`Missing required environment variable: ${name}`)
  return value
}

function mailbox(name: string): string {
  const value = requiredString(name)
  if (
    value.length > 254 ||
    /[\r\n<>\s]/.test(value) ||
    !/^[^@]+@[^@]+\.[^@]+$/.test(value)
  ) {
    throw new Error(`${name} must be a single valid email address`)
  }
  return value
}

function siteUrl(value: string): string {
  let parsed: URL
  try {
    parsed = new URL(value)
  } catch {
    throw new Error('SITE_URL must be a valid absolute URL')
  }

  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error('SITE_URL must use http or https')
  }

  const isOriginOnly =
    parsed.pathname === '/' &&
    !parsed.username &&
    !parsed.password &&
    !parsed.search &&
    !parsed.hash
  if (!isOriginOnly) {
    throw new Error('SITE_URL must contain only an origin, without credentials, path, query, or fragment')
  }

  const localHosts = new Set(['127.0.0.1', '::1', 'localhost'])
  if (
    process.env.VERCEL_ENV === 'production' &&
    (parsed.protocol !== 'https:' || localHosts.has(parsed.hostname))
  ) {
    throw new Error('Production SITE_URL must be a public HTTPS origin')
  }

  return parsed.origin
}

function databaseUri(value: string): string {
  let parsed: URL
  try {
    parsed = new URL(value)
  } catch {
    throw new Error('DATABASE_URI must be a valid PostgreSQL connection URL')
  }

  if (!['postgres:', 'postgresql:'].includes(parsed.protocol)) {
    throw new Error('DATABASE_URI must use the postgres or postgresql protocol')
  }

  const localHosts = new Set(['127.0.0.1', '::1', 'localhost'])
  const sslMode = parsed.searchParams.get('sslmode')?.toLowerCase()
  if (
    process.env.VERCEL_ENV === 'production' &&
    !localHosts.has(parsed.hostname) &&
    !['require', 'verify-ca', 'verify-full'].includes(sslMode ?? '')
  ) {
    throw new Error('Production DATABASE_URI must require TLS')
  }

  return value
}

export function getServerEnv(): ServerEnv {
  const PAYLOAD_SECRET = required('PAYLOAD_SECRET')
  if (PAYLOAD_SECRET.length < 32 || PAYLOAD_SECRET === 'CHANGE_ME') {
    throw new Error('PAYLOAD_SECRET must contain at least 32 characters')
  }

  const DATABASE_URI = databaseUri(required('DATABASE_URI'))

  return {
    ...databaseEnvironment(DATABASE_URI),
    DATABASE_URI,
    PAYLOAD_SECRET,
    SITE_URL: siteUrl(required('SITE_URL')),
  }
}

export function getSiteUrl(): string {
  return siteUrl(required('SITE_URL'))
}

export function getSmtpEnv(): SmtpEnv {
  const from = mailbox('SMTP_FROM')
  const notificationEmail = mailbox('CAREERS_NOTIFICATION_EMAIL')
  const testMode = process.env.CODEDWAY_E2E_SMTP_MODE?.trim()

  if (testMode) {
    const configuredSite = new URL(siteUrl(required('SITE_URL')))
    if (
      testMode !== 'json' ||
      process.env.VERCEL_ENV === 'production' ||
      !['localhost', '127.0.0.1', '::1'].includes(configuredSite.hostname)
    ) {
      throw new Error('The SMTP test transport is restricted to local non-production environments')
    }
    return { from, mode: 'json', notificationEmail }
  }

  const host = requiredString('SMTP_HOST')
  if (host.length > 253 || /[\u0000-\u0020\u007f]/.test(host)) {
    throw new Error('SMTP_HOST is invalid')
  }

  const portValue = requiredString('SMTP_PORT')
  const port = Number(portValue)
  if (!/^\d{1,5}$/.test(portValue) || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('SMTP_PORT must be an integer between 1 and 65535')
  }

  const secureValue = requiredString('SMTP_SECURE').toLowerCase()
  if (!['true', 'false'].includes(secureValue)) {
    throw new Error('SMTP_SECURE must be true or false')
  }

  return {
    from,
    host,
    mode: 'smtp',
    notificationEmail,
    password: requiredString('SMTP_PASSWORD'),
    port,
    secure: secureValue === 'true',
    user: requiredString('SMTP_USER'),
  }
}

export const isIndexableProduction = process.env.VERCEL_ENV === 'production'
