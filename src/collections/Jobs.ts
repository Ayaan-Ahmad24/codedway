import { APIError, type CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '@/access/content'
import { seoFields, slugField } from '@/fields/content'
import { nextPublicationData } from '@/lib/cms/publication'
import { contentRevalidationHooks } from '@/lib/cms/revalidation'

const revalidation = contentRevalidationHooks({ listingPath: '/careers', tag: 'jobs' })

type JobPublication = {
  _status?: 'draft' | 'published' | null
  applicationDeadline?: string | null
  jobStatus?: 'closed' | 'open' | null
  salary?: {
    currency?: string | null
    interval?: 'annual' | 'hourly' | 'monthly' | null
    maximum?: number | null
    minimum?: number | null
  } | null
  slug?: string | null
}

export const Jobs: CollectionConfig = {
  slug: 'jobs',
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: authenticated,
    delete: authenticated,
    read: publishedOrAuthenticated,
    readVersions: authenticated,
    update: authenticated,
  },
  admin: {
    group: 'Publishing',
    defaultColumns: [
      'title',
      'department',
      'employmentType',
      'workMode',
      'jobStatus',
      '_status',
      'updatedAt',
    ],
    useAsTitle: 'title',
  },
  defaultSort: ['department', 'title'],
  fields: [
    {
      name: 'title',
      type: 'text',
      maxLength: 160,
      required: true,
    },
    slugField('title'),
    {
      name: 'department',
      type: 'text',
      index: true,
      maxLength: 100,
      required: true,
    },
    {
      name: 'employmentType',
      type: 'select',
      options: [
        { label: 'Full-time', value: 'full-time' },
        { label: 'Part-time', value: 'part-time' },
        { label: 'Contract', value: 'contract' },
        { label: 'Temporary', value: 'temporary' },
        { label: 'Internship', value: 'internship' },
      ],
      required: true,
    },
    {
      name: 'location',
      type: 'text',
      maxLength: 160,
      required: true,
    },
    {
      name: 'workMode',
      type: 'select',
      options: [
        { label: 'On-site', value: 'on-site' },
        { label: 'Hybrid', value: 'hybrid' },
        { label: 'Remote', value: 'remote' },
      ],
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
    },
    {
      name: 'responsibilities',
      type: 'array',
      fields: [
        { name: 'item', type: 'text', maxLength: 500, required: true },
      ],
      maxRows: 20,
      required: true,
    },
    {
      name: 'requirements',
      type: 'array',
      fields: [
        { name: 'item', type: 'text', maxLength: 500, required: true },
      ],
      maxRows: 20,
      required: true,
    },
    {
      name: 'salary',
      type: 'group',
      admin: { description: 'Optional public salary range. Complete every field or leave all blank.' },
      fields: [
        { name: 'minimum', type: 'number', min: 0 },
        { name: 'maximum', type: 'number', min: 0 },
        {
          name: 'currency',
          type: 'text',
          maxLength: 3,
          minLength: 3,
          validate: (value: unknown) =>
            value == null || value === '' || /^[A-Z]{3}$/.test(String(value))
              ? true
              : 'Use a three-letter uppercase ISO currency code.',
        },
        {
          name: 'interval',
          type: 'select',
          options: [
            { label: 'Annual', value: 'annual' },
            { label: 'Monthly', value: 'monthly' },
            { label: 'Hourly', value: 'hourly' },
          ],
        },
      ],
    },
    {
      name: 'applicationDeadline',
      type: 'date',
      admin: {
        date: { pickerAppearance: 'dayAndTime' },
        position: 'sidebar',
      },
      index: true,
      required: true,
    },
    {
      name: 'jobStatus',
      type: 'select',
      admin: {
        description: 'Only open, published, unexpired roles accept applications.',
        position: 'sidebar',
      },
      defaultValue: 'closed',
      index: true,
      options: [
        { label: 'Open', value: 'open' },
        { label: 'Closed', value: 'closed' },
      ],
      required: true,
    },
    seoFields,
  ],
  hooks: {
    afterChange: [revalidation.afterChange],
    afterDelete: [revalidation.afterDelete],
    beforeChange: [
      ({ data, originalDoc }) => {
        const next = nextPublicationData<JobPublication>(data, originalDoc)
        if (next.slug === 'apply') {
          throw new APIError('The job slug “apply” is reserved.', 400)
        }

        const salary = next.salary
        const salaryParts = [salary?.minimum, salary?.maximum, salary?.currency, salary?.interval]
        const hasSalary = salaryParts.some((value) => value !== undefined && value !== null && value !== '')
        const completeSalary = salaryParts.every(
          (value) => value !== undefined && value !== null && value !== '',
        )
        if (hasSalary && !completeSalary) {
          throw new APIError('Complete every salary range field or leave the range blank.', 400)
        }
        if (
          completeSalary &&
          typeof salary?.minimum === 'number' &&
          typeof salary.maximum === 'number' &&
          salary.minimum > salary.maximum
        ) {
          throw new APIError('Salary minimum cannot exceed salary maximum.', 400)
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
