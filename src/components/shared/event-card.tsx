'use client'

import { useLocale, useTranslations } from 'next-intl'
import { SanityImage } from './sanity-image'
import { Badge } from '@/components/ui/badge'
import { localizedField } from '@/lib/localize'
import type { Event } from '@/types/sanity'

export function EventCard({ event }: { event: Event }) {
  const locale = useLocale() as 'en' | 'fr'
  const t = useTranslations('program')
  const title = localizedField(event, 'title', locale)
  const venueName = event.venue
    ? localizedField(event.venue, 'name', locale)
    : ''
  const artist = event.artists?.[0]

  const time = new Date(event.startTime).toLocaleTimeString(
    locale === 'fr' ? 'fr-CA' : 'en-CA',
    { hour: '2-digit', minute: '2-digit' }
  )

  const ticketUrl = locale === 'fr' ? event.ticketUrl_fr : event.ticketUrl_en
  const ticketLabel = (locale === 'fr' ? event.ticketLabel_fr : event.ticketLabel_en) || t('buyTickets')
  const isSoldOut = event.ticketStatus === 'soldOut'

  return (
    <article className="group flex w-72 shrink-0 flex-col overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-lg">
      {artist?.photo && (
        <div className="relative aspect-[4/3] overflow-hidden">
          <SanityImage
            image={artist.photo}
            alt={artist.name}
            fill
            sizes="288px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <Badge isFree={event.isFree} />
          {event.ticketStatus === 'soldOutSoon' && (
            <span className="rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
              {t('soldOutSoon')}
            </span>
          )}
          {isSoldOut && (
            <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
              {t('soldOut')}
            </span>
          )}
          <span className="text-sm text-primary-500">{time}</span>
        </div>
        <h3 className="font-heading mb-1 text-lg font-bold text-primary-800">
          {title}
        </h3>
        {venueName && (
          <p className="mt-auto text-sm text-primary-500">{venueName}</p>
        )}
        {ticketUrl && !isSoldOut && (
          <a
            href={ticketUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-1 rounded-full bg-accent-500 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent-600"
          >
            {ticketLabel}
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        )}
      </div>
    </article>
  )
}
