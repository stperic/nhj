import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { BackLink } from '@/components/shared/back-link'
import { SanityImage } from '@/components/shared/sanity-image'
import { createMetadata } from '@/lib/metadata'
import { getCurrentEditionVenues } from '@/sanity/fetchers'
import { localizedField } from '@/lib/localize'
import { venueHref } from '@/lib/routes'
import type { VenueListItem } from '@/types/sanity'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Lieux' : 'Venues',
    description:
      locale === 'fr'
        ? 'Découvrez les lieux du Festival de Jazz de North Hatley.'
        : 'Discover the venues of the North Hatley Jazz Festival.',
    path: '/program/venues',
    locale,
  })
}

export default async function VenuesPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('program')
  const { venues } = await getCurrentEditionVenues()

  return (
    <>
      <div className="bg-primary-800 py-16 text-center text-white">
        <Container>
          <h1 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">{t('allVenues')}</h1>
        </Container>
      </div>

      <Container>
        <BackLink href={`/${locale}/program`}>{t('backToProgram')}</BackLink>

        {venues.length === 0 ? (
          <p className="mt-12 text-center text-primary-500">{t('noVenues')}</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {venues.map((venue) => (
              <VenueCard key={venue._id} venue={venue} locale={locale} eventsLabel={t('eventsCount', { count: venue.eventCount })} />
            ))}
          </div>
        )}

        <div className="h-12" />
      </Container>
    </>
  )
}

function VenueCard({ venue, locale, eventsLabel }: { venue: VenueListItem; locale: 'en' | 'fr'; eventsLabel: string }) {
  const name = localizedField(venue, 'name', locale)

  return (
    <Link
      href={venueHref(venue, locale)}
      className="group overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      {venue.photo ? (
        <div className="relative aspect-[4/3] bg-primary-100">
          <SanityImage
            image={venue.photo}
            alt={name}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center bg-primary-100">
          <svg className="h-12 w-12 text-primary-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
        </div>
      )}
      <div className="p-4">
        <h2 className="font-heading text-lg font-semibold text-primary-800 transition-colors group-hover:text-accent-600">
          {name}
        </h2>
        {venue.address && (
          <p className="mt-1 text-sm text-primary-500">{venue.address}</p>
        )}
        <p className="mt-2 text-xs font-medium text-accent-600">{eventsLabel}</p>
      </div>
    </Link>
  )
}
