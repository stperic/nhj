'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { urlFor } from '@/sanity/image'
import { GalleryLightbox } from './gallery-lightbox'
import { resolvePhotoMeta } from './photo-meta'
import type { GalleryPhoto } from '@/types/sanity'

interface GalleryGridProps {
  photos: GalleryPhoto[]
  locale: 'en' | 'fr'
}

const TAB_BASE = 'rounded-full px-5 py-2 text-sm font-semibold transition-colors'
const TAB_ACTIVE = 'bg-accent-500 text-white'
const TAB_INACTIVE = 'border border-primary-200 text-primary-600 hover:bg-primary-50'

export function GalleryGrid({ photos, locale }: GalleryGridProps) {
  const t = useTranslations('gallery')
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const years = useMemo(() => {
    const set = new Set(photos.map((p) => p.year))
    return Array.from(set).sort((a, b) => b - a)
  }, [photos])

  const filteredPhotos = useMemo(() => {
    if (selectedYear === null) return photos
    return photos.filter((p) => p.year === selectedYear)
  }, [photos, selectedYear])

  // Group by year (descending) for sectioned display
  const grouped = useMemo(() => {
    const map = new Map<number, GalleryPhoto[]>()
    for (const photo of filteredPhotos) {
      const list = map.get(photo.year) ?? []
      list.push(photo)
      map.set(photo.year, list)
    }
    return Array.from(map.entries()).sort(([a], [b]) => b - a)
  }, [filteredPhotos])

  // Flat ordered list matching the rendered order (for lightbox navigation)
  const flatPhotos = useMemo(() => grouped.flatMap(([, list]) => list), [grouped])

  return (
    <>
      {years.length > 1 && (
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setSelectedYear(null)}
            className={cn(TAB_BASE, selectedYear === null ? TAB_ACTIVE : TAB_INACTIVE)}
          >
            {t('allEditions')}
          </button>
          {years.map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={cn(TAB_BASE, selectedYear === year ? TAB_ACTIVE : TAB_INACTIVE)}
            >
              {year}
            </button>
          ))}
        </div>
      )}

      {flatPhotos.length === 0 ? (
        <p className="text-center text-primary-500">{t('noPhotos')}</p>
      ) : (
        <div className="space-y-16">
          {grouped.map(([year, yearPhotos]) => {
            // Calculate the starting flat index for this year group
            let flatOffset = 0
            for (const [y, list] of grouped) {
              if (y === year) break
              flatOffset += list.length
            }

            return (
              <section key={year}>
                <h2 className="font-heading mb-6 text-2xl font-bold text-primary-800 md:text-3xl">
                  {year}
                </h2>
                <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                  {yearPhotos.map((photo, i) => (
                    <PhotoCard
                      key={photo._key}
                      photo={photo}
                      locale={locale}
                      onClick={() => setLightboxIndex(flatOffset + i)}
                    />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}

      {lightboxIndex !== null && (
        <GalleryLightbox
          photos={flatPhotos}
          initialIndex={lightboxIndex}
          locale={locale}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  )
}

function PhotoCard({
  photo,
  locale,
  onClick,
}: {
  photo: GalleryPhoto
  locale: 'en' | 'fr'
  onClick: () => void
}) {
  const { credit, context } = resolvePhotoMeta(photo, locale)

  const src = urlFor(photo.image)
    .width(800)
    .quality(75)
    .auto('format')
    .url()

  return (
    <div className="mb-4 break-inside-avoid">
      <button
        onClick={onClick}
        className="group relative block w-full overflow-hidden rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
      >
        <Image
          src={src}
          alt={credit || ''}
          width={800}
          height={600}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="w-full transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
      </button>
      {(credit || context) && (
        <div className="mt-1.5 flex items-baseline justify-between gap-2 px-1 text-xs text-primary-500">
          {credit && <span>{credit}</span>}
          {context && (
            <span className="ml-auto text-right text-primary-400">{context}</span>
          )}
        </div>
      )}
    </div>
  )
}
