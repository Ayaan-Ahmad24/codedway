import type { Article, Media } from '@/payload-types'

export interface CoverMedia {
  readonly alt: string
  readonly caption?: string | null
  readonly height?: number | null
  readonly url: string
  readonly width?: number | null
}

/** The article's cover: an upload from the media library first, then the older image reference. */
export function articleCover(article: Pick<Article, 'cover' | 'featuredImage'>): CoverMedia | undefined {
  const upload = article.cover
  if (upload && typeof upload === 'object' && (upload as Media).url) {
    const media = upload as Media
    const hero = media.sizes?.hero
    return {
      alt: media.alt,
      caption: media.caption,
      height: hero?.url ? hero.height : media.height,
      url: (hero?.url ?? media.url) as string,
      width: hero?.url ? hero.width : media.width,
    }
  }
  return article.featuredImage?.[0] ?? undefined
}

/** The share image: the dedicated reference first, then the cover. */
export function articleShareImage(article: Pick<Article, 'cover' | 'featuredImage' | 'openGraphImage'>): CoverMedia | undefined {
  return article.openGraphImage?.[0] ?? articleCover(article)
}
