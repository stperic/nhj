'use client'

import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { EditionCard } from './edition-card'
import type { EditionArchive } from '@/types/edition-archive'

interface ArchivesIndexProps {
  editions: EditionArchive[]
}

export function ArchivesIndex({ editions }: ArchivesIndexProps) {
  const t = useTranslations('archives')

  return (
    <div>
      <div className="space-y-4">
        {editions.map((edition) => (
          <EditionCard key={edition.year} edition={edition} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href={'/program' as '/'}
          className="text-sm font-medium text-accent-600 hover:text-accent-700"
        >
          &larr; {t('backToProgram')}
        </Link>
      </div>
    </div>
  )
}
