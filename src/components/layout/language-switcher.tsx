'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

interface LanguageSwitcherProps {
  className?: string
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('a11y')
  const otherLocale = locale === 'fr' ? 'en' : 'fr'

  return (
    <button
      onClick={() => router.replace(pathname, { locale: otherLocale })}
      className={cn(
        'flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors',
        className
      )}
      aria-label={t('switchLanguage')}
    >
      {otherLocale.toUpperCase()}
    </button>
  )
}
