'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('error')

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
      <Image
        src="/images/logos/main-logo-colored/jazz-main-color-logo.svg"
        alt="North Hatley Jazz Festival"
        width={160}
        height={80}
        className="mb-8"
      />
      <h1 className="mb-4 font-heading text-4xl text-navy-800">
        {t('title')}
      </h1>
      <p className="mb-8 max-w-md text-lg text-navy-600">
        {t('message')}
      </p>
      <button
        onClick={reset}
        className="rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-600"
      >
        {t('retry')}
      </button>
    </main>
  )
}
