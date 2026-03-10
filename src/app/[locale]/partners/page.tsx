import type { PortableTextBlock } from '@portabletext/types'
import { getLocale, getTranslations } from 'next-intl/server'
import { PageHero } from '@/components/shared/page-hero'
import { PartnerShowcase } from '@/components/shared/partner-showcase'
import { ContentSection } from '@/components/shared/content-section'
import { getPartnersPageData } from '@/sanity/fetchers'
import { createMetadata } from '@/lib/metadata'
import { localizedField, localizedContent } from '@/lib/localize'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Partenaires' : 'Partners',
    description:
      locale === 'fr'
        ? 'Nos partenaires qui rendent le Festival de Jazz de North Hatley possible.'
        : 'Our partners who make the North Hatley Jazz Festival possible.',
    path: '/partners',
    locale,
  })
}

export default async function PartnersPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('partners')
  const tNav = await getTranslations('nav')
  const { partnersPage, partners, getInvolvedPage } = await getPartnersPageData()

  const title = localizedField(partnersPage ?? {}, 'heroTitle', locale) || tNav('partners')
  const subtitle = localizedField(partnersPage ?? {}, 'heroSubtitle', locale)

  const partnerTitle = getInvolvedPage ? localizedField(getInvolvedPage, 'partnerTitle', locale) : undefined
  const partnerBody = getInvolvedPage ? localizedContent<PortableTextBlock[]>(getInvolvedPage, 'partnerBody', locale) : undefined
  const ctaLabel = getInvolvedPage ? localizedField(getInvolvedPage, 'partnerCtaLabel', locale) : undefined
  const ctaUrl = getInvolvedPage ? localizedField(getInvolvedPage, 'partnerCtaUrl', locale) : undefined

  return (
    <>
      <PageHero
        heroImage={partnersPage?.heroImage}
        heroImageAlign={partnersPage?.heroImageAlign}
        title={title}
        subtitle={subtitle}
      />

      <PartnerShowcase partners={partners} titleOverride={t('sectionTitle')} />

      {partnerTitle && partnerBody && partnerBody.length > 0 && (
        <ContentSection
          id="become-a-partner"
          title={partnerTitle}
          body={partnerBody}
          ctaLabel={ctaLabel || undefined}
          ctaUrl={ctaUrl || undefined}
          image={getInvolvedPage?.partnerImage}
          isDark
          locale={locale}
        />
      )}
    </>
  )
}
