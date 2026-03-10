'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { SanityImage } from '@/components/shared/sanity-image'
import { localizedField } from '@/lib/localize'
import { venueHref } from '@/lib/routes'
import type { Venue } from '@/types/sanity'

interface VenuesSectionProps {
  venues: Venue[]
}

export function VenuesSection({ venues }: VenuesSectionProps) {
  const t = useTranslations('program')
  const locale = useLocale() as 'en' | 'fr'

  if (venues.length === 0) return null

  return (
    <section className="py-10 md:py-14">
      <h2 className="mb-10 text-center font-heading text-3xl text-primary-800 md:text-4xl">
        {t('venuesTitle')}
      </h2>
      <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
        {venues.map((venue) => (
          <Link
            key={venue._id}
            href={venueHref(venue, locale)}
            className="group overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-lg"
          >
            {venue.photo && (
              <div className="relative aspect-[4/3] bg-primary-100">
                <SanityImage
                  image={venue.photo}
                  alt={localizedField(venue, 'name', locale)}
                  fill
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            )}
            <div className="p-4">
              <h3 className="font-heading text-lg font-semibold text-primary-800 transition-colors group-hover:text-accent-600">
                {localizedField(venue, 'name', locale)}
              </h3>
              {venue.address && (
                <p className="mt-1 text-sm text-primary-500">{venue.address}</p>
              )}
              {(venue.description_en || venue.description_fr) && (
                <p className="mt-2 text-sm text-primary-600">
                  {localizedField(venue, 'description', locale)}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
