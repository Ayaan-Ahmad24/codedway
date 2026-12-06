import Image from 'next/image'

interface BrandLogoProps {
  className?: string
  imageClassName?: string
  textClassName?: string
}

export function BrandLogo({
  className = '',
  imageClassName = '',
  textClassName = '',
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        alt=""
        aria-hidden="true"
        className={`h-auto w-9 shrink-0 ${imageClassName}`}
        height={57}
        priority
        src="/brand/codedway-mark.svg"
        width={110}
      />
      <span className={`font-heading font-bold tracking-[-0.04em] ${textClassName}`}>
        Codedway
      </span>
    </span>
  )
}
