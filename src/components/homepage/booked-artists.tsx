'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { SanityImage } from '@/components/shared/sanity-image'
import { localizedField } from '@/lib/localize'
import { artistHref } from '@/lib/routes'
import type { BookedArtist } from '@/types/sanity'

interface BookedArtistsProps {
  artists: BookedArtist[]
  year: number
  titleOverride?: string
  subtitleOverride?: string
}

export function BookedArtists({ artists, year, titleOverride, subtitleOverride }: BookedArtistsProps) {
  const t = useTranslations('sections')
  const locale = useLocale() as 'en' | 'fr'

  if (artists.length === 0) return null

  return (
    <section className="py-10 md:py-14">
      <h2 className="mb-4 text-center font-heading text-3xl text-primary-800 md:text-4xl">
        {titleOverride || t('bookedArtistsTitle', { year })}
      </h2>
      <p className="mx-auto mb-10 max-w-xl text-center text-sm text-primary-500">
        {subtitleOverride || t('bookedArtistsSubtitle')}
      </p>

      <div className="flex flex-wrap justify-center gap-6 px-4">
        {artists.map((artist) => (
          <Link
            key={artist._id}
            href={artistHref(artist) || '#'}
            className="group flex w-40 flex-col items-center gap-3 sm:w-48"
          >
            <div className={cn(
              'relative h-40 w-40 overflow-hidden rounded-full bg-primary-100 shadow-md transition-transform group-hover:scale-105 sm:h-48 sm:w-48',
            )}>
              {artist.photo ? (
                <SanityImage
                  image={artist.photo}
                  alt={artist.name}
                  fill
                  sizes="(max-width: 640px) 160px, 192px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-primary-300">
                  <svg className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="text-center">
              <p className="font-heading text-sm font-semibold text-primary-800 group-hover:text-accent-600 transition-colors">
                {artist.name}
              </p>
              {(artist.genre_en || artist.genre_fr) && (
                <p className="text-xs text-primary-400">
                  {localizedField(artist, 'genre', locale)}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
