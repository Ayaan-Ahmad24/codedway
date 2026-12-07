import type { Access, FieldAccess, PayloadRequest } from 'payload'

export type Role = 'admin' | 'editor'

type WithRole = { role?: Role | null }

export function isAdminUser(user: PayloadRequest['user']): boolean {
  return Boolean(user && (user as WithRole).role === 'admin')
}

export const admins: Access = ({ req }) => isAdminUser(req.user)

export const adminsField: FieldAccess = ({ req }) => isAdminUser(req.user)

/** Admins see everyone; others only themselves. */
export const adminsOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  if (isAdminUser(user)) return true
  return { id: { equals: user.id } }
}
