const common = new Set([
  'password',
  'password1',
  'password123',
  'qwerty123',
  '123456789012',
  'letmein123',
  'welcome123',
  'admin123456',
  'codedway123',
  'iloveyou123',
])

export const PASSWORD_MIN_LENGTH = 12
export const PASSWORD_MAX_LENGTH = 128

/** Returns an error message for a weak password, or null when it is acceptable. */
export function passwordProblem(password: string, email?: string | null): string | null {
  if (password.length < PASSWORD_MIN_LENGTH) return `Use at least ${PASSWORD_MIN_LENGTH} characters.`
  if (password.length > PASSWORD_MAX_LENGTH) return `Use at most ${PASSWORD_MAX_LENGTH} characters.`
  if (!/[a-z]/i.test(password) || !/\d/.test(password)) return 'Use both letters and numbers.'
  if (/^(.)\1+$/.test(password)) return 'Avoid repeating a single character.'
  const lower = password.toLowerCase()
  if (common.has(lower)) return 'This password is too common.'
  const local = email?.split('@')[0]?.toLowerCase()
  if (local && local.length >= 4 && lower.includes(local)) return 'Do not include your email name in the password.'
  return null
}
