'use client'

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('error')

  // Log error for debugging (consider replacing with error reporting service)
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 text-center">
      <Image
        src="/images/logos/main_light_color.svg"
        alt="North Hatley Jazz Festival"
        width={160}
        height={80}
        className="mb-8"
        priority
      />
      <h1 className="mb-4 font-heading text-4xl text-primary-800">
        {t('title')}
      </h1>
      <p className="mb-8 max-w-md text-lg text-primary-600">
        {t('message')}
      </p>
      <button
        onClick={reset}
        className="rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
      >
        {t('retry')}
      </button>
    </main>
  )
}
