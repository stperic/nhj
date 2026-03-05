'use client'

import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

export function ArchiveYearNav() {
  const t = useTranslations('archives')

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <Link
        href={'/program/archives' as '/'}
        className="text-sm font-medium text-accent-600 hover:text-accent-700"
      >
        &larr; {t('backToArchives')}
      </Link>
      <Link
        href={'/program' as '/'}
        className="text-sm font-medium text-accent-600 hover:text-accent-700"
      >
        {t('backToProgram')} &rarr;
      </Link>
    </div>
  )
}
