import Image from 'next/image'
import { urlFor } from '@/sanity/image'
import type { SanityImage } from '@/types/sanity'

interface PageHeroProps {
  heroImage?: SanityImage
  heroImageAlign?: string
  fallbackImage?: string
  title: string
  subtitle?: string
}

export function PageHero({ heroImage, heroImageAlign, fallbackImage, title, subtitle }: PageHeroProps) {
  const imageSrc = heroImage
    ? urlFor(heroImage).width(1920).quality(80).url()
    : fallbackImage || null

  return (
    <section className="relative h-[50vh] min-h-[320px] w-full overflow-hidden">
      {imageSrc ? (
        <Image src={imageSrc} alt="" fill className="object-cover" style={heroImageAlign ? { objectPosition: heroImageAlign } : undefined} priority sizes="100vw" />
      ) : (
        <div className="absolute inset-0 bg-primary-800" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/40 to-transparent" />
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-20 text-center text-white">
        <h1 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg text-white/80 md:text-xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
