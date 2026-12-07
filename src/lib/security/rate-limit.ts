import { createHmac } from 'node:crypto'

type RateEntry = { count: number; expiresAt: number }

const MAX_KEYS = 5000

/** The caller's IP from the platform proxy headers, bounded and sanitised. */
export function clientAddress(headers: Headers | undefined) {
  const forwarded = headers?.get('x-forwarded-for')?.split(',')[0]?.trim()
  const address = forwarded || headers?.get('x-real-ip')?.trim() || 'unknown'
  return address.length <= 128 && !/[\u0000-\u0020\u007f]/.test(address) ? address : 'unknown'
}

/**
 * A fixed-window, in-memory limiter keyed by an HMAC of the parts, so raw
 * emails and IPs are never held in memory. Per instance only: it slows abuse
 * on one server and pairs with Payload's own per-account lockout.
 */
export function createRateLimiter({ max, windowMs }: { max: number; windowMs: number }) {
  const attempts = new Map<string, RateEntry>()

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

  /** Counts one attempt. Returns the seconds to wait when over the limit, otherwise null. */
  return function consume(secret: string, ...parts: string[]): number | null {
    const now = Date.now()
    prune(now)
    const key = createHmac('sha256', secret).update(parts.join('\u0000')).digest('hex')
    const current = attempts.get(key)
    if (!current || current.expiresAt <= now) {
      attempts.set(key, { count: 1, expiresAt: now + windowMs })
      return null
    }
    current.count += 1
    if (current.count <= max) return null
    return Math.max(1, Math.ceil((current.expiresAt - now) / 1000))
  }
}
