/**
 * Guides are Codedway's own articles, kept in code and published on the site
 * until the team writes posts in the CMS. They give practical advice only:
 * no client names, results, statistics or prices presented as fact.
 */
export interface GuideSection {
  readonly heading: string
  readonly paragraphs: readonly string[]
  readonly list?: readonly string[]
}

export interface Guide {
  readonly slug: string
  readonly title: string
  readonly excerpt: string
  readonly category: 'Planning' | 'Technology' | 'AI' | 'Ownership'
  readonly readingMinutes: number
  readonly publishedAt: string
  readonly author: string
  /** Three short answers at the top, for readers and answer engines. */
  readonly takeaways: readonly string[]
  readonly sections: readonly GuideSection[]
  readonly hue: number
  /** An approved, licensed photo; without one the card draws its cover in code. */
  readonly image?: GuideImage
}

export interface GuideImage {
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
  /** Photographer and source, e.g. "Photo by Jane Doe on Pexels". */
  readonly credit: string
  readonly creditUrl: string
  /** CSS object-position for crops, e.g. "50% 70%". Defaults to the centre. */
  readonly position?: string
}
