'use client'

import { useLocale, useTranslations } from 'next-intl'
import { SanityImage } from '@/components/shared/sanity-image'
import { SectionHeading } from '@/components/shared/section-heading'
import { Container } from '@/components/ui/container'
import { cn } from '@/lib/utils'
import { localizedField } from '@/lib/localize'
import type { Partner } from '@/types/sanity'

type PartnerTier = Partner['tier']

const TIER_ORDER: PartnerTier[] = ['principal', 'public', 'business', 'community', 'individual']

const TIER_LOGO_STYLES: Record<Exclude<PartnerTier, 'individual'>, { height: string; wrapper: string; card: string }> = {
  principal: {
    height: 'h-20 sm:h-28',
    wrapper: 'min-w-[10rem]',
    card: 'px-12 py-8',
  },
  public: {
    height: 'h-14 sm:h-18',
    wrapper: 'min-w-[7rem]',
    card: 'px-8 py-5',
  },
  business: {
    height: 'h-12 sm:h-14',
    wrapper: 'min-w-[6rem]',
    card: 'px-6 py-4',
  },
  community: {
    height: 'h-10 sm:h-12',
    wrapper: 'min-w-[5rem]',
    card: 'px-5 py-3',
  },
}

function getPartnerName(partner: Partner, locale: 'en' | 'fr'): string {
  return localizedField(partner, 'name', locale)
}

function TierDivider({ label, id, isFirst, isPrincipal }: { label: string; id: string; isFirst: boolean; isPrincipal: boolean }) {
  return (
    <div className={cn('mb-8', !isFirst && 'mt-2')}>
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-accent-500/40" />
        <h3
          id={id}
          className={cn(
            'text-center font-semibold uppercase tracking-widest',
            isPrincipal
              ? 'text-sm text-primary-700'
              : 'text-xs text-primary-400'
          )}
        >
          {label}
        </h3>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-accent-500/40" />
      </div>
    </div>
  )
}

function PartnerCard({ partner, tier, locale }: { partner: Partner; tier: Exclude<PartnerTier, 'individual'>; locale: 'en' | 'fr' }) {
  const styles = TIER_LOGO_STYLES[tier]
  const name = getPartnerName(partner, locale)

  const inner = (
    <div
      className={cn(
        'group rounded-xl bg-white nhj-keep-white shadow-sm transition-all duration-300',
        'hover:shadow-md hover:scale-[1.04]',
        styles.card
      )}
    >
      {partner.logo ? (
        <div className={cn('relative flex items-center justify-center', styles.height, styles.wrapper)}>
          <SanityImage
            image={partner.logo}
            alt={name}
            fill
            sizes={tier === 'principal' ? '280px' : tier === 'public' ? '180px' : '140px'}
            className="object-contain transition-[filter] duration-300"
          />
        </div>
      ) : (
        <div className={cn('flex items-center justify-center', styles.height, styles.wrapper)}>
          <span
            className={cn(
              'block text-center font-semibold text-primary-700',
              tier === 'community' ? 'text-sm' : 'text-base'
            )}
          >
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

function TierGrid({ partners, tier, locale }: { partners: Partner[]; tier: Exclude<PartnerTier, 'individual'>; locale: 'en' | 'fr' }) {
  return (
    <ul className={cn(
      'flex flex-wrap items-center justify-center',
      tier === 'principal' ? 'gap-6 sm:gap-8' : 'gap-4 sm:gap-5'
    )}>
      {partners.map((partner) => (
        <li key={partner._id}>
          <PartnerCard partner={partner} tier={tier} locale={locale} />
        </li>
      ))}
    </ul>
  )
}

function IndividualList({ partners, locale }: { partners: Partner[]; locale: 'en' | 'fr' }) {
  return (
    <p className="text-center text-base sm:text-lg text-primary-600 leading-relaxed">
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

  // Track which tier is rendered first (for styling)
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

            return (
              <div key={tier} aria-labelledby={headingId}>
                <TierDivider label={t(tier)} id={headingId} isFirst={isFirst} isPrincipal={tier === 'principal'} />
                {tier === 'individual' ? (
                  <IndividualList partners={tierPartners} locale={locale} />
                ) : (
                  <TierGrid partners={tierPartners} tier={tier} locale={locale} />
                )}
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
