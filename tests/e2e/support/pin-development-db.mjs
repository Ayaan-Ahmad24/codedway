import { createHash } from 'node:crypto'
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { stdin, stdout } from 'node:process'
import { parseEnv } from 'node:util'

const authDirectory = resolve('playwright/.auth')
const fingerprintPath = resolve(authDirectory, 'development-db.sha256')

function fingerprint(uri) {
  let parsed
  try {
    parsed = new URL(uri)
  } catch {
    throw new Error('Refusing to pin: DATABASE_URI is invalid.')
  }
  if (!['postgres:', 'postgresql:'].includes(parsed.protocol)) {
    throw new Error('Refusing to pin: DATABASE_URI must use PostgreSQL.')
  }
  if (!parsed.hostname.toLowerCase().endsWith('.neon.tech')) {
    throw new Error('Refusing to pin: only Neon Development databases are supported.')
  }
  const sslMode = parsed.searchParams.get('sslmode')?.toLowerCase()
  if (sslMode && ['disable', 'allow', 'prefer'].includes(sslMode)) {
    throw new Error('Refusing to pin: the database connection must require TLS.')
  }

  const identity = [
    decodeURIComponent(parsed.username),
    parsed.hostname.toLowerCase(),
    parsed.port || '5432',
    decodeURIComponent(parsed.pathname.replace(/^\//, '')),
  ].join('|')
  if (/\bprod(?:uction)?\b/i.test(identity)) {
    throw new Error('Refusing to pin: a Production-like database identity was detected.')
  }
  return createHash('sha256').update(identity).digest('hex')
}

const parsed = parseEnv(await readFile(resolve('.env.local'), 'utf8'))
const databaseURI = process.env.DATABASE_URI || parsed.DATABASE_URI
if (!databaseURI) throw new Error('Refusing to pin: DATABASE_URI is missing.')

const prompt = createInterface({ input: stdin, output: stdout })
const confirmation = await prompt.question(
  'Confirm that .env.local contains the Development database by typing DEVELOPMENT: ',
)
prompt.close()
if (confirmation !== 'DEVELOPMENT') throw new Error('Development database pinning cancelled.')

await mkdir(authDirectory, { recursive: true })
await writeFile(fingerprintPath, `${fingerprint(databaseURI)}\n`, { encoding: 'utf8', mode: 0o600 })
try {
  await chmod(fingerprintPath, 0o600)
} catch {
  // Windows may not apply POSIX mode bits; the ignored local directory remains the security boundary.
}
console.log('Development database fingerprint saved locally. No connection value was printed.')
