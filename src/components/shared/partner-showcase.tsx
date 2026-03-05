import { useLocale, useTranslations } from 'next-intl'
import { SanityImage } from '@/components/shared/sanity-image'
import { SectionHeading } from '@/components/shared/section-heading'
import { Container } from '@/components/ui/container'
import { cn } from '@/lib/utils'
import type { Partner } from '@/types/sanity'

type PartnerTier = Partner['tier']

const TIER_ORDER: PartnerTier[] = ['principal', 'public', 'business', 'community']

const TIER_LOGO_STYLES: Record<PartnerTier, { height: string; wrapper: string }> = {
  principal: { height: 'h-18 sm:h-22', wrapper: 'min-w-[8rem]' },
  public: { height: 'h-12 sm:h-14', wrapper: 'min-w-[6rem]' },
  business: { height: 'h-12 sm:h-14', wrapper: 'min-w-[6rem]' },
  community: { height: 'h-12 sm:h-14', wrapper: 'min-w-[6rem]' },
}

const PLACEHOLDER_NAMES: Record<PartnerTier, { fr: string; en: string }> = {
  principal: { fr: 'Partenaire principal', en: 'Principal Partner' },
  public: { fr: 'Partenaire public', en: 'Public Partner' },
  business: { fr: "Partenaire d'affaires", en: 'Business Partner' },
  community: { fr: 'Partenaire communautaire', en: 'Community Partner' },
}

function makePlaceholder(tier: PartnerTier, locale: string): Partner {
  return {
    _id: `placeholder-${tier}`,
    name_fr: PLACEHOLDER_NAMES[tier].fr,
    name_en: PLACEHOLDER_NAMES[tier].en,
    tier,
    logo: undefined as unknown as Partner['logo'],
  }
}

function getPartnerName(partner: Partner, locale: string): string {
  return locale === 'fr' ? partner.name_fr : partner.name_en
}

interface PartnerShowcaseProps {
  partners: Partner[]
  tiers?: PartnerTier[]
}

export function PartnerShowcase({ partners, tiers }: PartnerShowcaseProps) {
  const t = useTranslations('partners')
  const locale = useLocale()

  const displayTiers = tiers ?? TIER_ORDER

  return (
    <section className="bg-cream py-12 md:py-16 lg:py-20" aria-labelledby="partners-heading">
      <Container>
        <SectionHeading title={t('sectionTitle')} className="mb-12" />

        <div className="space-y-12">
          {displayTiers.map((tier) => {
            const tierPartners = partners.filter((p) => p.tier === tier)
            const display = tierPartners.length > 0 ? tierPartners : [makePlaceholder(tier, locale)]
            const headingId = `partners-${tier}-heading`

            return (
              <div key={tier} aria-labelledby={headingId}>
                <h3
                  id={headingId}
                  className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-navy-400"
                >
                  {t(tier)}
                </h3>

                {tier === 'principal' ? (
                  <PrincipalTier partners={display} locale={locale} />
                ) : (
                  <TierGrid partners={display} tier={tier} locale={locale} />
                )}
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function PrincipalTier({ partners, locale }: { partners: Partner[]; locale: string }) {
  return (
    <div className="flex justify-center">
      <ul className="flex flex-wrap items-center justify-center gap-8">
        {partners.map((partner) => (
          <li key={partner._id}>
            <div className="rounded-xl border border-navy-100 bg-white px-10 py-6 shadow-sm">
              <PartnerLogo partner={partner} tier="principal" locale={locale} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function TierGrid({ partners, tier, locale }: { partners: Partner[]; tier: PartnerTier; locale: string }) {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-6">
      {partners.map((partner) => (
        <li key={partner._id}>
          <PartnerLogo partner={partner} tier={tier} locale={locale} />
        </li>
      ))}
    </ul>
  )
}

function PartnerLogo({ partner, tier, locale }: { partner: Partner; tier: PartnerTier; locale: string }) {
  const styles = TIER_LOGO_STYLES[tier]
  const name = getPartnerName(partner, locale)

  const inner = partner.logo ? (
    <div className={cn('relative flex items-center justify-center', styles.height, styles.wrapper)}>
      <SanityImage
        image={partner.logo}
        alt={name}
        fill
        sizes={tier === 'principal' ? '240px' : '140px'}
        className="object-contain"
      />
    </div>
  ) : (
    <span
      className={cn(
        'block text-center font-semibold text-navy-700',
        tier === 'community' ? 'text-sm' : 'text-base'
      )}
    >
      {name}
    </span>
  )

  if (partner.url) {
    return (
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        className="block rounded transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
      >
        {inner}
      </a>
    )
  }

  return inner
}
