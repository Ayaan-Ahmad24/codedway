import { revalidatePath, revalidateTag } from 'next/cache'
import type { Field, GlobalAfterChangeHook } from 'payload'

import { authenticated } from '@/access/content'

/** Icons editors can pick for cards; matches the names the site's Glyph component draws. */
export const iconOptions = [
  'ai',
  'care',
  'chat',
  'clock',
  'code',
  'commerce',
  'compass',
  'design',
  'file',
  'git',
  'globe',
  'handshake',
  'layers',
  'mail',
  'mobile',
  'pen-tool',
  'rocket',
  'spark',
  'users',
  'web',
].map((value) => ({ label: value.charAt(0).toUpperCase() + value.slice(1), value }))

export const globalAccess = {
  read: () => true,
  update: authenticated,
}

/** Every global change can touch any page (header, footer, homepage), so refresh the whole site. */
export function revalidateGlobal(tag: string): GlobalAfterChangeHook {
  return ({ context, doc }) => {
    if (context.skipRevalidation) return doc
    revalidateTag(tag, { expire: 0 })
    revalidatePath('/', 'layout')
    return doc
  }
}

export function textField(name: string, label: string, defaultValue?: string, options: Partial<{ maxLength: number; textarea: boolean; description: string }> = {}): Field {
  return {
    name,
    type: options.textarea ? 'textarea' : 'text',
    admin: options.description ? { description: options.description } : undefined,
    defaultValue,
    label,
    maxLength: options.maxLength ?? (options.textarea ? 1200 : 200),
  } as Field
}

/** A heading plus an optional lede, the pattern every section uses. */
export function headingGroup(name: string, label: string, title: string, lede?: string): Field {
  return {
    name,
    type: 'group',
    fields: [textField('title', 'Heading', title, { maxLength: 140 }), textField('lede', 'Intro line', lede, { maxLength: 400, textarea: true })],
    label,
  }
}

/** Icon cards: icon, title and text. */
export function cardsField(name: string, label: string, defaults: readonly { icon: string; title: string; text: string }[]): Field {
  return {
    name,
    type: 'array',
    admin: { initCollapsed: true },
    defaultValue: defaults.map((item) => ({ ...item })),
    fields: [
      { name: 'icon', type: 'select', defaultValue: 'spark', options: iconOptions, required: true },
      { name: 'title', type: 'text', maxLength: 120, required: true },
      { name: 'text', type: 'textarea', maxLength: 500, required: true },
    ],
    label,
    maxRows: 12,
  }
}

/** Question and answer pairs. */
export function questionsField(name: string, label: string, defaults: readonly { question: string; answer: string }[]): Field {
  return {
    name,
    type: 'array',
    admin: { initCollapsed: true },
    defaultValue: defaults.map((item) => ({ ...item })),
    fields: [
      { name: 'question', type: 'text', maxLength: 200, required: true },
      { name: 'answer', type: 'textarea', maxLength: 1500, required: true },
    ],
    label,
    maxRows: 20,
  }
}

/** A plain list of short lines. */
export function linesField(name: string, label: string, defaults: readonly string[], maxLength = 200): Field {
  return {
    name,
    type: 'array',
    admin: { initCollapsed: true },
    defaultValue: defaults.map((text) => ({ text })),
    fields: [{ name: 'text', type: 'text', maxLength, required: true }],
    label,
    maxRows: 30,
  }
}

/** A hero background video from the media library, with its poster frame. */
export function heroMediaFields(): Field[] {
  return [
    {
      name: 'heroVideo',
      type: 'upload',
      admin: { description: 'Optional muted background clip (MP4 or WebM). Leave empty to keep the current clip.' },
      filterOptions: { mimeType: { contains: 'video' } },
      relationTo: 'media',
    },
    {
      name: 'heroPoster',
      type: 'upload',
      admin: { description: 'Still image shown before the video plays and for reduced motion.' },
      filterOptions: { mimeType: { contains: 'image' } },
      relationTo: 'media',
    },
  ]
}
