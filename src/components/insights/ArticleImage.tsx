import Image from 'next/image'

import type { Article } from '@/payload-types'

type ArticleMedia = NonNullable<Article['featuredImage']>[number]

export function ArticleImage({ media, priority = false }: { media: ArticleMedia; priority?: boolean }) {
  return (
    <figure>
      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-ui-alternate">
        <Image
          alt={media.alt}
          className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.02] motion-reduce:transition-none"
          fill
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
          src={media.url}
          unoptimized={media.url.startsWith('https://') || media.url.endsWith('.svg')}
        />
      </div>
      {media.caption ? <figcaption className="mt-3 text-sm text-ui-muted">{media.caption}</figcaption> : null}
    </figure>
  )
}
