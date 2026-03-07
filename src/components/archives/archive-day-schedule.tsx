'use client'

import { useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { localizedField } from '@/lib/localize'
import { toLocaleId } from '@/lib/format-date'
import type { ArchiveEvent } from '@/types/sanity'

interface ArchiveDayScheduleProps {
  events: ArchiveEvent[]
  locale: 'en' | 'fr'
}

interface DayGroup {
  date: string
  label: string
  events: ArchiveEvent[]
}

export function ArchiveDaySchedule({ events, locale }: ArchiveDayScheduleProps) {
  const t = useTranslations('archives')

  const days = useMemo<DayGroup[]>(() => {
    const map = new Map<string, ArchiveEvent[]>()
    for (const event of events) {
      const date = event.startTime.slice(0, 10)
      const list = map.get(date) ?? []
      list.push(event)
      map.set(date, list)
    }

    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, dayEvents]) => {
        const d = new Date(date + 'T12:00:00')
        const label = d.toLocaleDateString(toLocaleId(locale), {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        })
        // Capitalize first letter
        return {
          date,
          label: label.charAt(0).toUpperCase() + label.slice(1),
          events: dayEvents,
        }
      })
  }, [events, locale])

  if (events.length === 0) {
    return <p className="text-center text-primary-500">{t('noEvents')}</p>
  }

  return (
    <div className="space-y-12">
      {days.map((day) => (
        <div key={day.date}>
          <h3 className="mb-6 border-l-4 border-accent-400 pl-4 font-heading text-xl font-semibold text-primary-800 md:text-2xl">
            {day.label}
          </h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {day.events.map((event) => (
              <EventCard key={event._id} event={event} locale={locale} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function formatTime(isoString: string, locale: 'en' | 'fr'): string {
  const d = new Date(isoString)
  return d.toLocaleTimeString(toLocaleId(locale), {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

function EventCard({ event, locale }: { event: ArchiveEvent; locale: 'en' | 'fr' }) {
  const t = useTranslations('archives')
  const title = localizedField(event, 'title', locale)
  const start = formatTime(event.startTime, locale)
  const end = event.endTime ? formatTime(event.endTime, locale) : null
  const timeStr = end ? `${start}\u2013${end}` : start

  return (
    <div className="flex gap-4 rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-primary-800 py-2 text-white">
        <span className="text-center text-sm font-bold leading-tight">{timeStr}</span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-semibold text-primary-800">{title}</h4>
          {event.isFree && (
            <span className="shrink-0 rounded-full bg-accent-100 px-2.5 py-0.5 text-xs font-medium text-accent-800">
              {t('free')}
            </span>
          )}
        </div>
        {event.ticketStatus === 'soldOut' && (
          <span className="mt-1 inline-block rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
            {t('soldOut')}
          </span>
        )}
      </div>
    </div>
  )
}
