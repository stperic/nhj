import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { BackLink } from '@/components/shared/back-link'
import { Badge } from '@/components/ui/badge'
import { formatDayLabel, formatTime } from '@/lib/format-date'
import { eventHref } from '@/lib/routes'
import { getVenueBySlug, getTimezone } from '@/sanity/fetchers'
import { urlFor } from '@/sanity/image'
import { createMetadata } from '@/lib/metadata'
import { localizedField } from '@/lib/localize'
import type { ProgramEvent } from '@/types/sanity'

interface PageProps {
  params: Promise<{ locale: 'en' | 'fr'; slug: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params
  const venue = await getVenueBySlug(slug)

  if (!venue) return createMetadata({ title: 'Venue', description: '', path: `/program/venues/${slug}`, locale })

  const name = localizedField(venue, 'name', locale)
  return createMetadata({
    title: name,
    description: localizedField(venue, 'description', locale) || name,
    path: `/program/venues/${slug}`,
    locale,
  })
}

export default async function VenueDetailPage({ params }: PageProps) {
  const { locale, slug } = await params
  const t = await getTranslations('program')
  const [venue, timezone] = await Promise.all([getVenueBySlug(slug), getTimezone()])

  if (!venue) notFound()

  const name = localizedField(venue, 'name', locale)
  const description = localizedField(venue, 'description', locale)

  return (
    <>
      {/* Hero */}
      <section className="relative h-[35vh] min-h-[250px] w-full overflow-hidden">
        {venue.photo ? (
          <Image
            src={urlFor(venue.photo).width(1400).height(500).url()}
            alt={name}
            fill
            className="object-cover"
            style={venue.photoAlign ? { objectPosition: venue.photoAlign } : undefined}
            priority
            sizes="100vw"
          />
        ) : (
          <div className="h-full w-full bg-primary-800" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-10 text-center text-white">
          <h1 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">{name}</h1>
          {venue.address && (
            <p className="mt-2 text-sm text-white/70">{venue.address}</p>
          )}
        </div>
      </section>

      <Container>
        <BackLink href={`/${locale}/program/venues`}>{t('backToVenues')}</BackLink>

        {/* Description */}
        {description && (
          <section className="mt-8">
            <p className="mx-auto max-w-3xl text-lg text-primary-700">{description}</p>
          </section>
        )}

        {/* Events at this venue */}
        {venue.events && venue.events.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-6 font-heading text-2xl font-bold text-primary-800">{t('eventsAtVenue')}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {venue.events.map((event) => (
                <VenueEventCard key={event._id} event={event} locale={locale} defaultTicketLabel={t('buyTickets')} timezone={timezone} />
              ))}
            </div>
          </section>
        )}

        <div className="h-12" />
      </Container>
    </>
  )
}

function VenueEventCard({ event, locale, defaultTicketLabel, timezone }: { event: ProgramEvent; locale: 'en' | 'fr'; defaultTicketLabel: string; timezone: string }) {
  const title = localizedField(event, 'title', locale)
  const time = formatTime(event.startTime, locale, timezone)
  const dateLabel = formatDayLabel(event.startTime, locale, timezone)
  const ticketUrl = localizedField(event, 'ticketUrl', locale)
  const ticketLabel = localizedField(event, 'ticketLabel', locale) || defaultTicketLabel
  const isSoldOut = event.ticketStatus === 'soldOut'
  const artistNames = event.artists?.map((a) => a.name).join(', ')

  return (
    <Link
      href={eventHref(event, locale)}
      className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-lg"
    >
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 text-sm font-medium capitalize text-accent-600">{dateLabel}</p>
        <h3 className="font-heading mb-2 text-lg font-bold text-primary-800 transition-colors group-hover:text-accent-600">
          {title}
        </h3>
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <Badge isFree={event.isFree} />
          <span className="text-sm text-primary-500">{time}</span>
        </div>
        {artistNames && <p className="mt-1 text-sm text-primary-500">{artistNames}</p>}
        {ticketUrl && !isSoldOut && (
          <span className="mt-3 inline-block self-start rounded-full bg-accent-500 px-3 py-1 text-xs font-medium text-white">
            {ticketLabel}
          </span>
        )}
      </div>
    </Link>
  )
}
