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
import type { ProgramColumn, ProgramEvent, SanityImage } from '@/types/sanity'

interface ProgramGridProps {
  columns: ProgramColumn[]
  maxColumns?: number
  testDateTime?: string
  timezone?: string
  isArchive?: boolean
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

// ── Shared helpers for EventCard & ExpandedEventCard ──────────────

type ProgramT = ReturnType<typeof useTranslations<'program'>>

interface EventData {
  title: string
  venueName: string | undefined
  artistNames: string | undefined
  photo: SanityImage | undefined
  ticketUrl: string
  ticketLabel: string
  isSoldOut: boolean
  time: string
  isPast: boolean
  isLive: boolean
  isCancelled: boolean
}

function resolveEventData(event: ProgramEvent, locale: 'en' | 'fr', t: ProgramT, status: EventStatus, tz?: string): EventData {
  return {
    title: localizedField(event, 'title', locale),
    venueName: event.venue ? localizedField(event.venue, 'name', locale) : undefined,
    artistNames: event.artists?.map((a) => a.name).join(', '),
    photo: event.artists?.[0]?.photo ?? event.coverImage,
    ticketUrl: localizedField(event, 'ticketUrl', locale),
    ticketLabel: localizedField(event, 'ticketLabel', locale) || t('buyTickets'),
    isSoldOut: event.ticketStatus === 'soldOut',
    time: event.endTime
      ? `${formatTime(event.startTime, locale, tz)} – ${formatTime(event.endTime, locale, tz)}`
      : formatTime(event.startTime, locale, tz),
    isPast: status === 'past',
    isLive: status === 'live',
    isCancelled: event.cancelled === true,
  }
}

function statusCardClass(d: Pick<EventData, 'isCancelled' | 'isPast' | 'isLive'>) {
  if (d.isCancelled) return 'bg-white/60 opacity-60 grayscale-[50%]'
  if (d.isPast) return 'bg-white/60 opacity-60 grayscale-[30%]'
  if (d.isLive) return 'bg-white ring-2 ring-accent-400 shadow-md'
  return 'bg-white hover:shadow-md'
}

function LiveIndicator({ t, size = 'sm' }: { t: ProgramT; size?: 'sm' | 'md' }) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
      </span>
      <span className={cn(
        'font-semibold uppercase text-green-600',
        size === 'sm' ? 'text-[10px]' : 'text-xs'
      )}>
        {t('live')}
      </span>
    </span>
  )
}

// ── ProgramGrid ──────────────────────────────────────

export function ProgramGrid({ columns, maxColumns = 4, testDateTime, timezone, isArchive = false }: ProgramGridProps) {
  const t = useTranslations('program')
  const locale = useLocale() as 'en' | 'fr'
  const [showPast, setShowPast] = useState(false)
  const [selectedDay, setSelectedDay] = useState<string | null>(null)

  const now = testDateTime ? new Date(testDateTime).getTime() : Date.now()

  const resolveStatus = (event: ProgramEvent): EventStatus =>
    isArchive ? 'upcoming' : getEventStatus(event.startTime, event.endTime, now)

  // Extract all unique dates across all columns
  const allDates = useMemo(() => {
    const dates = new Set<string>()
    columns.forEach((col) => col.days.forEach((day) => dates.add(day.date)))
    return Array.from(dates).sort()
  }, [columns])

  // Check if any past events exist across all columns
  const hasPastEvents = useMemo(() => {
    if (isArchive) return false
    return columns.some((col) =>
      col.days.some((day) =>
        day.events.some((e) => getEventStatus(e.startTime, e.endTime, now) === 'past')
      )
    )
  }, [columns, now, isArchive])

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

    // Filter out past events (skip for archives — show everything)
    if (!showPast && !isArchive) {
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
  }, [columns, showPast, selectedDay, now, isArchive])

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
              {formatShortDayLabel(date, locale, timezone)}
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
              {day.events.map((event) => (
                <Link key={event._id} href={eventHref(event, locale) as '/'} className="block">
                  <ExpandedEventCard event={event} locale={locale} t={t} status={resolveStatus(event)} tz={timezone} />
                </Link>
              ))}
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
                    {formatDayLabel(day.date, locale, timezone)}
                  </h3>
                  {/* Horizontal rule under date */}
                  <div className="mt-2 h-px rounded-full bg-accent-300" />
                  <div className="flex flex-col items-center">
                    {day.events.map((event) => (
                      <Link key={event._id} href={eventHref(event, locale) as '/'} className="block w-full">
                        <div className="mx-auto h-3 w-px rounded-full bg-accent-300" />
                        <CompactEventCard event={event} locale={locale} t={t} status={resolveStatus(event)} tz={timezone} />
                      </Link>
                    ))}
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

