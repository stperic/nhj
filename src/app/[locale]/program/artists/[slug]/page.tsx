import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { RichText } from '@/components/shared/rich-text'
import { BackLink } from '@/components/shared/back-link'
import { ArtistSocialLinks } from '@/components/shared/artist-social-links'
import { Badge } from '@/components/ui/badge'
import { formatDayLabel, formatTime } from '@/lib/format-date'
import { eventHref } from '@/lib/routes'
import { getArtistBySlug, getTimezone } from '@/sanity/fetchers'
import { urlFor } from '@/sanity/image'
import { createMetadata } from '@/lib/metadata'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'
import type { ArtistDetail } from '@/types/sanity'

interface PageProps {
  params: Promise<{ locale: 'en' | 'fr'; slug: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params
  const artist = await getArtistBySlug(slug)

  if (!artist) return createMetadata({ title: 'Artist', description: '', path: `/program/artists/${slug}`, locale })

  const genre = localizedField(artist, 'genre', locale)
  return createMetadata({
    title: artist.name,
    description: genre || artist.name,
    path: `/program/artists/${slug}`,
    locale,
  })
}

export default async function ArtistDetailPage({ params }: PageProps) {
  const { locale, slug } = await params
  const t = await getTranslations('program')
  const [artist, timezone] = await Promise.all([getArtistBySlug(slug), getTimezone()])

  if (!artist) notFound()

  const bio = localizedContent<PortableTextBlock[]>(artist, 'bio', locale)
  const genre = localizedField(artist, 'genre', locale)

  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[280px] w-full overflow-hidden">
        {artist.photo ? (
          <Image
            src={urlFor(artist.photo).width(1400).height(600).url()}
            alt={artist.name}
            fill
            className="object-cover"
            style={artist.photoAlign ? { objectPosition: artist.photoAlign } : undefined}
            priority
            sizes="100vw"
          />
        ) : (
          <div className="h-full w-full bg-primary-800" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-10 text-center text-white">
          {genre && <p className="mb-2 text-sm font-medium text-white/70">{genre}</p>}
          <h1 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">{artist.name}</h1>
        </div>
      </section>

      <Container>
        <BackLink href={`/${locale}/program`}>{t('backToArtists')}</BackLink>

        {/* Bio */}
        {bio && (
          <section className="mt-8">
            <RichText value={bio} className="mx-auto max-w-3xl text-primary-700" />
          </section>
        )}

        {/* Social links */}
        <ArtistSocialLinks artist={artist} iconClassName="h-6 w-6" className="mt-6 justify-center gap-4" />

        {/* Events */}
        {artist.events && artist.events.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-6 font-heading text-2xl font-bold text-primary-800">{t('upcomingEvents')}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {artist.events.map((event) => (
                <ArtistEventCard key={event._id} event={event} locale={locale} defaultTicketLabel={t('buyTickets')} timezone={timezone} />
              ))}
            </div>
          </section>
        )}

        <div className="h-12" />
      </Container>
    </>
  )
}

function ArtistEventCard({ event, locale, defaultTicketLabel, timezone }: { event: ArtistDetail['events'][number]; locale: 'en' | 'fr'; defaultTicketLabel: string; timezone: string }) {
  const title = localizedField(event, 'title', locale)
  const venueName = event.venue ? localizedField(event.venue, 'name', locale) : ''
  const time = formatTime(event.startTime, locale, timezone)
  const dateLabel = formatDayLabel(event.startTime, locale, timezone)
  const ticketUrl = localizedField(event, 'ticketUrl', locale)
  const ticketLabel = localizedField(event, 'ticketLabel', locale) || defaultTicketLabel
  const isSoldOut = event.ticketStatus === 'soldOut'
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
        {venueName && <p className="mt-auto text-sm text-primary-500">{venueName}</p>}
        {ticketUrl && !isSoldOut && (
          <span className="mt-3 inline-block self-start rounded-full bg-accent-500 px-3 py-1 text-xs font-medium text-white">
            {ticketLabel}
          </span>
        )}
      </div>
    </Link>
  )
}
