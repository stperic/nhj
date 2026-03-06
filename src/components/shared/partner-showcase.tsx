'use client'

import { useLocale, useTranslations } from 'next-intl'
import { SanityImage } from '@/components/shared/sanity-image'
import { SectionHeading } from '@/components/shared/section-heading'
import { Container } from '@/components/ui/container'
import { cn } from '@/lib/utils'
import { localizedField } from '@/lib/localize'
import type { Partner } from '@/types/sanity'

type PartnerTier = Partner['tier']

const TIER_ORDER: PartnerTier[] = ['principal', 'public', 'business', 'community']

const TIER_LOGO_STYLES: Record<PartnerTier, { height: string; wrapper: string; card: string }> = {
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

const PLACEHOLDER_NAMES: Record<PartnerTier, { fr: string; en: string }> = {
  principal: { fr: 'Partenaire principal', en: 'Principal Partner' },
  public: { fr: 'Partenaire public', en: 'Public Partner' },
  business: { fr: "Partenaire d'affaires", en: 'Business Partner' },
  community: { fr: 'Partenaire communautaire', en: 'Community Partner' },
}

function makePlaceholder(tier: PartnerTier): Partner {
  return {
    _id: `placeholder-${tier}`,
    name_fr: PLACEHOLDER_NAMES[tier].fr,
    name_en: PLACEHOLDER_NAMES[tier].en,
    tier,
    logo: undefined as unknown as Partner['logo'],
  }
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

function PartnerCard({ partner, tier, locale }: { partner: Partner; tier: PartnerTier; locale: 'en' | 'fr' }) {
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
            className="object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0"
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

function TierGrid({ partners, tier, locale }: { partners: Partner[]; tier: PartnerTier; locale: 'en' | 'fr' }) {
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

interface PartnerShowcaseProps {
  partners: Partner[]
  tiers?: PartnerTier[]
}

export function PartnerShowcase({ partners, tiers }: PartnerShowcaseProps) {
  const t = useTranslations('partners')
  const locale = useLocale() as 'en' | 'fr'

  const displayTiers = tiers ?? TIER_ORDER

  return (
    <section className="py-10 md:py-14" aria-labelledby="partners-heading">
      <Container>
        <SectionHeading title={t('sectionTitle')} className="mb-12" />

        <div className="space-y-10 md:space-y-14">
          {displayTiers.map((tier, index) => {
            const tierPartners = partners.filter((p) => p.tier === tier)
            const display = tierPartners.length > 0 ? tierPartners : [makePlaceholder(tier)]
            const headingId = `partners-${tier}-heading`

            return (
              <div key={tier} aria-labelledby={headingId}>
                <TierDivider label={t(tier)} id={headingId} isFirst={index === 0} isPrincipal={tier === 'principal'} />
                <TierGrid partners={display} tier={tier} locale={locale} />
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
