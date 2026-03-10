'use client'

import { useLocale, useTranslations } from 'next-intl'
import { SanityImage } from '@/components/shared/sanity-image'
import { SectionHeading } from '@/components/shared/section-heading'
import { Container } from '@/components/ui/container'
import { cn } from '@/lib/utils'
import { localizedField } from '@/lib/localize'
import type { Partner } from '@/types/sanity'

type PartnerTier = Partner['tier']
type BusinessLevel = NonNullable<Partner['level']>

const TIER_ORDER: PartnerTier[] = ['business', 'public', 'community', 'individual']

const LEVEL_ORDER: BusinessLevel[] = ['platinum', 'gold', 'silver', 'bronze']

const LEVEL_COLORS: Record<BusinessLevel, { accent: string; bg: string; text: string }> = {
  platinum: { accent: 'bg-slate-300', bg: 'bg-slate-50', text: 'text-slate-500' },
  gold: { accent: 'bg-amber-400', bg: 'bg-amber-50', text: 'text-amber-600' },
  silver: { accent: 'bg-gray-400', bg: 'bg-gray-50', text: 'text-gray-500' },
  bronze: { accent: 'bg-amber-700', bg: 'bg-amber-50', text: 'text-amber-800' },
}

const LEVEL_LOGO_STYLES: Record<BusinessLevel, { height: string; wrapper: string; card: string }> = {
  platinum: {
    height: 'h-16 sm:h-22',
    wrapper: 'min-w-[8rem]',
    card: 'px-10 py-6',
  },
  gold: {
    height: 'h-14 sm:h-18',
    wrapper: 'min-w-[7rem]',
    card: 'px-8 py-5',
  },
  silver: {
    height: 'h-12 sm:h-16',
    wrapper: 'min-w-[6rem]',
    card: 'px-6 py-4',
  },
  bronze: {
    height: 'h-12 sm:h-16',
    wrapper: 'min-w-[6rem]',
    card: 'px-6 py-4',
  },
}

const OTHER_TIER_STYLES = {
  height: 'h-14 sm:h-16',
  wrapper: 'min-w-[6rem]',
  card: 'px-6 py-4',
}

function getPartnerName(partner: Partner, locale: 'en' | 'fr'): string {
  return localizedField(partner, 'name', locale)
}

function TierDivider({ label, id, isFirst }: { label: string; id: string; isFirst: boolean }) {
  return (
    <div className={cn('mb-8', !isFirst && 'mt-2')}>
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-accent-500/40" />
        <h3
          id={id}
          className="text-center text-xs font-semibold uppercase tracking-widest text-primary-400"
        >
          {label}
        </h3>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-accent-500/40" />
      </div>
    </div>
  )
}

function BusinessPartnerCard({
  partner,
  level,
  locale,
}: {
  partner: Partner
  level: BusinessLevel
  locale: 'en' | 'fr'
}) {
  const styles = LEVEL_LOGO_STYLES[level]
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
          <span className="block text-center font-semibold text-primary-700">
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

function OtherPartnerCard({ partner, locale }: { partner: Partner; locale: 'en' | 'fr' }) {
  const name = getPartnerName(partner, locale)

  const inner = (
    <div
      className={cn(
        'group rounded-xl bg-white nhj-keep-white shadow-sm transition-all duration-300',
        'hover:shadow-md hover:scale-[1.04]',
        OTHER_TIER_STYLES.card
      )}
    >
      {partner.logo ? (
        <div className={cn('relative flex items-center justify-center', OTHER_TIER_STYLES.height, OTHER_TIER_STYLES.wrapper)}>
          <SanityImage
            image={partner.logo}
            alt={name}
            fill
            sizes="160px"
            className="object-contain transition-[filter] duration-300"
          />
        </div>
      ) : (
        <div className={cn('flex items-center justify-center', OTHER_TIER_STYLES.height, OTHER_TIER_STYLES.wrapper)}>
          <span className="block text-center text-sm font-semibold text-primary-700">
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

function BusinessLevelGroup({
  level,
  partners,
  locale,
}: {
  level: BusinessLevel
  partners: Partner[]
  locale: 'en' | 'fr'
}) {
  return (
    <ul className={cn(
      'flex flex-wrap items-center justify-center',
      level === 'platinum' ? 'gap-6 sm:gap-8' : 'gap-4 sm:gap-5'
    )}>
      {partners.map((partner) => (
        <li key={partner._id}>
          <BusinessPartnerCard partner={partner} level={level} locale={locale} />
        </li>
      ))}
    </ul>
  )
}

function BusinessLevelLegend({ levels, t }: { levels: BusinessLevel[]; t: (key: string) => string }) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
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

function IndividualList({ partners, locale }: { partners: Partner[]; locale: 'en' | 'fr' }) {
  return (
    <p className="text-center text-base leading-relaxed text-primary-600 sm:text-lg">
      {partners.map((partner, i) => (
        <span key={partner._id}>
          {getPartnerName(partner, locale)}
          {i < partners.length - 1 && <span className="text-primary-300"> &middot; </span>}
        </span>
      ))}
    </p>
  )
}

interface PartnerShowcaseProps {
  partners: Partner[]
  tiers?: PartnerTier[]
  titleOverride?: string
}

export function PartnerShowcase({ partners, tiers, titleOverride }: PartnerShowcaseProps) {
  const t = useTranslations('partners')
  const locale = useLocale() as 'en' | 'fr'

  const displayTiers = tiers ?? TIER_ORDER

  let renderedCount = 0

  return (
    <section className="py-10 md:py-14" aria-labelledby="partners-heading">
      <Container>
        <SectionHeading title={titleOverride || t('sectionTitle')} className="mb-12" />

        <div className="space-y-10 md:space-y-14">
          {displayTiers.map((tier) => {
            const tierPartners = partners.filter((p) => p.tier === tier)
            if (tierPartners.length === 0) return null

            const headingId = `partners-${tier}-heading`
            const isFirst = renderedCount === 0
            renderedCount++

            if (tier === 'business') {
              // Group business partners by level
              const levelGroups = LEVEL_ORDER
                .map((level) => ({
                  level,
                  partners: tierPartners.filter((p) => p.level === level),
                }))
                .filter((g) => g.partners.length > 0)

              // Partners without a level go at the end as bronze
              const unleveled = tierPartners.filter((p) => !p.level)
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
                <div key={tier} aria-labelledby={headingId}>
                  <TierDivider label={t(tier)} id={headingId} isFirst={isFirst} />
                  <div className="space-y-6">
                    {levelGroups.map((group) => (
                      <BusinessLevelGroup
                        key={group.level}
                        level={group.level}
                        partners={group.partners}
                        locale={locale}
                      />
                    ))}
                  </div>
                  {activeLevels.length > 1 && (
                    <BusinessLevelLegend levels={activeLevels} t={t} />
                  )}
                </div>
              )
            }

            if (tier === 'individual') {
              return (
                <div key={tier} aria-labelledby={headingId}>
                  <TierDivider label={t(tier)} id={headingId} isFirst={isFirst} />
                  <IndividualList partners={tierPartners} locale={locale} />
                </div>
              )
            }

            return (
              <div key={tier} aria-labelledby={headingId}>
                <TierDivider label={t(tier)} id={headingId} isFirst={isFirst} />
                <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                  {tierPartners.map((partner) => (
                    <li key={partner._id}>
                      <OtherPartnerCard partner={partner} locale={locale} />
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
