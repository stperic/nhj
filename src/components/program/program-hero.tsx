import Image from 'next/image'
import { SanityImage } from '@/components/shared/sanity-image'
import type { SanityImage as SanityImageType } from '@/types/sanity'

interface ProgramHeroProps {
  heroImage?: SanityImageType
  title: string
  subtitle: string
}

export function ProgramHero({ heroImage, title, subtitle }: ProgramHeroProps) {
  return (
    <section className="relative h-[50vh] min-h-[320px] w-full overflow-hidden">
      {heroImage ? (
        <SanityImage
          image={heroImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      ) : (
        <Image
          src="/images/Programme.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/40 to-transparent" />
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-20 text-center text-white">
        <h1 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 text-lg text-white/80 md:text-xl">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
