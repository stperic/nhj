import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'

export function Badge({ isFree, className }: { isFree: boolean; className?: string }) {
  const t = useTranslations('a11y')
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        isFree
          ? 'bg-green-100 text-green-800'
          : 'bg-gold-100 text-gold-800',
        className
      )}
    >
      {isFree ? t('free') : t('paid')}
    </span>
  )
}
