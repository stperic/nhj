'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { ExternalLinkIcon } from '@/components/icons'
import { formatDayLabel, formatTime } from '@/lib/format-date'
import { localizedField } from '@/lib/localize'
import { artistHref, venueHref } from '@/lib/routes'
import type { ProgramDay } from '@/types/sanity'

interface DayScheduleProps {
  days: ProgramDay[]
  timezone?: string
}

export function DaySchedule({ days, timezone }: DayScheduleProps) {
  const t = useTranslations('program')
  const locale = useLocale() as 'en' | 'fr'

  if (days.length === 0) return null

  return (
    <section className="py-16">
      <h2 className="mb-10 text-center font-heading text-3xl text-primary-800 md:text-4xl">
        {t('scheduleTitle')}
      </h2>

      <div className="space-y-12">
        {days.map((day) => (
          <div key={day.date}>
            <h3 className="mb-6 border-l-4 border-accent-400 pl-4 font-heading text-xl font-semibold capitalize text-primary-800 md:text-2xl">
              {formatDayLabel(day.date, locale, timezone)}
            </h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {day.events.map((event) => {
                const time = formatTime(event.startTime, locale, timezone)
                const title = localizedField(event, 'title', locale)
                const venueName = event.venue
                  ? localizedField(event.venue, 'name', locale)
                  : undefined
                const artist = event.artists?.[0]
                const artistName = artist?.name
                const ticketUrl = localizedField(event, 'ticketUrl', locale)
                const ticketLabel = localizedField(event, 'ticketLabel', locale) || t('buyTickets')
                const isSoldOut = event.ticketStatus === 'soldOut'

                return (
                  <div
                    key={event._id}
                    className="flex gap-4 rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="flex w-16 shrink-0 items-center justify-center rounded-lg bg-primary-800 py-2 text-white">
                      <span className="text-lg font-bold leading-none">
                        {time}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-primary-800">
                          {title}
                        </h4>
                        <div className="flex shrink-0 items-center gap-1.5">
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
                          {event.isFree && (
                            <span className="rounded-full bg-accent-100 px-2.5 py-0.5 text-xs font-medium text-accent-800">
                              {t('free')}
                            </span>
                          )}
                        </div>
                      </div>
                      {artist && (
                        <Link href={artistHref(artist, locale)} className="mt-1 block text-sm text-primary-600 hover:text-accent-600 transition-colors">
                          {artistName}
                        </Link>
                      )}
                      {venueName && event.venue && (
                        <Link href={venueHref(event.venue, locale)} className="block text-xs text-primary-400 hover:text-accent-600 transition-colors">
                          {venueName}
                        </Link>
                      )}
                      {ticketUrl && !isSoldOut && (
                        <a
                          href={ticketUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 rounded-full bg-accent-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-accent-600"
                        >
                          {ticketLabel}
                          <ExternalLinkIcon className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
