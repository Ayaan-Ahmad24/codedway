import { APIError, type Access, type CollectionConfig, type Where } from 'payload'

import { authenticated } from '@/access/content'
import { mediaFields, seoFields, slugField } from '@/fields/content'
import { assertApprovedMedia, nextPublicationData } from '@/lib/cms/publication'
import { contentRevalidationHooks } from '@/lib/cms/revalidation'

const revalidation = contentRevalidationHooks({ listingPath: '/insights', tag: 'articles' })

const publishedArticleOrAuthenticated: Access = ({ req }) => {
  if (req.user) return true

  const published: Where = {
    and: [
      { _status: { equals: 'published' } },
      { publishedAt: { less_than_equal: new Date().toISOString() } },
    ],
  }
  return published
}

type ArticlePublication = {
  _status?: 'draft' | 'published' | null
  featuredImage?: Array<{ rightsConfirmed?: boolean | null }> | null
  openGraphImage?: Array<{ rightsConfirmed?: boolean | null }> | null
  publishedAt?: string | null
}

export const Articles: CollectionConfig = {
  slug: 'articles',
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: authenticated,
    delete: authenticated,
    read: publishedArticleOrAuthenticated,
    readVersions: authenticated,
    update: authenticated,
  },
  admin: {
    group: 'Publishing',
    defaultColumns: ['title', 'category', 'publishedAt', '_status', 'featured', 'updatedAt'],
    useAsTitle: 'title',
  },
  defaultSort: '-publishedAt',
  fields: [
    {
      name: 'title',
      type: 'text',
      maxLength: 160,
      required: true,
    },
    slugField('title'),
    {
      name: 'excerpt',
      type: 'textarea',
      maxLength: 320,
      required: true,
    },
    {
      name: 'body',
      type: 'richText',
      required: true,
    },
    {
      name: 'category',
      type: 'text',
      index: true,
      maxLength: 80,
      required: true,
    },
    {
      name: 'cover',
      type: 'upload',
      admin: { description: 'Cover photo from the media library. Shown on the article, its card and when shared.' },
      filterOptions: { mimeType: { contains: 'image' } },
      relationTo: 'media',
    },
    {
      name: 'featuredImage',
      type: 'array',
      admin: { description: 'Optional approved image reference by URL. The cover upload above is used first.' },
      fields: mediaFields,
      maxRows: 1,
    },
    {
      name: 'author',
      type: 'text',
      admin: { description: 'Optional genuine author name. Leave blank when not attributable.' },
      maxLength: 140,
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        date: { pickerAppearance: 'dayAndTime' },
        description: 'Set automatically on first publication when left blank.',
        position: 'sidebar',
      },
      index: true,
    },
    {
      name: 'featured',
      type: 'checkbox',
      admin: { position: 'sidebar' },
      defaultValue: false,
    },
    seoFields,
    {
      name: 'openGraphImage',
      type: 'array',
      admin: { description: 'Optional approved image for social sharing.' },
      fields: mediaFields,
      maxRows: 1,
    },
  ],
  hooks: {
    afterChange: [revalidation.afterChange],
    afterDelete: [revalidation.afterDelete],
    beforeChange: [
      ({ data, originalDoc }) => {
        const next = nextPublicationData<ArticlePublication>(data, originalDoc)
        if (next._status !== 'published') return data

        const publishedAt = next.publishedAt || new Date().toISOString()
        if (new Date(publishedAt).getTime() > Date.now()) {
          throw new APIError('Published articles cannot use a future publication date.', 400)
        }

        assertApprovedMedia(
          {
            _status: next._status,
            media: [...(next.featuredImage ?? []), ...(next.openGraphImage ?? [])],
          },
          'article',
        )

        return { ...data, publishedAt }
      },
    ],
  },
  versions: {
    drafts: true,
    maxPerDoc: 25,
  },
}
