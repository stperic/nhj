'use client'

import { useLocale, useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { SanityImage } from '@/components/shared/sanity-image'
import type { Artist } from '@/types/sanity'

interface ArtistSliderProps {
  artists: Pick<Artist, '_id' | 'name' | 'slug' | 'photo' | 'genre_en' | 'genre_fr'>[]
}

export function ArtistSlider({ artists }: ArtistSliderProps) {
  const t = useTranslations('program')
  const locale = useLocale() as 'en' | 'fr'

  if (artists.length === 0) return null

  return (
    <section className="py-10 md:py-14">
      <h2 className="mb-10 text-center font-heading text-3xl text-primary-800 md:text-4xl">
        {t('featuredArtists')}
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
        aria-label={t('featuredArtists')}
      >
        {artists.map((artist) => (
          <div
            key={artist._id}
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
                    {locale === 'fr' ? (artist.genre_fr || artist.genre_en) : (artist.genre_en || artist.genre_fr)}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
