'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { urlFor } from '@/sanity/image'
import type { ProgramColumn, ProgramEvent } from '@/types/sanity'

interface ProgramGridProps {
  columns: ProgramColumn[]
  maxColumns?: number
  testDateTime?: string
}

function formatDayLabel(dateStr: string, locale: 'en' | 'fr'): string {
  const date = new Date(dateStr + 'T12:00:00')
  return date.toLocaleDateString(locale === 'fr' ? 'fr-CA' : 'en-CA', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

function formatTime(isoDatetime: string): string {
  const date = new Date(isoDatetime)
  const h = String(date.getHours()).padStart(2, '0')
  const m = String(date.getMinutes()).padStart(2, '0')
  return `${h}:${m}`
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

  const now = testDateTime ? new Date(testDateTime).getTime() : Date.now()

  // Check if any past events exist across all columns
  const hasPastEvents = useMemo(() => {
    return columns.some((col) =>
      col.days.some((day) =>
        day.events.some((e) => getEventStatus(e.startTime, e.endTime, now) === 'past')
      )
    )
  }, [columns, now])

  // Filter columns: remove past events (and empty days) when toggle is off
  const visibleColumns = useMemo(() => {
    if (showPast) return columns
    return columns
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
  }, [columns, showPast, now])

  if (columns.length === 0) return null

  const gridCols = colClasses[Math.min(maxColumns, 6)] || colClasses[4]

  return (
    <section className="py-16">
      <h2 className="mb-10 text-center font-heading text-3xl text-primary-800 md:text-4xl">
        {t('scheduleTitle')}
      </h2>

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
            {locale === 'fr' ? 'Afficher les événements passés' : 'Show past events'}
          </button>
        </div>
      )}

      <div className={`grid gap-6 ${gridCols}`}>
        {visibleColumns.map((column, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-6">
            {column.days.map((day) => (
              <div key={day.date}>
                <h3 className="text-center font-heading text-lg font-semibold capitalize text-primary-800">
                  {formatDayLabel(day.date, locale)}
                </h3>
                {/* Horizontal rule under date */}
                <div className="mt-2 h-1 rounded-full bg-accent-300" />
                <div className="flex flex-col items-center">
                  {day.events.map((event) => {
                    const status = getEventStatus(event.startTime, event.endTime, now)
                    return (
                      <Link key={event._id} href={`/${locale}/program/${event._id}` as '/'} className="block w-full">
                        <div className="mx-auto h-3 w-1 rounded-full bg-accent-300" />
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
  const title = locale === 'fr' ? event.title_fr : event.title_en
  const venueName = event.venue
    ? locale === 'fr' ? event.venue.name_fr : event.venue.name_en
    : undefined
  const artistNames = event.artists?.map((a) => a.name).join(', ')
  const photo = event.artists?.[0]?.photo
  const ticketUrl = locale === 'fr' ? event.ticketUrl_fr : event.ticketUrl_en
  const ticketLabel =
    (locale === 'fr' ? event.ticketLabel_fr : event.ticketLabel_en) || t('buyTickets')
  const isSoldOut = event.ticketStatus === 'soldOut'
  const time = event.endTime
    ? `${formatTime(event.startTime)} – ${formatTime(event.endTime)}`
    : formatTime(event.startTime)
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
                  {locale === 'fr' ? 'En direct' : 'Live'}
                </span>
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {isCancelled ? (
              <span className="rounded-full bg-primary-700 px-2 py-0.5 text-[10px] font-medium text-white">
                {locale === 'fr' ? 'Annulé' : 'Cancelled'}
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

function MusicIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
    </svg>
  )
}
