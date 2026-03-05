'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

interface LanguageSwitcherProps {
  scrolled?: boolean
}

export function LanguageSwitcher({ scrolled }: LanguageSwitcherProps) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('a11y')
  const otherLocale = locale === 'fr' ? 'en' : 'fr'

  return (
    <button
      onClick={() => router.replace(pathname, { locale: otherLocale })}
      className={cn(
        'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
        scrolled
          ? 'border-primary-300 text-primary-800 hover:bg-primary-50'
          : 'border-white/40 text-white drop-shadow-md hover:bg-white/10'
      )}
      aria-label={t('switchLanguage')}
    >
      {otherLocale.toUpperCase()}
    </button>
  )
}
