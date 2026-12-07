import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/content'
import { admins } from '@/access/roles'

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  access: {
    admin: ({ req }) => Boolean(req.user),
    // Public submissions go through /api/contact with a deliberate server-side create.
    create: admins,
    delete: admins,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    group: 'Inbox',
    defaultColumns: ['name', 'email', 'topic', 'status', 'submittedAt'],
    useAsTitle: 'name',
  },
  defaultSort: '-submittedAt',
  fields: [
    { name: 'name', type: 'text', maxLength: 120, required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'company', type: 'text', maxLength: 160 },
    { name: 'phone', type: 'text', maxLength: 40 },
    {
      name: 'topic',
      type: 'select',
      options: [
        { label: 'A new product or service', value: 'new-product' },
        { label: 'Improving an existing product', value: 'existing-product' },
        { label: 'Technical or platform support', value: 'technical-support' },
        { label: 'Something else', value: 'other' },
      ],
      required: true,
    },
    { name: 'message', type: 'textarea', maxLength: 6000, required: true },
    {
      name: 'privacyConsent',
      type: 'checkbox',
      admin: {
        description: 'Recorded from the public inquiry form at submission time.',
        readOnly: true,
      },
      defaultValue: false,
      required: true,
    },
    {
      name: 'submittedAt',
      type: 'date',
      admin: { date: { displayFormat: 'yyyy-MM-dd HH:mm' }, readOnly: true },
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      admin: { position: 'sidebar' },
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'In progress', value: 'in-progress' },
        { label: 'Resolved', value: 'resolved' },
      ],
      required: true,
    },
  ],
}
