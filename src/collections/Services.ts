import { APIError, type CollectionConfig, type PayloadRequest } from 'payload'

import { authenticated, publishedOrAuthenticated } from '@/access/content'
import { mediaFields, seoFields, slugField } from '@/fields/content'
import { assertApprovedMedia, nextPublicationData } from '@/lib/cms/publication'
import { contentRevalidationHooks } from '@/lib/cms/revalidation'
import { iconOptions } from '@/globals/shared'

const serviceIconOptions = ['web', 'mobile', 'design', 'ai', 'commerce', 'care'].map((value) => ({
  label: value === 'ai' ? 'AI' : value.charAt(0).toUpperCase() + value.slice(1),
  value,
}))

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
      type: 'tabs',
      tabs: [
        {
          label: 'Overview',
          fields: [
            { name: 'name', type: 'text', maxLength: 120, required: true },
            slugField('name'),
            {
              name: 'summary',
              type: 'textarea',
              admin: { description: 'One or two sentences. Shown on the services list, the homepage and related-service cards.' },
              maxLength: 240,
              required: true,
            },
            {
              name: 'headline',
              type: 'text',
              admin: { description: 'The large heading at the top of the service page.' },
              maxLength: 160,
            },
            {
              name: 'description',
              type: 'textarea',
              admin: { description: 'The paragraph under the headline.' },
              label: 'Intro',
              maxLength: 12000,
              required: true,
            },
            {
              type: 'row',
              fields: [
                { name: 'icon', type: 'select', defaultValue: 'web', options: serviceIconOptions, required: true },
                {
                  name: 'timeline',
                  type: 'text',
                  admin: { description: 'For example: 6 to 14 weeks for a first release.' },
                  label: 'Typical timeline',
                  maxLength: 80,
                },
              ],
            },
            {
              name: 'capabilities',
              type: 'array',
              admin: { description: 'The kinds of client this service suits.' },
              fields: [{ name: 'item', type: 'text', maxLength: 180, required: true }],
              label: 'Who this is for',
              maxRows: 12,
              required: true,
            },
            {
              name: 'deliverables',
              type: 'array',
              fields: [{ name: 'item', type: 'text', maxLength: 180, required: true }],
              maxRows: 12,
              required: true,
            },
            {
              name: 'technologies',
              type: 'array',
              admin: { description: 'The usual stack, shown on the services list and as deliverable chips.' },
              fields: [{ name: 'name', type: 'text', maxLength: 80, required: true }],
              label: 'Usual stack',
              maxRows: 20,
            },
          ],
        },
        {
          label: 'Page sections',
          fields: [
            {
              name: 'outcomes',
              type: 'array',
              admin: { description: 'What you get. The first three also float beside the page heading.' },
              fields: [
                { name: 'title', type: 'text', maxLength: 80, required: true },
                { name: 'text', type: 'textarea', maxLength: 300, required: true },
              ],
              maxRows: 8,
            },
            {
              name: 'problems',
              type: 'array',
              admin: { description: 'Problems we fix: the problem, then what we do about it.' },
              fields: [
                { name: 'problem', type: 'text', maxLength: 160, required: true },
                { name: 'fix', type: 'textarea', maxLength: 300, required: true },
              ],
              maxRows: 6,
            },
            {
              name: 'examples',
              type: 'array',
              admin: { description: 'What we can build: kinds of product this service covers.' },
              fields: [
                { name: 'icon', type: 'select', defaultValue: 'spark', options: iconOptions, required: true },
                { name: 'title', type: 'text', maxLength: 80, required: true },
                { name: 'text', type: 'textarea', maxLength: 240, required: true },
              ],
              maxRows: 9,
            },
            {
              name: 'phases',
              type: 'array',
              admin: { description: 'How it runs, in order.' },
              fields: [
                { name: 'title', type: 'text', maxLength: 80, required: true },
                { name: 'duration', type: 'text', maxLength: 60, required: true },
                { name: 'text', type: 'textarea', maxLength: 400, required: true },
              ],
              maxRows: 8,
            },
            {
              name: 'handover',
              type: 'array',
              admin: { description: 'Yours to keep: what the client owns at the end.' },
              fields: [{ name: 'item', type: 'text', maxLength: 180, required: true }],
              maxRows: 10,
            },
            {
              name: 'tools',
              type: 'array',
              admin: { description: 'Tools shown as logos under the page heading. Leave empty to use the usual stack.' },
              fields: [{ name: 'name', type: 'text', maxLength: 80, required: true }],
              maxRows: 16,
            },
            {
              name: 'faqs',
              type: 'array',
              fields: [
                { name: 'question', type: 'text', maxLength: 180, required: true },
                { name: 'answer', type: 'textarea', maxLength: 1200, required: true },
              ],
              label: 'FAQs',
              maxRows: 12,
            },
            {
              name: 'related',
              type: 'relationship',
              admin: { description: 'Often paired with: up to three other services.' },
              hasMany: true,
              maxRows: 3,
              relationTo: 'services',
            },
            { name: 'media', type: 'array', fields: mediaFields, maxRows: 8 },
          ],
        },
        {
          label: 'Menu & SEO',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'menuGroup',
                  type: 'select',
                  defaultValue: 'build',
                  label: 'Menu group',
                  options: [
                    { label: 'Build your product', value: 'build' },
                    { label: 'Shape and grow it', value: 'grow' },
                  ],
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
              ],
            },
            {
              name: 'menuText',
              type: 'text',
              admin: { description: 'A short line under the name in the Services menu. Falls back to the summary.' },
              label: 'Menu description',
              maxLength: 120,
            },
            seoFields,
          ],
        },
      ],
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

