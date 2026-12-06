import { revalidatePath, revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

type RevalidationDocument = {
  _status?: 'draft' | 'published' | null
  id: number | string
  slug?: string | null
}

interface RevalidationOptions {
  listingPath: string
  tag: string
}

function expirePaths(paths: string[], tag: string) {
  revalidateTag(tag, { expire: 0 })
  for (const path of new Set(paths)) revalidatePath(path)
}

export function contentRevalidationHooks<T extends RevalidationDocument>({
  listingPath,
  tag,
}: RevalidationOptions): {
  afterChange: CollectionAfterChangeHook<T>
  afterDelete: CollectionAfterDeleteHook<T>
} {
  return {
    afterChange: ({ context, doc, previousDoc }) => {
      if (context.skipRevalidation) return doc

      const paths = ['/', listingPath, '/sitemap.xml']
      if (doc.slug) paths.push(`${listingPath}/${doc.slug}`)
      if (previousDoc?.slug) paths.push(`${listingPath}/${previousDoc.slug}`)
      expirePaths(paths, tag)
      return doc
    },
    afterDelete: ({ context, doc }) => {
      if (context.skipRevalidation) return doc

      const paths = ['/', listingPath, '/sitemap.xml']
      if (doc.slug) paths.push(`${listingPath}/${doc.slug}`)
      expirePaths(paths, tag)
      return doc
    },
  }
}

