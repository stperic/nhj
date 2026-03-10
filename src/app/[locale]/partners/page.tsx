import type { PortableTextBlock } from '@portabletext/types'
import { getLocale, getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { PartnerShowcase } from '@/components/shared/partner-showcase'
import { RichText } from '@/components/shared/rich-text'
import { SanityImage } from '@/components/shared/sanity-image'
import { ExternalLinkIcon } from '@/components/icons'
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
  const partnerImage = getInvolvedPage?.partnerImage

  const isRelative = ctaUrl?.startsWith('/')
  const resolvedUrl = isRelative ? `/${locale}${ctaUrl}` : ctaUrl

  return (
    <>
      <PageHero
        heroImage={partnersPage?.heroImage}
        heroImageAlign={partnersPage?.heroImageAlign}
        title={title}
        subtitle={subtitle}
      />

      {/* Partner showcase */}
      <PartnerShowcase partners={partners} titleOverride={t('sectionTitle')} />

      {/* Become a partner - full body from Get Involved */}
      {partnerBody && partnerBody.length > 0 && (
        <section className="bg-primary-800 py-16 text-white md:py-20">
          <Container>
            <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
              <div className="order-1 flex flex-col justify-center">
                <div className="mb-4 h-0.5 w-12 rounded-full bg-accent-500" />
                {partnerTitle && (
                  <h2 className="font-heading mb-4 text-2xl font-bold text-accent-400 md:text-3xl">
                    {partnerTitle}
                  </h2>
                )}
                <RichText value={partnerBody} className="text-white/90" />
                {ctaLabel && resolvedUrl && (
                  <div className="mt-6">
                    <a
                      href={resolvedUrl}
                      {...(!isRelative ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-400"
                    >
                      {ctaLabel}
                      {!isRelative && <ExternalLinkIcon className="h-3.5 w-3.5" />}
                    </a>
                  </div>
                )}
              </div>
              <div className="order-2">
                {partnerImage?.asset && (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <SanityImage
                      image={partnerImage}
                      alt={partnerTitle || ''}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>
      )}
    </>
  )
}
