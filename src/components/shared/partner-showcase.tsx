'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { SanityImage } from '@/components/shared/sanity-image'
import { SectionHeading } from '@/components/shared/section-heading'
import { Container } from '@/components/ui/container'
import { cn } from '@/lib/utils'
import { localizedField } from '@/lib/localize'
import type { Partner } from '@/types/sanity'

type Level = Partner['level']

const LEVEL_ORDER: Level[] = ['platinum', 'gold', 'silver', 'bronze']

const LEVEL_COLORS: Record<Level, { accent: string; text: string }> = {
  platinum: { accent: 'bg-slate-300', text: 'text-slate-500' },
  gold: { accent: 'bg-amber-400', text: 'text-amber-600' },
  silver: { accent: 'bg-gray-400', text: 'text-gray-500' },
  bronze: { accent: 'bg-amber-700', text: 'text-amber-800' },
}

const LEVEL_CARD_STYLES: Record<Level, { height: string; wrapper: string; card: string; nameText: string }> = {
  platinum: {
    height: 'h-16 sm:h-22',
    wrapper: 'min-w-[8rem]',
    card: 'px-10 py-6',
    nameText: 'text-base sm:text-lg',
  },
  gold: {
    height: 'h-14 sm:h-18',
    wrapper: 'min-w-[7rem]',
    card: 'px-8 py-5',
    nameText: 'text-sm sm:text-base',
  },
  silver: {
    height: 'h-12 sm:h-16',
    wrapper: 'min-w-[6rem]',
    card: 'px-6 py-4',
    nameText: 'text-sm',
  },
  bronze: {
    height: 'h-12 sm:h-16',
    wrapper: 'min-w-[6rem]',
    card: 'px-6 py-4',
    nameText: 'text-sm',
  },
}

function getPartnerName(partner: Partner, locale: 'en' | 'fr'): string {
  return localizedField(partner, 'name', locale)
}

function PartnerCard({ partner, locale }: { partner: Partner; locale: 'en' | 'fr' }) {
  const level = partner.level || 'bronze'
  const styles = LEVEL_CARD_STYLES[level]
  const colors = LEVEL_COLORS[level]
  const name = getPartnerName(partner, locale)

  const inner = (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl bg-white nhj-keep-white shadow-sm transition-all duration-300',
        'hover:shadow-md hover:scale-[1.04]',
        styles.card
      )}
    >
      <div className={cn('absolute left-0 top-0 h-full w-1 rounded-l-xl', colors.accent)} />
      <div className={cn('absolute right-0 top-0 h-full w-1 rounded-r-xl', colors.accent)} />
      {partner.logo ? (
        <div className={cn('relative flex items-center justify-center', styles.height, styles.wrapper)}>
          <SanityImage
            image={partner.logo}
            alt={name}
            fill
            sizes={level === 'platinum' ? '280px' : level === 'gold' ? '220px' : '160px'}
            className="object-contain transition-[filter] duration-300"
          />
        </div>
      ) : (
        <div className={cn('flex items-center justify-center', styles.height, styles.wrapper)}>
          <span className={cn('block text-center font-semibold text-primary-700', styles.nameText)}>
            {name}
          </span>
        </div>
      )}
    </div>
  )

  if (partner.url) {
    return (
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
      >
        {inner}
      </a>
    )
  }

  return inner
}

function LevelLegend({ levels, t }: { levels: Level[]; t: (key: string) => string }) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
      {levels.map((level) => {
        const colors = LEVEL_COLORS[level]
        return (
          <div key={level} className="flex items-center gap-2">
            <div className={cn('h-2.5 w-2.5 rounded-full', colors.accent)} />
            <span className="text-xs text-primary-500">{t(`level_${level}`)}</span>
          </div>
        )
      })}
    </div>
  )
}

interface PartnerShowcaseProps {
  partners: Partner[]
  titleOverride?: string
  description?: string
}

export function PartnerShowcase({ partners, titleOverride, description }: PartnerShowcaseProps) {
  const t = useTranslations('partners')
  const tButtons = useTranslations('buttons')
  const locale = useLocale() as 'en' | 'fr'

  const levelGroups = LEVEL_ORDER
    .map((level) => ({
      level,
      partners: partners.filter((p) => p.level === level),
    }))
    .filter((g) => g.partners.length > 0)

  // Partners without a level default to bronze
  const unleveled = partners.filter((p) => !p.level)
  if (unleveled.length > 0) {
    const bronzeGroup = levelGroups.find((g) => g.level === 'bronze')
    if (bronzeGroup) {
      bronzeGroup.partners.push(...unleveled)
    } else {
      levelGroups.push({ level: 'bronze', partners: unleveled })
    }
  }

  const activeLevels = levelGroups.map((g) => g.level)

  return (
    <section className="py-10 md:py-14" aria-labelledby="partners-heading">
      <Container>
        <SectionHeading id="partners-heading" title={titleOverride || t('sectionTitle')} className="mb-12" />

        <div className="space-y-6">
          {levelGroups.map((group) => (
            <ul
              key={group.level}
              className={cn(
                'flex flex-wrap items-center justify-center',
                group.level === 'platinum' ? 'gap-6 sm:gap-8' : 'gap-4 sm:gap-5'
              )}
            >
              {group.partners.map((partner) => (
                <li key={partner._id}>
                  <PartnerCard partner={partner} locale={locale} />
                </li>
              ))}
            </ul>
          ))}
        </div>

        {activeLevels.length > 1 && (
          <LevelLegend levels={activeLevels} t={t} />
        )}

        {description && (
          <div className="mt-10 text-center">
            <p className="mx-auto max-w-2xl text-primary-600">{description}</p>
            <Link
              href={'/partners' as '/'}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-400"
            >
              {tButtons('learnMore')}
            </Link>
          </div>
        )}
      </Container>
    </section>
  )
}
