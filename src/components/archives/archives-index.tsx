'use client'

import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { localizedField } from '@/lib/localize'
import { toLocaleId } from '@/lib/format-date'
import type { ArchivedEdition } from '@/types/sanity'

interface ArchivesIndexProps {
  editions: ArchivedEdition[]
  locale: 'en' | 'fr'
  fromProgram?: boolean
}

export function ArchivesIndex({ editions, locale, fromProgram }: ArchivesIndexProps) {
  const t = useTranslations('archives')

  return (
    <div>
      <div className="space-y-4">
        {editions.map((edition) => (
          <EditionCard key={edition._id} edition={edition} locale={locale} fromProgram={fromProgram} />
        ))}
      </div>

      {!fromProgram && (
        <div className="mt-12 text-center">
          <Link
            href={'/program' as '/'}
            className="text-sm font-medium text-accent-600 hover:text-accent-700"
          >
            &larr; {t('backToProgram')}
          </Link>
        </div>
      )}
    </div>
  )
}

function EditionCard({ edition, locale, fromProgram }: { edition: ArchivedEdition; locale: 'en' | 'fr'; fromProgram?: boolean }) {
  const t = useTranslations('archives')

  const formatDateRange = () => {
    const start = new Date(edition.startDate + 'T12:00:00')
    const end = new Date(edition.endDate + 'T12:00:00')
    const options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric' }
    const startStr = start.toLocaleDateString(toLocaleId(locale), options)
    const endStr = end.toLocaleDateString(toLocaleId(locale), {
      ...options,
      year: 'numeric',
    })
    return `${startStr} \u2013 ${endStr}`
  }

  return (
    <Link
      href={`/program/archives/${edition.year}${fromProgram ? '?from=program' : ''}` as '/'}
      className="group block rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-heading text-2xl font-bold text-primary-800 group-hover:text-accent-600 md:text-3xl">
            {edition.year}
          </h3>
          <p className="mt-1 text-sm text-primary-500">{formatDateRange()}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm font-medium text-accent-600 group-hover:text-accent-700">
        {t('viewEdition', { year: edition.year })}
        <svg className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </div>
    </Link>
  )
}
