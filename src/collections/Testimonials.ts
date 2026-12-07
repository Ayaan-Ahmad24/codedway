import { APIError, type CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '@/access/content'
import { mediaFields } from '@/fields/content'
import { nextPublicationData } from '@/lib/cms/publication'
import { contentRevalidationHooks } from '@/lib/cms/revalidation'

const revalidation = contentRevalidationHooks({ listingPath: '/', tag: 'testimonials' })

type TestimonialPublication = {
  _status?: 'draft' | 'published' | null
  approvalConfirmed?: boolean | null
  image?: Array<{ rightsConfirmed?: boolean | null; url?: string | null }> | null
}

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: authenticated,
    delete: authenticated,
    read: publishedOrAuthenticated,
    readVersions: authenticated,
    update: authenticated,
  },
  admin: {
    group: 'Work',
    defaultColumns: ['clientName', 'company', '_status', 'approvalConfirmed', 'sortOrder', 'updatedAt'],
    useAsTitle: 'clientName',
  },
  defaultSort: 'sortOrder',
  fields: [
    {
      name: 'clientName',
      type: 'text',
      maxLength: 140,
      required: true,
    },
    {
      name: 'role',
      type: 'text',
      maxLength: 140,
      required: true,
    },
    {
      name: 'company',
      type: 'text',
      maxLength: 140,
      required: true,
    },
    {
      name: 'quote',
      type: 'textarea',
      maxLength: 1200,
      required: true,
    },
    {
      name: 'image',
      type: 'array',
      fields: mediaFields,
      maxRows: 1,
    },
    {
      name: 'project',
      type: 'relationship',
      relationTo: 'projects',
    },
    {
      name: 'approvalConfirmed',
      type: 'checkbox',
      access: {
        read: ({ req }) => Boolean(req.user),
      },
      admin: {
        description: 'Confirm the client approved this exact quote and attribution for publication.',
        position: 'sidebar',
      },
      defaultValue: false,
    },
    {
      name: 'sortOrder',
      type: 'number',
      admin: { position: 'sidebar' },
      defaultValue: 100,
      max: 9999,
      min: 0,
      required: true,
    },
    {
      name: 'featured',
      type: 'checkbox',
      admin: { position: 'sidebar' },
      defaultValue: false,
    },
  ],
  hooks: {
    afterChange: [revalidation.afterChange],
    afterDelete: [revalidation.afterDelete],
    beforeChange: [
      ({ data, originalDoc }) => {
        const next = nextPublicationData<TestimonialPublication>(data, originalDoc)
        if (next._status === 'published' && next.approvalConfirmed !== true) {
          throw new APIError('Testimonials require explicit client publication approval.', 400)
        }
        if (
          next._status === 'published' &&
          next.image?.[0]?.url &&
          next.image[0].rightsConfirmed !== true
        ) {
          throw new APIError('The testimonial image requires confirmed publication rights.', 400)
        }
        return data
      },
    ],
  },
  versions: {
    drafts: true,
    maxPerDoc: 25,
  },
}

