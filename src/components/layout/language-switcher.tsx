'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('a11y')
  const otherLocale = locale === 'fr' ? 'en' : 'fr'

  return (
    <button
      onClick={() => router.replace(pathname, { locale: otherLocale })}
      className="rounded-full border border-white/40 px-3 py-1.5 text-sm font-medium text-white drop-shadow-md transition-colors hover:bg-white/10"
      aria-label={t('switchLanguage')}
    >
      {otherLocale.toUpperCase()}
    </button>
  )
}
