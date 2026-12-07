import type { Access, CollectionConfig } from 'payload'

const self: Access = ({ req: { user } }) =>
  user
    ? {
        id: { equals: user.id },
      }
    : false

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: ({ req: { user } }) => Boolean(user),
    create: () => false,
    delete: () => false,
    read: self,
    update: self,
  },
  admin: {
    group: 'Settings',
    useAsTitle: 'email',
  },
  auth: {
    lockTime: 10 * 60 * 1000,
    maxLoginAttempts: 5,
  },
  fields: [],
}
