import { APIError, type CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '@/access/content'
import { mediaFields, seoFields, slugField } from '@/fields/content'
import { assertApprovedMedia, nextPublicationData } from '@/lib/cms/publication'
import { contentRevalidationHooks } from '@/lib/cms/revalidation'

const revalidation = contentRevalidationHooks({ listingPath: '/work', tag: 'projects' })

type ProjectPublication = {
  _status?: 'draft' | 'published' | null
  client?: {
    name?: string | null
    permissionConfirmed?: boolean | null
  } | null
  media?: Array<{ rightsConfirmed?: boolean | null }> | null
  outcomes?: Array<{ statement?: string | null; verified?: boolean | null }> | null
  publicationApproved?: boolean | null
  relatedServices?: Array<number | string | { id: number | string }> | null
}

function relationshipID(value: number | string | { id: number | string }) {
  return typeof value === 'object' ? value.id : value
}

export const Projects: CollectionConfig = {
  slug: 'projects',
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
    defaultColumns: ['title', '_status', 'publicationApproved', 'featured', 'sortOrder', 'updatedAt'],
    useAsTitle: 'title',
  },
  defaultSort: 'sortOrder',
  fields: [
    {
      name: 'title',
      type: 'text',
      maxLength: 140,
      required: true,
    },
    slugField('title'),
    {
      name: 'summary',
      type: 'textarea',
      maxLength: 260,
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      maxLength: 16000,
      required: true,
    },
    {
      name: 'scope',
      type: 'array',
      fields: [
        {
          name: 'item',
          type: 'text',
          maxLength: 180,
          required: true,
        },
      ],
      maxRows: 16,
      required: true,
    },
    {
      name: 'client',
      type: 'group',
      access: {
        read: ({ doc, req }) =>
          Boolean(req.user || (doc as ProjectPublication | undefined)?.client?.permissionConfirmed),
      },
      admin: {
        description: 'Client identity is public only when written permission is confirmed.',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          maxLength: 140,
        },
        {
          name: 'permissionConfirmed',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          name: 'permissionReference',
          type: 'textarea',
          access: {
            read: ({ req }) => Boolean(req.user),
          },
          admin: {
            description: 'Internal note identifying the approval record. Never exposed publicly.',
          },
          maxLength: 1000,
        },
      ],
    },
    {
      name: 'outcomes',
      type: 'array',
      fields: [
        {
          name: 'statement',
          type: 'textarea',
          maxLength: 600,
          required: true,
        },
        {
          name: 'verified',
          type: 'checkbox',
          defaultValue: false,
          required: true,
        },
        {
          name: 'evidence',
          type: 'textarea',
          access: {
            read: ({ req }) => Boolean(req.user),
          },
          admin: {
            description: 'Internal verification note. Never exposed publicly.',
          },
          maxLength: 2000,
        },
      ],
      maxRows: 12,
    },
    {
      name: 'relatedServices',
      type: 'relationship',
      hasMany: true,
      relationTo: 'services',
    },
    {
      name: 'media',
      type: 'array',
      fields: mediaFields,
      maxRows: 12,
    },
    seoFields,
    {
      name: 'publicationApproved',
      type: 'checkbox',
      access: {
        read: ({ req }) => Boolean(req.user),
      },
      admin: {
        description: 'Confirm the complete case study is approved for public release.',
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
      async ({ data, originalDoc, req }) => {
        const next = nextPublicationData<ProjectPublication>(data, originalDoc)
        const clientName = next.client?.name?.trim()

        if (clientName && next.client?.permissionConfirmed !== true) {
          throw new APIError('Client identity requires confirmed publication permission.', 400)
        }

        if (next._status === 'published') {
          if (next.publicationApproved !== true) {
            throw new APIError('Case studies require explicit publication approval.', 400)
          }
          if (next.outcomes?.some((outcome) => outcome.verified !== true)) {
            throw new APIError('Every published outcome must be verified.', 400)
          }

          const relatedServiceIDs = next.relatedServices?.map(relationshipID) ?? []
          if (relatedServiceIDs.length > 0) {
            const publishedServices = await req.payload.find({
              collection: 'services',
              depth: 0,
              draft: false,
              limit: relatedServiceIDs.length,
              overrideAccess: false,
              pagination: false,
              req,
              where: {
                and: [
                  { _status: { equals: 'published' } },
                  { id: { in: relatedServiceIDs } },
                ],
              },
            })
            const publishedIDs = new Set(publishedServices.docs.map((service) => String(service.id)))
            if (relatedServiceIDs.some((id) => !publishedIDs.has(String(id)))) {
              throw new APIError('Every related service must be published before the case study.', 400)
            }
          }
        }

        assertApprovedMedia(next, 'project')
        return data
      },
    ],
  },
  versions: {
    drafts: true,
    maxPerDoc: 25,
  },
}

