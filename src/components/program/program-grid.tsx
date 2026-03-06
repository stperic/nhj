'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { urlFor } from '@/sanity/image'
import { formatDayLabel, formatShortDayLabel, formatTime } from '@/lib/format-date'
import { localizedField } from '@/lib/localize'
import { eventHref } from '@/lib/routes'
import type { ProgramColumn, ProgramDay, ProgramEvent } from '@/types/sanity'

interface ProgramGridProps {
  columns: ProgramColumn[]
  maxColumns?: number
  testDateTime?: string
}

type EventStatus = 'past' | 'live' | 'upcoming'

const PAST_GRACE_MS = 60 * 60 * 1000 // 1 hour after end time
const DEFAULT_DURATION_MS = 2 * 60 * 60 * 1000 // 2h fallback

function getEventStatus(startTime: string, endTime: string | undefined, now: number): EventStatus {
  const start = new Date(startTime).getTime()
  const end = endTime ? new Date(endTime).getTime() : start + DEFAULT_DURATION_MS
  if (now > end + PAST_GRACE_MS) return 'past'
  if (now >= start && now <= end) return 'live'
  return 'upcoming'
}

const colClasses: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
  6: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
}

export function ProgramGrid({ columns, maxColumns = 4, testDateTime }: ProgramGridProps) {
  const t = useTranslations('program')
  const locale = useLocale() as 'en' | 'fr'
  const [showPast, setShowPast] = useState(false)
  const [selectedDay, setSelectedDay] = useState<string | null>(null)

  const now = testDateTime ? new Date(testDateTime).getTime() : Date.now()

  // Extract all unique dates across all columns
  const allDates = useMemo(() => {
    const dates = new Set<string>()
    columns.forEach((col) => col.days.forEach((day) => dates.add(day.date)))
    return Array.from(dates).sort()
  }, [columns])

  // Check if any past events exist across all columns
  const hasPastEvents = useMemo(() => {
    return columns.some((col) =>
      col.days.some((day) =>
        day.events.some((e) => getEventStatus(e.startTime, e.endTime, now) === 'past')
      )
    )
  }, [columns, now])

  // Filter columns: remove past events (and empty days) when toggle is off, plus day filter
  const visibleColumns = useMemo(() => {
    let filtered = columns

    // Filter by selected day
    if (selectedDay) {
      filtered = filtered
        .map((col) => ({
          days: col.days.filter((day) => day.date === selectedDay),
        }))
        .filter((col) => col.days.length > 0)
    }

    // Filter out past events
    if (!showPast) {
      filtered = filtered
        .map((col) => ({
          days: col.days
            .map((day) => ({
              ...day,
              events: day.events.filter(
                (e) => getEventStatus(e.startTime, e.endTime, now) !== 'past'
              ),
            }))
            .filter((day) => day.events.length > 0),
        }))
        .filter((col) => col.days.length > 0)
    }

    return filtered
  }, [columns, showPast, selectedDay, now])

  if (columns.length === 0) return null

  const gridCols = colClasses[Math.min(maxColumns, 6)] || colClasses[4]
  const showDayPicker = allDates.length > 1

  return (
    <section className="py-8">
      <h2 className="mb-10 text-center font-heading text-3xl text-primary-800 md:text-4xl">
        {t('scheduleTitle')}
      </h2>

      {/* Day picker tabs */}
      {showDayPicker && (
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setSelectedDay(null)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-semibold transition-colors',
              selectedDay === null
                ? 'bg-accent-500 text-white'
                : 'border border-primary-200 text-primary-600 hover:bg-primary-50'
            )}
          >
            {t('allDays')}
          </button>
          {allDates.map((date) => (
            <button
              key={date}
              onClick={() => setSelectedDay(date)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-semibold capitalize transition-colors',
                selectedDay === date
                  ? 'bg-accent-500 text-white'
                  : 'border border-primary-200 text-primary-600 hover:bg-primary-50'
              )}
            >
              {formatShortDayLabel(date, locale)}
            </button>
          ))}
        </div>
      )}

      {hasPastEvents && (
        <div className="mb-6 flex justify-center">
          <button
            type="button"
            onClick={() => setShowPast((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 px-4 py-2 text-sm font-medium text-primary-600 transition-colors hover:bg-primary-50"
          >
            <span
              className={`inline-block h-3.5 w-3.5 rounded border-2 transition-colors ${
                showPast ? 'border-accent-500 bg-accent-500' : 'border-primary-300 bg-white'
              }`}
            >
              {showPast && (
                <svg viewBox="0 0 14 14" fill="none" className="h-full w-full text-white">
                  <path d="M3 7l3 3 5-5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            {t('showPastEvents')}
          </button>
        </div>
      )}

      {/* Single-day expanded view */}
      {selectedDay ? (
        <div className="mx-auto max-w-2xl">
          {visibleColumns.flatMap((col) => col.days).map((day) => (
            <div key={day.date} className="flex flex-col gap-4">
              {day.events.map((event) => {
                const status = getEventStatus(event.startTime, event.endTime, now)
                return (
                  <Link key={event._id} href={eventHref(event, locale) as '/'} className="block">
                    <ExpandedEventCard event={event} locale={locale} t={t} status={status} />
                  </Link>
                )
              })}
            </div>
          ))}
        </div>
      ) : (
        /* Multi-column overview */
        <div className={`grid gap-6 ${gridCols}`}>
          {visibleColumns.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-6">
              {column.days.map((day) => (
                <div key={day.date}>
                  <h3 className="text-center font-heading text-lg font-semibold capitalize text-primary-800">
                    {formatDayLabel(day.date, locale)}
                  </h3>
                  {/* Horizontal rule under date */}
                  <div className="mt-2 h-px rounded-full bg-accent-300" />
                  <div className="flex flex-col items-center">
                    {day.events.map((event) => {
                      const status = getEventStatus(event.startTime, event.endTime, now)
                      return (
                        <Link key={event._id} href={eventHref(event, locale) as '/'} className="block w-full">
                          <div className="mx-auto h-3 w-px rounded-full bg-accent-300" />
                          <EventCard event={event} locale={locale} t={t} status={status} />
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}


function EventCard({
  event,
  locale,
  t,
  status,
}: {
  event: ProgramEvent
  locale: 'en' | 'fr'
  t: ReturnType<typeof useTranslations<'program'>>
  status: EventStatus
}) {
  const title = localizedField(event, 'title', locale)
  const venueName = event.venue
    ? localizedField(event.venue, 'name', locale)
    : undefined
  const artistNames = event.artists?.map((a) => a.name).join(', ')
  const photo = event.artists?.[0]?.photo
  const ticketUrl = localizedField(event, 'ticketUrl', locale)
  const ticketLabel = localizedField(event, 'ticketLabel', locale) || t('buyTickets')
  const isSoldOut = event.ticketStatus === 'soldOut'
  const time = event.endTime
    ? `${formatTime(event.startTime, locale)} – ${formatTime(event.endTime, locale)}`
    : formatTime(event.startTime, locale)
  const isPast = status === 'past'
  const isLive = status === 'live'
  const isCancelled = event.cancelled === true

  return (
    <div className={`flex gap-3 rounded-xl p-3 shadow-sm transition-shadow ${
      isCancelled
        ? 'bg-white/60 opacity-60 grayscale-[50%]'
        : isPast
          ? 'bg-white/60 opacity-60 grayscale-[30%]'
          : isLive
            ? 'bg-white ring-2 ring-accent-400 shadow-md'
            : 'bg-white hover:shadow-md'
    }`}>
      {/* Square photo */}
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-primary-100">
        {photo ? (
          <Image
            src={urlFor(photo).width(160).height(160).url()}
            alt={event.artists?.[0]?.name || title}
            fill
            className="object-cover"
            sizes="80px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-primary-300">
            <MusicIcon className="h-8 w-8" />
          </div>
        )}
      </div>

      {/* Details */}
      <div className="min-w-0 flex-1">
        <h4 className="text-sm font-semibold leading-tight text-primary-800">{title}</h4>

        {/* Time row + primary tag on the right */}
        <div className="mt-0.5 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1.5">
            <p className="text-xs font-medium text-accent-600">{time}</p>
            {isLive && !isCancelled && (
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                <span className="text-[10px] font-semibold uppercase text-green-600">
                  {t('live')}
                </span>
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {isCancelled ? (
              <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-medium text-white">
                {t('cancelled')}
              </span>
            ) : ticketUrl && !isSoldOut ? (
              <span className="rounded-full bg-accent-500 px-2.5 py-0.5 text-[10px] font-medium text-white">
                {ticketLabel}
              </span>
            ) : event.isFree ? (
              <span className="rounded-full bg-accent-100 px-2 py-0.5 text-[10px] font-medium text-accent-800">
                {t('free')}
              </span>
            ) : null}
          </div>
        </div>

        {artistNames && (
          <p className="mt-0.5 text-xs text-primary-600">{artistNames}</p>
        )}

        {venueName && (
          <p className="text-xs text-primary-400">{venueName}</p>
        )}

        {/* Secondary tags (only if needed beyond the primary) */}
        {!isCancelled && (event.ticketStatus === 'soldOutSoon' || isSoldOut) && (
          <div className="mt-1 flex flex-wrap gap-1">
            {event.ticketStatus === 'soldOutSoon' && (
              <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-medium text-yellow-800">
                {t('soldOutSoon')}
              </span>
            )}
            {isSoldOut && (
              <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-medium text-red-800">
                {t('soldOut')}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function ExpandedEventCard({
  event,
  locale,
  t,
  status,
}: {
  event: ProgramEvent
  locale: 'en' | 'fr'
  t: ReturnType<typeof useTranslations<'program'>>
  status: EventStatus
}) {
  const title = localizedField(event, 'title', locale)
  const venueName = event.venue
    ? localizedField(event.venue, 'name', locale)
    : undefined
  const artistNames = event.artists?.map((a) => a.name).join(', ')
  const photo = event.artists?.[0]?.photo
  const ticketUrl = localizedField(event, 'ticketUrl', locale)
  const ticketLabel = localizedField(event, 'ticketLabel', locale) || t('buyTickets')
  const isSoldOut = event.ticketStatus === 'soldOut'
  const time = event.endTime
    ? `${formatTime(event.startTime, locale)} – ${formatTime(event.endTime, locale)}`
    : formatTime(event.startTime, locale)
  const isPast = status === 'past'
  const isLive = status === 'live'
  const isCancelled = event.cancelled === true

  return (
    <div className={cn(
      'flex gap-5 rounded-xl p-4 shadow-sm transition-shadow',
      isCancelled
        ? 'bg-white/60 opacity-60 grayscale-[50%]'
        : isPast
          ? 'bg-white/60 opacity-60 grayscale-[30%]'
          : isLive
            ? 'bg-white ring-2 ring-accent-400 shadow-md'
            : 'bg-white hover:shadow-md'
    )}>
      {/* Photo */}
      <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-primary-100 sm:h-36 sm:w-36">
        {photo ? (
          <Image
            src={urlFor(photo).width(288).height(288).url()}
            alt={event.artists?.[0]?.name || title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 112px, 144px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-primary-300">
            <MusicIcon className="h-10 w-10" />
          </div>
        )}
      </div>

      {/* Details */}
      <div className="min-w-0 flex-1">
        <h4 className="font-heading text-lg font-bold leading-tight text-primary-800">{title}</h4>

        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-accent-600">{time}</p>
          {isLive && !isCancelled && (
            <span className="inline-flex items-center gap-1">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <span className="text-xs font-semibold uppercase text-green-600">{t('live')}</span>
            </span>
          )}
        </div>

        {artistNames && (
          <p className="mt-1 text-sm text-primary-600">{artistNames}</p>
        )}

        {venueName && (
          <p className="mt-0.5 text-sm text-primary-400">{venueName}</p>
        )}

        {/* Tags */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {isCancelled ? (
            <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-medium text-white">
              {t('cancelled')}
            </span>
          ) : ticketUrl && !isSoldOut ? (
            <span className="rounded-full bg-accent-500 px-3 py-1 text-xs font-medium text-white">
              {ticketLabel}
            </span>
          ) : event.isFree ? (
            <span className="rounded-full bg-accent-100 px-3 py-1 text-xs font-medium text-accent-800">
              {t('free')}
            </span>
          ) : null}
          {event.ticketStatus === 'soldOutSoon' && !isCancelled && (
            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800">
              {t('soldOutSoon')}
            </span>
          )}
          {isSoldOut && !isCancelled && (
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-800">
              {t('soldOut')}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

function MusicIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
    </svg>
  )
}
