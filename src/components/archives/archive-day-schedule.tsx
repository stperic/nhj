'use client'

import { useLocale, useTranslations } from 'next-intl'
import type { ArchiveDay } from '@/types/edition-archive'

interface ArchiveDayScheduleProps {
  days: ArchiveDay[]
}

export function ArchiveDaySchedule({ days }: ArchiveDayScheduleProps) {
  const t = useTranslations('archives')
  const locale = useLocale() as 'en' | 'fr'

  return (
    <div className="space-y-12">
      {days.map((day) => (
        <div key={day.date}>
          <h3 className="mb-6 border-l-4 border-accent-400 pl-4 font-heading text-xl font-semibold text-primary-800 md:text-2xl">
            {locale === 'fr' ? day.label_fr : day.label_en}
          </h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {day.events.map((event) => (
              <div
                key={event.id}
                className="flex gap-4 rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-primary-800 py-2 text-white">
                  <span className="text-center text-sm font-bold leading-tight">
                    {event.time}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-primary-800">
                      {locale === 'fr' ? event.artist_fr : event.artist_en}
                    </h4>
                    {event.isFree && (
                      <span className="shrink-0 rounded-full bg-accent-100 px-2.5 py-0.5 text-xs font-medium text-accent-800">
                        {t('free')}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-primary-600">
                    {locale === 'fr' ? event.venue_fr : event.venue_en}
                  </p>
                  {(locale === 'fr' ? event.note_fr : event.note_en) && (
                    <p className="mt-0.5 text-xs italic text-primary-400">
                      {locale === 'fr' ? event.note_fr : event.note_en}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
