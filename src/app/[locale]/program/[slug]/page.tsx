import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { RichText } from '@/components/shared/rich-text'
import { BackLink } from '@/components/shared/back-link'
import { ArtistSocialLinks } from '@/components/shared/artist-social-links'
import { ExternalLinkIcon, CalendarIcon, ClockIcon, MapPinIcon } from '@/components/icons'
import { formatDayLabel, formatTime } from '@/lib/format-date'
import { getEventDetail, getProgramPageData } from '@/sanity/fetchers'
import { urlFor } from '@/sanity/image'
import { createMetadata } from '@/lib/metadata'
import { getMusicEventJsonLd } from '@/lib/structured-data'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'
import type { Artist, Venue } from '@/types/sanity'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const { events } = await getProgramPageData()
  return events.filter((e) => e.slug?.current).map((e) => ({ slug: e.slug.current }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const locale = (await getLocale()) as 'en' | 'fr'
  const event = await getEventDetail(slug)

  if (!event) return createMetadata({ title: 'Event', description: '', path: `/program/${slug}`, locale })

  const title = localizedField(event, 'title', locale)
  const artistNames = event.artists?.map((a) => a.name).join(', ') || ''
  return createMetadata({ title, description: artistNames, path: `/program/${slug}`, locale })
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('program')
  const event = await getEventDetail(slug)

  if (!event) notFound()

  const title = localizedField(event, 'title', locale)
  const description = localizedContent<PortableTextBlock[]>(event, 'description', locale)
  const heroPhoto = event.useArtistPhoto !== false
    ? event.artists?.[0]?.photo
    : event.coverImage
  const heroAlign = event.useArtistPhoto !== false
    ? event.artists?.[0]?.photoAlign
    : event.coverImageAlign
  const ticketUrl = localizedField(event, 'ticketUrl', locale)
  const ticketLabel = localizedField(event, 'ticketLabel', locale) || t('buyTickets')
  const isSoldOut = event.ticketStatus === 'soldOut'

  const dateLabel = formatDayLabel(event.startTime, locale)
  const startTimeLabel = formatTime(event.startTime, locale)
  const endTimeLabel = event.endTime ? formatTime(event.endTime, locale) : null

  return (
    <>
        {/* Hero */}
        <section className="relative h-[40vh] min-h-[280px] w-full overflow-hidden">
          {heroPhoto ? (
            <Image
              src={urlFor(heroPhoto).width(1400).height(600).url()}
              alt={title}
              fill
              className="object-cover"
              style={heroAlign ? { objectPosition: heroAlign } : undefined}
              priority
              sizes="100vw"
            />
          ) : (
            <div className="h-full w-full bg-primary-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-10 text-center text-white">
            <h1 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">{title}</h1>
          </div>
        </section>

        <Container>
          <BackLink href={`/${locale}/program`}>{t('backToProgram')}</BackLink>

          {/* Cancelled banner */}
          {event.cancelled && (
            <div className="mt-6 rounded-xl bg-red-800 px-6 py-4 text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-white">
                {t('eventCancelled')}
              </span>
            </div>
          )}

          {/* Event info bar */}
          <section className={`mt-6 rounded-xl bg-white p-6 shadow-sm ${event.cancelled ? 'opacity-60 grayscale-[50%]' : ''}`}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-2 text-primary-700">
                <CalendarIcon className="h-5 w-5 text-accent-500" />
                <span className="text-sm font-medium capitalize">{dateLabel}</span>
              </div>
              <div className="flex items-center gap-2 text-primary-700">
                <ClockIcon className="h-5 w-5 text-accent-500" />
                <span className="text-sm font-medium">
                  {startTimeLabel}
                  {endTimeLabel && ` – ${endTimeLabel}`}
                </span>
              </div>
              {event.venue && (
                <div className="flex items-center gap-2 text-primary-700">
                  <MapPinIcon className="h-5 w-5 text-accent-500" />
                  <span className="text-sm font-medium">
                    {localizedField(event.venue, 'name', locale)}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2">
                {event.isFree ? (
                  <span className="rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-800">
                    {t('free')}
                  </span>
                ) : event.price ? (
                  <span className="text-sm font-semibold text-primary-700">${event.price}</span>
                ) : null}
                {event.ticketStatus === 'soldOutSoon' && (
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
                    {t('soldOutSoon')}
                  </span>
                )}
                {isSoldOut && (
                  <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800">
                    {t('soldOut')}
                  </span>
                )}
              </div>
              {ticketUrl && !isSoldOut && (
                <a
                  href={ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
                >
                  {ticketLabel}
                  <ExternalLinkIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </section>

          {/* Event description */}
          {description && (
            <section className="mt-10">
              <h2 className="mb-4 font-heading text-2xl font-bold text-primary-800">{t('aboutEvent')}</h2>
              <RichText value={description} className="text-primary-700" />
            </section>
          )}

          {/* Artists */}
          {event.artists && event.artists.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-6 font-heading text-2xl font-bold text-primary-800">{t('artists')}</h2>
              <div className="space-y-8">
                {event.artists.map((artist) => (
                  <ArtistCard key={artist._id} artist={artist} locale={locale} />
                ))}
              </div>
            </section>
          )}

          {/* Venue */}
          {event.venue && <VenueCard venue={event.venue} locale={locale} label={t('venue')} />}

          <div className="h-12" />
        </Container>

        {/* MusicEvent JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              getMusicEventJsonLd({
                title,
                description: event.artists?.map((a) => a.name).join(', ') || undefined,
                startTime: event.startTime,
                endTime: event.endTime,
                venue: event.venue
                  ? {
                      name: localizedField(event.venue, 'name', locale),
                      address: event.venue.address,
                    }
                  : undefined,
                artists: event.artists?.map((a) => ({ name: a.name })),
                isFree: event.isFree,
                price: event.price,
                ticketUrl,
                slug: event.slug?.current || event._id,
                locale,
                imageUrl: event.artists?.[0]?.photo
                  ? urlFor(event.artists[0].photo).width(1200).height(630).url()
                  : undefined,
              })
            ),
          }}
        />
    </>
  )
}

function ArtistCard({ artist, locale }: { artist: Artist; locale: 'en' | 'fr' }) {
  const bio = localizedContent<PortableTextBlock[]>(artist, 'bio', locale)
  const genre = localizedField(artist, 'genre', locale)

  return (
    <div className="flex flex-col gap-5 rounded-xl bg-white p-5 shadow-sm sm:flex-row">
      {artist.photo && (
        <div className="relative h-48 w-48 shrink-0 self-center overflow-hidden rounded-lg bg-primary-100 sm:self-start">
          <Image
            src={urlFor(artist.photo).width(384).height(384).url()}
            alt={artist.name}
            fill
            className="object-cover"
            style={artist.photoAlign ? { objectPosition: artist.photoAlign } : undefined}
            sizes="192px"
          />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-xl font-bold text-primary-800">{artist.name}</h3>
        {genre && <p className="mt-1 text-sm font-medium text-accent-600">{genre}</p>}
        {bio && <RichText value={bio} className="mt-3 text-sm text-primary-600" />}
        <ArtistSocialLinks artist={artist} className="mt-3" />
      </div>
    </div>
  )
}

function VenueCard({ venue, locale, label }: { venue: Venue; locale: 'en' | 'fr'; label: string }) {
  const name = localizedField(venue, 'name', locale)
  const description = localizedField(venue, 'description', locale)

  return (
    <section className="mt-12">
      <h2 className="mb-4 font-heading text-2xl font-bold text-primary-800">{label}</h2>
      <div className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm sm:flex-row">
        {venue.photo && (
          <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-lg bg-primary-100 sm:w-56">
            <Image
              src={urlFor(venue.photo).width(448).height(320).url()}
              alt={name}
              fill
              className="object-cover"
              style={venue.photoAlign ? { objectPosition: venue.photoAlign } : undefined}
              sizes="(max-width: 640px) 100vw, 224px"
            />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-lg font-bold text-primary-800">{name}</h3>
          {venue.address && (
            <p className="mt-1 text-sm text-primary-500">{venue.address}</p>
          )}
          {description && (
            <p className="mt-2 text-sm text-primary-600">{description}</p>
          )}
        </div>
      </div>
    </section>
  )
}
