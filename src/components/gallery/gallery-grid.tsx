'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { urlFor } from '@/sanity/image'
import { GalleryLightbox } from './gallery-lightbox'
import type { GalleryEdition, SanityImage } from '@/types/sanity'

interface FlatPhoto {
  image: SanityImage
  year: number
  index: number
}

interface GalleryGridProps {
  editions: GalleryEdition[]
  locale: 'en' | 'fr'
}

export function GalleryGrid({ editions, locale }: GalleryGridProps) {
  const t = useTranslations('gallery')
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  // Flatten all photos with year metadata
  const allPhotos = useMemo<FlatPhoto[]>(() => {
    return editions.flatMap((edition) =>
      (edition.galleryImages ?? []).map((img, i) => ({
        image: img,
        year: edition.year,
        index: i,
      }))
    )
  }, [editions])

  // Filtered photos based on selected year
  const filteredPhotos = useMemo(() => {
    if (selectedYear === null) return allPhotos
    return allPhotos.filter((p) => p.year === selectedYear)
  }, [allPhotos, selectedYear])

  const years = editions.map((e) => e.year)

  return (
    <>
      {/* Edition filter tabs */}
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setSelectedYear(null)}
          className={cn(
            'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
            selectedYear === null
              ? 'bg-accent-500 text-white'
              : 'border border-primary-200 text-primary-600 hover:bg-primary-50'
          )}
        >
          {t('allEditions')}
        </button>
        {years.map((year) => (
          <button
            key={year}
            onClick={() => setSelectedYear(year)}
            className={cn(
              'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
              selectedYear === year
                ? 'bg-accent-500 text-white'
                : 'border border-primary-200 text-primary-600 hover:bg-primary-50'
            )}
          >
            {t('edition', { year })}
          </button>
        ))}
      </div>

      {/* Photo grid */}
      {filteredPhotos.length === 0 ? (
        <p className="text-center text-primary-500">{t('noPhotos')}</p>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, idx) => {
            const src = urlFor(photo.image)
              .width(800)
              .quality(75)
              .auto('format')
              .url()

            return (
              <button
                key={`${photo.year}-${photo.index}`}
                onClick={() => setLightboxIndex(idx)}
                className="group relative mb-4 block w-full overflow-hidden rounded-lg break-inside-avoid focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
              >
                <Image
                  src={src}
                  alt={`${locale === 'fr' ? 'Festival de Jazz de North Hatley' : 'North Hatley Jazz Festival'} ${photo.year}`}
                  width={800}
                  height={600}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                {/* Year badge */}
                <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {photo.year}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <GalleryLightbox
          photos={filteredPhotos.map((p) => p.image)}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  )
}
