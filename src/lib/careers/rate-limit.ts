import { createHmac } from 'node:crypto'

const WINDOW_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 5
const MAX_KEYS = 5000

type RateEntry = { count: number; expiresAt: number }
const attempts = new Map<string, RateEntry>()

function clientAddress(headers: Headers) {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  const address = forwarded || headers.get('x-real-ip')?.trim() || 'unknown'
  return address.length <= 128 && !/[\u0000-\u0020\u007f]/.test(address) ? address : 'unknown'
}

function prune(now: number) {
  for (const [key, entry] of attempts) {
    if (entry.expiresAt <= now) attempts.delete(key)
  }
  while (attempts.size >= MAX_KEYS) {
    const oldest = attempts.keys().next().value as string | undefined
    if (!oldest) break
    attempts.delete(oldest)
  }
}

export function consumeApplicationRateLimit(headers: Headers, jobSlug: string, secret: string) {
  const now = Date.now()
  prune(now)
  const key = createHmac('sha256', secret)
    .update(`${clientAddress(headers)}\u0000${jobSlug}`)
    .digest('hex')
  const current = attempts.get(key)

  if (!current || current.expiresAt <= now) {
    attempts.set(key, { count: 1, expiresAt: now + WINDOW_MS })
    return null
  }

  current.count += 1
  attempts.delete(key)
  attempts.set(key, current)
  if (current.count <= MAX_ATTEMPTS) return null

  return Math.max(1, Math.ceil((current.expiresAt - now) / 1000))
}
