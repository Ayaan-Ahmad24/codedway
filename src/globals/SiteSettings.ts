import type { GlobalConfig } from 'payload'

import { siteFacts } from '@/config/site'

import { admins } from '@/access/roles'

import { linesField, revalidateGlobal, textField } from './shared'

const socialPlatforms = ['LinkedIn', 'GitHub', 'X', 'Instagram', 'Facebook', 'YouTube', 'Dribbble', 'Behance', 'Upwork', 'Clutch', 'Other']

/** Company facts, contact details, social links, SEO defaults and the hero status line. */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  access: { read: () => true, update: admins },
  admin: {
    description: 'Facts and details used across every page, the footer, metadata and structured data. Admins only.',
    group: 'Settings',
  },
  hooks: { afterChange: [revalidateGlobal('globals')] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Company',
          fields: [
            {
              type: 'row',
              fields: [textField('name', 'Company name', siteFacts.name, { maxLength: 80 }), textField('email', 'Public email', siteFacts.email, { maxLength: 160 })],
            },
            textField('tagline', 'Tagline', siteFacts.tagline, { maxLength: 160 }),
            textField('description', 'Short description', siteFacts.description, { maxLength: 400, textarea: true }),
            {
              type: 'row',
              fields: [
                textField('country', 'Country', siteFacts.country, { maxLength: 80 }),
                textField('responseTime', 'Reply time', siteFacts.responseTime, { description: 'Reads after “Replies”, e.g. “within one business day”.', maxLength: 80 }),
              ],
            },
            textField('workingHours', 'Working hours', siteFacts.workingHours, { maxLength: 120 }),
            linesField('languages', 'Languages', siteFacts.languages, 60),
          ],
        },
        {
          label: 'Social',
          fields: [
            {
              name: 'socials',
              type: 'array',
              admin: { description: 'Shown in the footer. Only add profiles the company runs.' },
              fields: [
                { type: 'row', fields: [
                  { name: 'platform', type: 'select', options: socialPlatforms, required: true },
                  {
                    name: 'url',
                    type: 'text',
                    required: true,
                    validate: (value: string | null | undefined) => (value && /^https:\/\/[^\s]+$/.test(value) ? true : 'Use a full https:// link.'),
                  },
                ] },
              ],
              label: 'Social profiles',
              maxRows: 12,
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            textField('seoTitle', 'Homepage title', 'Codedway — Web, mobile and AI software studio in Pakistan', { maxLength: 70 }),
            textField(
              'seoDescription',
              'Homepage description',
              'Codedway designs and builds web apps, mobile apps, e-commerce stores and AI features for startups and growing businesses. Fixed quotes, weekly previews, and you own the code.',
              { maxLength: 200, textarea: true },
            ),
            {
              name: 'ogImage',
              type: 'upload',
              admin: { description: 'Image used when pages are shared (1200 × 630). Leave empty for the generated card.' },
              filterOptions: { mimeType: { contains: 'image' } },
              label: 'Share image',
              relationTo: 'media',
            },
          ],
        },
        {
          label: 'Announcement',
          fields: [
            {
              name: 'announcementEnabled',
              type: 'checkbox',
              defaultValue: false,
              label: 'Show a status line above the homepage headline',
            },
            textField('announcement', 'Status line', 'Booking new projects', {
              description: 'Keep it true and short, e.g. availability. It appears only while the box above is ticked.',
              maxLength: 80,
            }),
          ],
        },
      ],
    },
  ],
}
