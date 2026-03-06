import Image from 'next/image'
import { urlFor } from '@/sanity/image'
import type { SanityImage as SanityImageType } from '@/types/sanity'

interface SanityImageProps {
  image: SanityImageType
  alt: string
  width?: number
  height?: number
  fill?: boolean
  sizes?: string
  className?: string
  style?: React.CSSProperties
  priority?: boolean
}

export function SanityImage({
  image,
  alt,
  width,
  height,
  fill,
  sizes,
  className,
  style,
  priority,
}: SanityImageProps) {
  if (!image?.asset) return null

  const src = urlFor(image)
    .auto('format')
    .quality(80)
    .url()

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes || '100vw'}
        className={className}
        style={style}
        priority={priority}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 800}
      height={height || 600}
      sizes={sizes}
      className={className}
      style={style}
      priority={priority}
    />
  )
}
