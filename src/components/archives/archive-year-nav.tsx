'use client'

import { Link } from '@/i18n/navigation'
import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'

export function ArchiveYearNav() {
  const t = useTranslations('archives')
  const searchParams = useSearchParams()
  const fromProgram = searchParams.get('from') === 'program'

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <Link
        href={fromProgram ? ('/program' as '/') : ('/program/archives' as '/')}
        className="text-sm font-medium text-accent-600 hover:text-accent-700"
      >
        &larr; {fromProgram ? t('backToProgram') : t('backToArchives')}
      </Link>
      {!fromProgram && (
        <Link
          href={'/program' as '/'}
          className="text-sm font-medium text-accent-600 hover:text-accent-700"
        >
          {t('backToProgram')} &rarr;
        </Link>
      )}
    </div>
  )
}
