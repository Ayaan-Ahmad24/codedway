import { APIError, ValidationError, type CollectionConfig } from 'payload'

import { admins, adminsField, adminsOrSelf } from '@/access/roles'
import { passwordProblem } from '@/lib/security/password-policy'
import { clientAddress, createRateLimiter } from '@/lib/security/rate-limit'

const RESET_WINDOW_MINUTES = 30

// Per server instance; Payload's account lockout still applies on top.
const loginLimiter = createRateLimiter({ max: 20, windowMs: 15 * 60 * 1000 })
const resetByAddress = createRateLimiter({ max: 6, windowMs: 15 * 60 * 1000 })
const resetByAccount = createRateLimiter({ max: 3, windowMs: 60 * 60 * 1000 })

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ '"': '&quot;', '&': '&amp;', "'": '&#39;', '<': '&lt;', '>': '&gt;' })[char] ?? char)
}

function tooMany(seconds: number): never {
  const minutes = Math.ceil(seconds / 60)
  throw new APIError(`Too many attempts. Try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`, 429, undefined, true)
}

function resetEmailHtml(url: string, name?: string | null) {
  const safeUrl = escapeHtml(url)
  const greeting = name ? `Hi ${escapeHtml(name)},` : 'Hi,'
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;background:#FAF9F6;font-family:'DM Sans',Arial,sans-serif;color:#1D2226">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#FFFFFF;border-radius:20px;padding:36px">
          <tr><td>
            <p style="margin:0 0 24px;font-size:20px;font-weight:800;letter-spacing:-0.03em">Codedway CMS</p>
            <h1 style="margin:0 0 12px;font-size:26px;line-height:1.15;letter-spacing:-0.03em">Reset your password</h1>
            <p style="margin:0 0 12px;font-size:16px;line-height:1.6">${greeting}</p>
            <p style="margin:0 0 24px;font-size:16px;line-height:1.6">Someone asked to reset the password for this account. The link below works once and expires in ${RESET_WINDOW_MINUTES} minutes.</p>
            <p style="margin:0 0 28px"><a href="${safeUrl}" style="display:inline-block;background:#C8FF57;color:#1D2226;font-weight:700;text-decoration:none;padding:14px 26px;border-radius:999px">Choose a new password</a></p>
            <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#60696C">If the button does not work, copy this address into your browser:</p>
            <p style="margin:0 0 24px;font-size:13px;line-height:1.5;word-break:break-all;color:#60696C">${safeUrl}</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#60696C">If you did not ask for this, ignore this email. Your password stays the same.</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`
}

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { plural: 'Team', singular: 'Team member' },
  access: {
    admin: ({ req: { user } }) => Boolean(user),
    create: admins,
    delete: admins,
    read: adminsOrSelf,
    unlock: admins,
    update: adminsOrSelf,
  },
  admin: {
    defaultColumns: ['email', 'name', 'role', 'updatedAt'],
    description: 'People who can sign in to the CMS. Admins manage the team and site settings; editors manage content.',
    group: 'Settings',
    useAsTitle: 'email',
  },
  auth: {
    cookies: {
      sameSite: 'Lax',
      secure: process.env.NODE_ENV === 'production',
    },
    forgotPassword: {
      expiration: RESET_WINDOW_MINUTES * 60 * 1000,
      generateEmailHTML: (args) => {
        const siteUrl = (process.env.SITE_URL ?? '').replace(/\/$/, '')
        const user = args?.user as { name?: string | null } | undefined
        return resetEmailHtml(`${siteUrl}/admin/reset/${encodeURIComponent(args?.token ?? '')}`, user?.name)
      },
      generateEmailSubject: () => 'Reset your Codedway CMS password',
      minRequestInterval: 60 * 1000,
    },
    lockTime: 15 * 60 * 1000,
    maxLoginAttempts: 5,
    tokenExpiration: 8 * 60 * 60,
  },
  hooks: {
    beforeOperation: [
      ({ args, operation, req }) => {
        const secret = req.payload.secret
        const address = clientAddress(req.headers)

        if (operation === 'login') {
          const wait = loginLimiter(secret, 'login', address)
          if (wait) tooMany(wait)
        }

        if (operation === 'forgotPassword') {
          const email = String((args as { data?: { email?: unknown } }).data?.email ?? '').trim().toLowerCase()
          const wait = resetByAddress(secret, 'reset-ip', address) ?? (email ? resetByAccount(secret, 'reset-email', email) : null)
          if (wait) tooMany(wait)
        }

        if (operation === 'create' || operation === 'update' || operation === 'resetPassword') {
          const data = (args as { data?: { email?: string; password?: unknown } }).data
          if (typeof data?.password === 'string') {
            const problem = passwordProblem(data.password, data.email ?? (req.user as { email?: string } | null)?.email)
            if (problem) throw new ValidationError({ collection: 'users', errors: [{ message: problem, path: 'password' }] })
          }
        }
        return args
      },
    ],
    beforeChange: [
      async ({ data, operation, originalDoc, req }) => {
        // Keep at least one admin: an admin cannot demote the last admin.
        if (operation === 'update' && originalDoc?.role === 'admin' && data.role && data.role !== 'admin') {
          const others = await req.payload.count({
            collection: 'users',
            overrideAccess: true,
            req,
            where: { and: [{ role: { equals: 'admin' } }, { id: { not_equals: originalDoc.id } }] },
          })
          if (others.totalDocs === 0) {
            throw new ValidationError({ collection: 'users', errors: [{ message: 'Keep at least one admin.', path: 'role' }] })
          }
        }
        return data
      },
    ],
    afterChange: [
      async ({ doc, operation, req }) => {
        // The first account (create-first-user) cannot set its own role, so it
        // would default to editor and leave the CMS without an admin. Promote it.
        if (operation !== 'create' || doc.role === 'admin') return doc
        const admins = await req.payload.count({ collection: 'users', overrideAccess: true, req, where: { role: { equals: 'admin' } } })
        if (admins.totalDocs > 0) return doc
        return req.payload.update({ collection: 'users', data: { role: 'admin' }, id: doc.id, overrideAccess: true, req })
      },
    ],
    beforeDelete: [
      async ({ id, req }) => {
        if (req.user && String(req.user.id) === String(id)) {
          throw new APIError('You cannot delete your own account.', 400, undefined, true)
        }
        const target = await req.payload.findByID({ collection: 'users', depth: 0, id, overrideAccess: true, req })
        if (target?.role === 'admin') {
          const admins = await req.payload.count({ collection: 'users', overrideAccess: true, req, where: { role: { equals: 'admin' } } })
          if (admins.totalDocs <= 1) throw new APIError('Keep at least one admin.', 400, undefined, true)
        }
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      maxLength: 80,
    },
    {
      name: 'role',
      type: 'select',
      access: {
        create: adminsField,
        update: adminsField,
      },
      admin: {
        description: 'Admins manage the team and site settings. Editors manage pages, work, articles, jobs and media.',
        position: 'sidebar',
      },
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      required: true,
      saveToJWT: true,
    },
  ],
}
