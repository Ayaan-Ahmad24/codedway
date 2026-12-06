import type { Field } from 'payload'

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const localAssetPattern = /^\/(?:[a-zA-Z0-9._-]+\/)*[a-zA-Z0-9_-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/i

export function validateMediaReference(value: unknown) {
  if (typeof value !== 'string' || value.length > 2048) {
    return 'Enter a valid approved asset reference.'
  }

  if (value.startsWith('/')) {
    if (
      value.startsWith('//') ||
      value.includes('\\') ||
      value.includes('?') ||
      value.includes('#')
    ) {
      return 'Local assets must use a clean root-relative path.'
    }

    try {
      if (decodeURIComponent(value).split('/').includes('..')) {
        return 'Local asset paths cannot contain traversal segments.'
      }
    } catch {
      return 'Enter a valid local asset path.'
    }

    return localAssetPattern.test(value)
      ? true
      : 'Use a supported local AVIF, GIF, JPEG, PNG, SVG, or WebP asset path.'
  }

  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password
      ? true
      : 'External media must use HTTPS without embedded credentials.'
  } catch {
    return 'Enter a valid approved asset reference.'
  }
}

export function normalizeSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function slugField(source: 'name' | 'title'): Field {
  return {
    name: 'slug',
    type: 'text',
    admin: {
      description: 'Lowercase URL segment. It is generated from the title when left blank.',
      position: 'sidebar',
    },
    hooks: {
      beforeValidate: [
        ({ siblingData, value }) => {
          const current = typeof value === 'string' ? value : ''
          const sourceValue = typeof siblingData?.[source] === 'string' ? siblingData[source] : ''
          return normalizeSlug(current || sourceValue)
        },
      ],
    },
    index: true,
    maxLength: 96,
    required: true,
    unique: true,
    validate: (value: unknown) =>
      typeof value === 'string' && slugPattern.test(value)
        ? true
        : 'Use lowercase letters, numbers, and single hyphens only.',
  }
}

export const seoFields: Field = {
  name: 'seo',
  type: 'group',
  admin: {
    description: 'Optional search metadata. Public copy is used as the fallback.',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      maxLength: 60,
    },
    {
      name: 'description',
      type: 'textarea',
      maxLength: 160,
    },
    {
      name: 'noIndex',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Exclude this published page from search indexing and the sitemap.',
      },
    },
  ],
}

export const mediaFields: Field[] = [
  {
    name: 'url',
    type: 'text',
    admin: {
      description:
        'A version-controlled root-relative image path or stable, approved HTTPS URL. Persistent uploads are disabled.',
    },
    required: true,
    validate: validateMediaReference,
  },
  {
    name: 'alt',
    type: 'text',
    maxLength: 180,
    required: true,
  },
  {
    name: 'caption',
    type: 'text',
    maxLength: 240,
  },
  {
    name: 'width',
    type: 'number',
    min: 1,
    max: 10000,
    required: true,
  },
  {
    name: 'height',
    type: 'number',
    min: 1,
    max: 10000,
    required: true,
  },
  {
    name: 'rightsConfirmed',
    type: 'checkbox',
    access: {
      read: ({ req }) => Boolean(req.user),
    },
    defaultValue: false,
    admin: {
      description: 'Confirm Codedway is permitted to publish this asset.',
    },
  },
]

