import { createHash, timingSafeEqual } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseEnv } from 'node:util'

export const BASE_URL = 'http://localhost:3000'
export const AUTH_STATE_PATH = resolve('playwright/.auth/admin.json')
export const DATABASE_FINGERPRINT_PATH = resolve('playwright/.auth/development-db.sha256')

type SafeEnvironment = {
  webServerEnv: Record<string, string>
}

function readLocalEnvironment() {
  const path = resolve('.env.local')
  if (!existsSync(path)) {
    throw new Error('E2E safety check failed: .env.local is missing.')
  }

  const parsed = parseEnv(readFileSync(path, 'utf8'))
  return {
    DATABASE_ENVIRONMENT: process.env.DATABASE_ENVIRONMENT || parsed.DATABASE_ENVIRONMENT,
    DATABASE_URI: process.env.DATABASE_URI || parsed.DATABASE_URI,
    PAYLOAD_SECRET: process.env.PAYLOAD_SECRET || parsed.PAYLOAD_SECRET,
    VERCEL_ENV: process.env.VERCEL_ENV || parsed.VERCEL_ENV,
    VERCEL_TARGET_ENV: process.env.VERCEL_TARGET_ENV || parsed.VERCEL_TARGET_ENV,
  }
}

function databaseIdentity(uri: string) {
  let parsed: URL
  try {
    parsed = new URL(uri)
  } catch {
    throw new Error('E2E safety check failed: DATABASE_URI is invalid.')
  }

  if (!['postgres:', 'postgresql:'].includes(parsed.protocol)) {
    throw new Error('E2E safety check failed: DATABASE_URI must use PostgreSQL.')
  }
  if (!parsed.hostname.toLowerCase().endsWith('.neon.tech')) {
    throw new Error('E2E safety check failed: only the pinned Neon Development database is allowed.')
  }

  const sslMode = parsed.searchParams.get('sslmode')?.toLowerCase()
  if (sslMode && ['disable', 'allow', 'prefer'].includes(sslMode)) {
    throw new Error('E2E safety check failed: the database connection must require TLS.')
  }

  const identity = [
    decodeURIComponent(parsed.username),
    parsed.hostname.toLowerCase(),
    parsed.port || '5432',
    decodeURIComponent(parsed.pathname.replace(/^\//, '')),
  ].join('|')

  if (/\bprod(?:uction)?\b/i.test(identity)) {
    throw new Error('E2E safety check failed: a Production-like database identity was rejected.')
  }

  return createHash('sha256').update(identity).digest('hex')
}

function assertPinnedDatabase(uri: string) {
  if (!existsSync(DATABASE_FINGERPRINT_PATH)) {
    throw new Error('E2E safety check failed: run pnpm test:e2e:pin-db first.')
  }

  const expected = readFileSync(DATABASE_FINGERPRINT_PATH, 'utf8').trim()
  const actual = databaseIdentity(uri)
  if (!/^[a-f0-9]{64}$/i.test(expected)) {
    throw new Error('E2E safety check failed: the Development database fingerprint is invalid.')
  }

  const expectedBuffer = Buffer.from(expected, 'hex')
  const actualBuffer = Buffer.from(actual, 'hex')
  if (expectedBuffer.length !== actualBuffer.length || !timingSafeEqual(expectedBuffer, actualBuffer)) {
    throw new Error('E2E safety check failed: DATABASE_URI does not match the pinned Development database.')
  }
}

export function assertLocalURL(url: string) {
  const parsed = new URL(url)
  if (
    parsed.protocol !== 'http:' ||
    parsed.hostname !== 'localhost' ||
    parsed.port !== '3000' ||
    parsed.username ||
    parsed.password ||
    parsed.pathname !== '/' ||
    parsed.search ||
    parsed.hash
  ) {
    throw new Error('E2E safety check failed: browser traffic is restricted to http://localhost:3000.')
  }
}

export function assertAuthState() {
  if (!existsSync(AUTH_STATE_PATH)) {
    throw new Error('Authenticated state is missing. Run pnpm test:e2e:auth.')
  }
}

export function loadSafeE2EEnvironment(): SafeEnvironment {
  assertLocalURL(`${BASE_URL}/`)
  const local = readLocalEnvironment()
  if (!local.DATABASE_URI || !local.PAYLOAD_SECRET) {
    throw new Error('E2E safety check failed: Development server variables are missing.')
  }
  if (local.VERCEL_ENV === 'production' || local.VERCEL_TARGET_ENV === 'production') {
    throw new Error('E2E safety check failed: a Production Vercel environment was rejected.')
  }
  if (local.DATABASE_ENVIRONMENT && local.DATABASE_ENVIRONMENT !== 'development') {
    throw new Error('E2E safety check failed: DATABASE_ENVIRONMENT must be Development.')
  }

  assertPinnedDatabase(local.DATABASE_URI)

  return {
    webServerEnv: {
      CAREERS_NOTIFICATION_EMAIL: 'recruitment-test@codedway.example',
      CODEDWAY_E2E_SMTP_MODE: 'json',
      DATABASE_ENVIRONMENT: 'development',
      DATABASE_URI: local.DATABASE_URI,
      PAYLOAD_SECRET: local.PAYLOAD_SECRET,
      SITE_URL: BASE_URL,
      SMTP_FROM: 'careers-test@codedway.example',
    },
  }
}

export function isAllowedBrowserURL(value: string) {
  const url = new URL(value)
  return !['http:', 'https:'].includes(url.protocol) || url.origin === BASE_URL
}