// ── Event cards ──────────────────────────────────────

interface EventCardProps {
  event: ProgramEvent
  locale: 'en' | 'fr'
  t: ProgramT
  status: EventStatus
  tz?: string
}

function CompactEventCard({ event, locale, t, status, tz }: EventCardProps) {
  const d = resolveEventData(event, locale, t, status, tz)

  return (
    <div className={cn('flex gap-3 rounded-xl p-3 shadow-sm transition-shadow', statusCardClass(d))}>
      {/* Square photo */}
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-primary-100">
        {d.photo ? (
          <Image
            src={urlFor(d.photo).width(160).height(160).url()}
            alt={event.artists?.[0]?.name || d.title}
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
        <h4 className="text-sm font-semibold leading-tight text-primary-800">{d.title}</h4>

        {/* Time row + primary tag on the right */}
        <div className="mt-0.5 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1.5">
            <p className="text-xs font-medium text-accent-600">{d.time}</p>
            {d.isLive && !d.isCancelled && <LiveIndicator t={t} size="sm" />}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <PrimaryTag d={d} event={event} t={t} size="sm" />
          </div>
        </div>

        {d.artistNames && (
          <p className="mt-0.5 text-xs text-primary-600">{d.artistNames}</p>
        )}

        {d.venueName && (
          <p className="text-xs text-primary-400">{d.venueName}</p>
        )}

        <SecondaryTags d={d} event={event} t={t} size="sm" />
      </div>
    </div>
  )
}

function ExpandedEventCard({ event, locale, t, status, tz }: EventCardProps) {
  const d = resolveEventData(event, locale, t, status, tz)

  return (
    <div className={cn('flex gap-5 rounded-xl p-4 shadow-sm transition-shadow', statusCardClass(d))}>
      {/* Photo */}
      <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-primary-100 sm:h-36 sm:w-36">
        {d.photo ? (
          <Image
            src={urlFor(d.photo).width(288).height(288).url()}
            alt={event.artists?.[0]?.name || d.title}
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
        <h4 className="font-heading text-lg font-bold leading-tight text-primary-800">{d.title}</h4>

        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-accent-600">{d.time}</p>
          {d.isLive && !d.isCancelled && <LiveIndicator t={t} size="md" />}
        </div>

        {d.artistNames && (
          <p className="mt-1 text-sm text-primary-600">{d.artistNames}</p>
        )}

        {d.venueName && (
          <p className="mt-0.5 text-sm text-primary-400">{d.venueName}</p>
        )}

        {/* Tags */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          <PrimaryTag d={d} event={event} t={t} size="md" />
          <SecondaryTags d={d} event={event} t={t} size="md" />
        </div>
      </div>
    </div>
  )
}

// ── Shared tag components ────────────────────────────

function PrimaryTag({ d, event, t, size }: { d: EventData; event: ProgramEvent; t: ProgramT; size: 'sm' | 'md' }) {
  const px = size === 'sm' ? 'px-2' : 'px-3'
  const py = size === 'sm' ? 'py-0.5' : 'py-1'
  const text = size === 'sm' ? 'text-[10px]' : 'text-xs'

  if (d.isCancelled) {
    return <span className={cn('rounded-full bg-red-600 font-medium text-white', px, py, text)}>{t('cancelled')}</span>
  }
  if (d.ticketUrl && !d.isSoldOut) {
    return <span className={cn('rounded-full bg-accent-500 font-medium text-white', size === 'sm' ? 'px-2.5' : px, py, text)}>{d.ticketLabel}</span>
  }
  if (event.isFree) {
    return <span className={cn('rounded-full bg-accent-100 font-medium text-accent-800', px, py, text)}>{t('free')}</span>
  }
  return null
}

function SecondaryTags({ d, event, t, size }: { d: EventData; event: ProgramEvent; t: ProgramT; size: 'sm' | 'md' }) {
  if (d.isCancelled) return null
  if (event.ticketStatus !== 'soldOutSoon' && !d.isSoldOut) return null

  const px = size === 'sm' ? 'px-2' : 'px-3'
  const py = size === 'sm' ? 'py-0.5' : 'py-1'
  const text = size === 'sm' ? 'text-[10px]' : 'text-xs'
  const gap = size === 'sm' ? 'gap-1' : 'gap-1.5'

  return (
    <div className={cn('mt-1 flex flex-wrap', gap)}>
      {event.ticketStatus === 'soldOutSoon' && (
        <span className={cn('rounded-full bg-yellow-100 font-medium text-yellow-800', px, py, text)}>
          {t('soldOutSoon')}
        </span>
      )}
      {d.isSoldOut && (
        <span className={cn('rounded-full bg-red-100 font-medium text-red-800', px, py, text)}>
          {t('soldOut')}
        </span>
      )}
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
