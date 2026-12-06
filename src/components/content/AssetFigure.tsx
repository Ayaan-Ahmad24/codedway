/* eslint-disable @next/next/no-img-element */

interface AssetFigureProps {
  alt: string
  caption?: string | null
  height: number
  priority?: boolean
  url: string
  width: number
}

export function AssetFigure({ alt, caption, height, priority = false, url, width }: AssetFigureProps) {
  return (
    <figure className="overflow-hidden border border-ui-border bg-ui-alternate">
      <img
        alt={alt}
        className="aspect-[4/3] h-auto w-full object-cover"
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        src={url}
        width={width}
      />
      {caption ? (
        <figcaption className="border-t border-ui-border px-4 py-3 text-sm leading-6 text-ui-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

