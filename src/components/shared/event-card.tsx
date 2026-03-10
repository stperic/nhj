'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { SanityImage } from './sanity-image'
import { Badge } from '@/components/ui/badge'
import { ExternalLinkIcon } from '@/components/icons'
import { localizedField } from '@/lib/localize'
import { formatTime } from '@/lib/format-date'
import { venueHref } from '@/lib/routes'
import type { Event } from '@/types/sanity'

export function EventCard({ event, timezone }: { event: Event; timezone?: string }) {
  const locale = useLocale() as 'en' | 'fr'
  const t = useTranslations('program')
  const title = localizedField(event, 'title', locale)
  const venueName = event.venue
    ? localizedField(event.venue, 'name', locale)
    : ''
  const artist = event.artists?.[0]

  const time = formatTime(event.startTime, locale, timezone)

  const ticketUrl = localizedField(event, 'ticketUrl', locale)
  const ticketLabel = localizedField(event, 'ticketLabel', locale) || t('buyTickets')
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
        {venueName && event.venue && (
          <Link href={venueHref(event.venue, locale)} className="mt-auto text-sm text-primary-500 hover:text-accent-600 transition-colors">
            {venueName}
          </Link>
        )}
        {ticketUrl && !isSoldOut && (
          <a
            href={ticketUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-1 rounded-full bg-accent-500 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent-600"
          >
            {ticketLabel}
            <ExternalLinkIcon />
          </a>
        )}
      </div>
    </article>
  )
}
