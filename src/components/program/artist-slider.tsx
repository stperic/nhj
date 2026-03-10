'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { SanityImage } from '@/components/shared/sanity-image'
import { localizedField } from '@/lib/localize'
import { artistHref } from '@/lib/routes'
import type { SliderArtist } from '@/lib/group-events'

interface ArtistSliderProps {
  artists: SliderArtist[]
  titleOverride?: string
}

export function ArtistSlider({ artists, titleOverride }: ArtistSliderProps) {
  const t = useTranslations('program')
  const locale = useLocale() as 'en' | 'fr'

  if (artists.length === 0) return null

  const title = titleOverride || t('featuredArtists')

  return (
    <section className="py-10 md:py-14">
      <h2 className="mb-10 text-center font-heading text-3xl text-primary-800 md:text-4xl">
        {title}
      </h2>

      <div
        className={cn(
          'flex gap-5 overflow-x-auto px-4 pb-4 pt-2',
          'snap-x snap-mandatory',
          'sm:px-6 lg:px-8',
          '[&::-webkit-scrollbar]:h-1.5',
          '[&::-webkit-scrollbar-track]:bg-transparent',
          '[&::-webkit-scrollbar-thumb]:rounded-full',
          '[&::-webkit-scrollbar-thumb]:bg-primary-300/60'
        )}
        role="list"
        aria-label={title}
      >
        {artists.map((artist) => (
          <Link
            key={artist._id}
            href={artistHref(artist, locale)}
            className="w-64 shrink-0 snap-start"
            role="listitem"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-primary-100">
              {artist.photo ? (
                <SanityImage
                  image={artist.photo}
                  alt={artist.name}
                  fill
                  sizes="256px"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-primary-400">
                  <span className="text-4xl">🎵</span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-900/80 to-transparent p-4 pt-12">
                <h3 className="font-heading text-lg font-semibold text-white">
                  {artist.name}
                </h3>
                {(artist.genre_en || artist.genre_fr) && (
                  <p className="text-sm text-white/70">
                    {localizedField(artist, 'genre', locale)}
                  </p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
