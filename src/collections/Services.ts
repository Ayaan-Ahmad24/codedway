import { APIError, type CollectionConfig, type PayloadRequest } from 'payload'

import { authenticated, publishedOrAuthenticated } from '@/access/content'
import { mediaFields, seoFields, slugField } from '@/fields/content'
import { assertApprovedMedia, nextPublicationData } from '@/lib/cms/publication'
import { contentRevalidationHooks } from '@/lib/cms/revalidation'

const revalidation = contentRevalidationHooks({ listingPath: '/services', tag: 'services' })

type ServicePublication = {
  _status?: 'draft' | 'published' | null
  id?: number | string
}

async function assertNotUsedByPublishedProject(req: PayloadRequest, serviceID: number | string) {
  const projects = await req.payload.find({
    collection: 'projects',
    depth: 0,
    draft: false,
    limit: 1,
    overrideAccess: false,
    pagination: false,
    req,
    where: {
      and: [
        { _status: { equals: 'published' } },
        { relatedServices: { contains: serviceID } },
      ],
    },
  })
  if (projects.docs.length > 0) {
    throw new APIError('A service referenced by a published case study cannot be unpublished or deleted.', 400)
  }
}

export const Services: CollectionConfig = {
  slug: 'services',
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
    defaultColumns: ['name', 'category', '_status', 'featured', 'sortOrder', 'updatedAt'],
    useAsTitle: 'name',
  },
  defaultSort: 'sortOrder',
  fields: [
    {
      name: 'name',
      type: 'text',
      maxLength: 120,
      required: true,
    },
    slugField('name'),
    {
      name: 'summary',
      type: 'textarea',
      maxLength: 240,
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      maxLength: 12000,
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Strategy & discovery', value: 'strategy' },
        { label: 'Experience design', value: 'design' },
        { label: 'Product engineering', value: 'engineering' },
        { label: 'Platforms & systems', value: 'platforms' },
      ],
      required: true,
    },
    {
      name: 'capabilities',
      type: 'array',
      fields: [
        {
          name: 'item',
          type: 'text',
          maxLength: 180,
          required: true,
        },
      ],
      maxRows: 12,
      required: true,
    },
    {
      name: 'deliverables',
      type: 'array',
      fields: [
        {
          name: 'item',
          type: 'text',
          maxLength: 180,
          required: true,
        },
      ],
      maxRows: 12,
      required: true,
    },
    {
      name: 'technologies',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          maxLength: 80,
          required: true,
        },
      ],
      maxRows: 20,
    },
    {
      name: 'faqs',
      type: 'array',
      fields: [
        {
          name: 'question',
          type: 'text',
          maxLength: 180,
          required: true,
        },
        {
          name: 'answer',
          type: 'textarea',
          maxLength: 1200,
          required: true,
        },
      ],
      maxRows: 12,
    },
    {
      name: 'media',
      type: 'array',
      fields: mediaFields,
      maxRows: 8,
    },
    seoFields,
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
    beforeDelete: [
      async ({ id, req }) => {
        await assertNotUsedByPublishedProject(req, id)
      },
    ],
    beforeChange: [
      async ({ data, originalDoc, req }) => {
        const next = nextPublicationData<ServicePublication>(data, originalDoc)
        if (originalDoc?._status === 'published' && next._status !== 'published' && originalDoc.id != null) {
          await assertNotUsedByPublishedProject(req, originalDoc.id)
        }
        assertApprovedMedia(next, 'service')
        return data
      },
    ],
  },
  versions: {
    drafts: true,
    maxPerDoc: 25,
  },
}

