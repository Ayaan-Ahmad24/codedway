import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/content'
import { admins } from '@/access/roles'

/**
 * The media library: images and short videos used across the site.
 *
 * Storage is local disk under /media for development. A cloud adapter
 * (Vercel Blob or Supabase Storage via S3) plugs in at the config level later
 * without changing these documents. SVG uploads are refused because they can
 * carry scripts.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { plural: 'Media', singular: 'Media item' },
  access: {
    create: authenticated,
    delete: admins,
    read: () => true,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['filename', 'alt', 'mimeType', 'filesize', 'updatedAt'],
    description: 'Images and short videos for pages, case studies and articles. Every file needs alt text and confirmed usage rights.',
    group: 'Library',
    useAsTitle: 'alt',
  },
  upload: {
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    // No server-side fetching of pasted URLs: files are uploaded from the editor's device only.
    pasteURL: false,
    crop: true,
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 300, position: 'centre' },
      { name: 'card', width: 960, height: 720, position: 'centre' },
      { name: 'hero', width: 1920, withoutEnlargement: true },
    ],
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'video/mp4', 'video/webm'],
    staticDir: 'media',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      admin: { description: 'Describe what the image shows for people using screen readers. Leave nothing important out.' },
      maxLength: 240,
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
      maxLength: 240,
    },
    {
      name: 'credit',
      type: 'text',
      admin: { description: 'Photographer, source or licence, if it must be shown.' },
      maxLength: 160,
    },
    {
      name: 'rightsConfirmed',
      type: 'checkbox',
      admin: {
        description: 'Confirm Codedway owns this file or has a licence to publish it.',
        position: 'sidebar',
      },
      defaultValue: false,
      label: 'Usage rights confirmed',
      validate: (value: boolean | null | undefined) => (value ? true : 'Confirm usage rights before saving.'),
    },
  ],
}
