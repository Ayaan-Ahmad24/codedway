import { createHash, timingSafeEqual } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseEnv } from 'node:util'

const localEnvPath = resolve('.env.local')
const fingerprintPath = resolve('playwright/.auth/development-db.sha256')
const local = existsSync(localEnvPath) ? parseEnv(readFileSync(localEnvPath, 'utf8')) : {}
const value = (name) => process.env[name]?.trim() || local[name]?.trim()

if (
  value('VERCEL_ENV') === 'production' ||
  value('VERCEL_TARGET_ENV') === 'production' ||
  value('DATABASE_ENVIRONMENT') === 'production'
) {
  throw new Error('Migration safety check failed: Production environments are never permitted.')
}
if (
  value('VERCEL_ENV') === 'preview' ||
  value('VERCEL_TARGET_ENV') === 'preview' ||
  value('DATABASE_ENVIRONMENT') === 'preview'
) {
  throw new Error('Migration safety check failed: Preview environments are never permitted.')
}

const siteURL = new URL(value('SITE_URL') || 'http://invalid.invalid')
if (siteURL.protocol !== 'http:' || !['localhost', '127.0.0.1', '::1'].includes(siteURL.hostname)) {
  throw new Error('Migration safety check failed: SITE_URL must be local Development.')
}

const databaseURI = value('DATABASE_URI')
if (!databaseURI) throw new Error('Migration safety check failed: DATABASE_URI is missing.')

const database = new URL(databaseURI)
if (!['postgres:', 'postgresql:'].includes(database.protocol)) {
  throw new Error('Migration safety check failed: DATABASE_URI must use PostgreSQL.')
}
if (!database.hostname.toLowerCase().endsWith('.neon.tech')) {
  throw new Error('Migration safety check failed: only the pinned Neon Development database is allowed.')
}
const sslMode = database.searchParams.get('sslmode')?.toLowerCase()
if (!sslMode || ['disable', 'allow', 'prefer'].includes(sslMode)) {
  throw new Error('Migration safety check failed: the database connection must require TLS.')
}

if (!existsSync(fingerprintPath)) {
  throw new Error('Migration safety check failed: run pnpm test:e2e:pin-db after verifying Development.')
}
const expected = readFileSync(fingerprintPath, 'utf8').trim()
if (!/^[a-f0-9]{64}$/i.test(expected)) {
  throw new Error('Migration safety check failed: the Development database fingerprint is invalid.')
}

const identity = [
  decodeURIComponent(database.username),
  database.hostname.toLowerCase(),
  database.port || '5432',
  decodeURIComponent(database.pathname.replace(/^\//, '')),
].join('|')
const actual = createHash('sha256').update(identity).digest('hex')
const expectedBuffer = Buffer.from(expected, 'hex')
const actualBuffer = Buffer.from(actual, 'hex')
if (expectedBuffer.length !== actualBuffer.length || !timingSafeEqual(expectedBuffer, actualBuffer)) {
  throw new Error('Migration safety check failed: DATABASE_URI is not the pinned Development database.')
}

console.log('Migration safety check passed for the pinned Development database.')
