'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'

interface BackButtonProps {
  fallbackHref: string
}

export function BackButton({ fallbackHref }: BackButtonProps) {
  const router = useRouter()
  const t = useTranslations('buttons')

  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) {
          router.back()
        } else {
          router.push(fallbackHref)
        }
      }}
      className="text-sm font-medium text-accent-600 hover:text-accent-700"
    >
      &larr; {t('back')}
    </button>
  )
}
