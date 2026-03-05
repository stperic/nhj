import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/ui/container'
import { RichText } from '@/components/shared/rich-text'
import { getEventDetail } from '@/sanity/fetchers'
import { urlFor } from '@/sanity/image'
import { createMetadata } from '@/lib/metadata'
import type { Artist, Venue } from '@/types/sanity'

interface PageProps {
  params: Promise<{ eventId: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { eventId } = await params
  const locale = (await getLocale()) as 'en' | 'fr'
  const event = await getEventDetail(eventId)

  if (!event) return createMetadata({ title: 'Event', description: '', path: `/program/${eventId}`, locale })

  const title = locale === 'fr' ? event.title_fr : event.title_en
  const artistNames = event.artists?.map((a) => a.name).join(', ') || ''
  return createMetadata({ title, description: artistNames, path: `/program/${eventId}`, locale })
}

export default async function EventDetailPage({ params }: PageProps) {
  const { eventId } = await params
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('program')
  const event = await getEventDetail(eventId)

  if (!event) notFound()

  const title = locale === 'fr' ? event.title_fr : event.title_en
  const description = locale === 'fr' ? event.description_fr : event.description_en
  const heroPhoto = event.artists?.[0]?.photo
  const ticketUrl = locale === 'fr' ? event.ticketUrl_fr : event.ticketUrl_en
  const ticketLabel =
    (locale === 'fr' ? event.ticketLabel_fr : event.ticketLabel_en) || t('buyTickets')
  const isSoldOut = event.ticketStatus === 'soldOut'

  const startDate = new Date(event.startTime)
  const dateLabel = startDate.toLocaleDateString(locale === 'fr' ? 'fr-CA' : 'en-CA', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
  const startTimeLabel = startDate.toLocaleTimeString(locale === 'fr' ? 'fr-CA' : 'en-CA', {
    hour: '2-digit',
    minute: '2-digit',
  })
  const endTimeLabel = event.endTime
    ? new Date(event.endTime).toLocaleTimeString(locale === 'fr' ? 'fr-CA' : 'en-CA', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null

  return (
    <div className="bg-surface">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative h-[40vh] min-h-[280px] w-full overflow-hidden">
          {heroPhoto ? (
            <Image
              src={urlFor(heroPhoto).width(1400).height(600).url()}
              alt={title}
              fill
              className="object-cover"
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
          {/* Back link */}
          <div className="pt-6">
            <Link
              href={`/${locale}/program`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-600 transition-colors hover:text-accent-700"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              {t('backToProgram')}
            </Link>
          </div>

          {/* Cancelled banner */}
          {event.cancelled && (
            <div className="mt-6 rounded-xl bg-primary-700 px-6 py-4 text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-white">
                {locale === 'fr' ? 'Cet événement a été annulé' : 'This event has been cancelled'}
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
                    {locale === 'fr' ? event.venue.name_fr : event.venue.name_en}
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
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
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

          {/* Bottom spacer */}
          <div className="h-12" />
        </Container>
      </main>
      <Footer />
    </div>
  )
}

function ArtistCard({ artist, locale }: { artist: Artist; locale: 'en' | 'fr' }) {
  const bio = locale === 'fr' ? artist.bio_fr : artist.bio_en
  const genre = locale === 'fr' ? artist.genre_fr : artist.genre_en

  return (
    <div className="flex flex-col gap-5 rounded-xl bg-white p-5 shadow-sm sm:flex-row">
      {artist.photo && (
        <div className="relative h-48 w-48 shrink-0 self-center overflow-hidden rounded-lg bg-primary-100 sm:self-start">
          <Image
            src={urlFor(artist.photo).width(384).height(384).url()}
            alt={artist.name}
            fill
            className="object-cover"
            sizes="192px"
          />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-xl font-bold text-primary-800">{artist.name}</h3>
        {genre && <p className="mt-1 text-sm font-medium text-accent-600">{genre}</p>}
        {bio && <RichText value={bio} className="mt-3 text-sm text-primary-600" />}
        <div className="mt-3 flex gap-3">
          {artist.website && (
            <a href={artist.website} target="_blank" rel="noopener noreferrer" className="text-primary-400 transition-colors hover:text-primary-600" aria-label={`${artist.name} website`}>
              <GlobeIcon className="h-5 w-5" />
            </a>
          )}
          {artist.instagram && (
            <a href={artist.instagram} target="_blank" rel="noopener noreferrer" className="text-primary-400 transition-colors hover:text-primary-600" aria-label={`${artist.name} Instagram`}>
              <InstagramIcon className="h-5 w-5" />
            </a>
          )}
          {artist.spotify && (
            <a href={artist.spotify} target="_blank" rel="noopener noreferrer" className="text-primary-400 transition-colors hover:text-primary-600" aria-label={`${artist.name} Spotify`}>
              <SpotifyIcon className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

function VenueCard({ venue, locale, label }: { venue: Venue; locale: 'en' | 'fr'; label: string }) {
  const name = locale === 'fr' ? venue.name_fr : venue.name_en
  const description = locale === 'fr' ? venue.description_fr : venue.description_en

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

// --- Icons ---

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </svg>
  )
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  )
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

function SpotifyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  )
}
