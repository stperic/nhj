'use client'

import { useLocale, useTranslations } from 'next-intl'
import { ExternalLinkIcon } from '@/components/icons'
import { formatDayLabel } from '@/lib/format-date'
import type { ProgramDay } from '@/types/sanity'

interface DayScheduleProps {
  days: ProgramDay[]
}

function extractTime(isoDatetime: string): { hour: string; minute: string } {
  const date = new Date(isoDatetime)
  return {
    hour: String(date.getHours()).padStart(2, '0'),
    minute: String(date.getMinutes()).padStart(2, '0'),
  }
}

export function DaySchedule({ days }: DayScheduleProps) {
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
              {formatDayLabel(day.date, locale)}
            </h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {day.events.map((event) => {
                const { hour, minute } = extractTime(event.startTime)
                const title = locale === 'fr' ? event.title_fr : event.title_en
                const venueName = event.venue
                  ? (locale === 'fr' ? event.venue.name_fr : event.venue.name_en)
                  : undefined
                const artistName = event.artists?.[0]?.name
                const ticketUrl = locale === 'fr' ? event.ticketUrl_fr : event.ticketUrl_en
                const ticketLabel = (locale === 'fr' ? event.ticketLabel_fr : event.ticketLabel_en) || t('buyTickets')
                const isSoldOut = event.ticketStatus === 'soldOut'

                return (
                  <div
                    key={event._id}
                    className="flex gap-4 rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-primary-800 py-2 text-white">
                      <span className="text-lg font-bold leading-none">
                        {hour}
                      </span>
                      <span className="text-xs text-white/70">
                        {minute}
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
                      {artistName && (
                        <p className="mt-1 text-sm text-primary-600">
                          {artistName}
                        </p>
                      )}
                      {venueName && (
                        <p className="text-xs text-primary-400">
                          {venueName}
                        </p>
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
