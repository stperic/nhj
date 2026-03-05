import Image from 'next/image'
import { urlFor } from '@/sanity/image'
import { cn } from '@/lib/utils'
import type { GalleryImage } from '@/types/sanity'

const sizeClasses: Record<string, string> = {
  small: 'max-w-xs',
  medium: 'max-w-md',
  large: 'max-w-lg',
}

interface ImageGalleryProps {
  images?: GalleryImage[]
}

export function ImageGallery({ images }: ImageGalleryProps) {
  if (!images || images.length === 0) return null

  return (
    <section className="py-16">
      <div
        className={cn(
          'mx-auto flex w-full max-w-7xl flex-wrap gap-6 px-4 sm:px-6 lg:px-8',
          images.length === 1 ? 'justify-center' : 'justify-center'
        )}
      >
        {images.map((item) => {
          const sizeClass = sizeClasses[item.size || 'medium']
          return (
            <div
              key={item._key}
              className={cn('w-full overflow-hidden rounded-2xl', sizeClass)}
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={urlFor(item.image).width(800).quality(80).url()}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
