import { getLocale, getTranslations } from 'next-intl/server'
import { getGetInvolvedPageData } from '@/sanity/fetchers'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { PageHero } from '@/components/shared/page-hero'
import { InvolvementSections } from '@/components/shared/involvement-sections'
import { createMetadata } from '@/lib/metadata'
import { localizedField } from '@/lib/localize'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Impliquez-vous' : 'Get Involved',
    description:
      locale === 'fr'
        ? 'Découvrez comment soutenir le Festival de Jazz de North Hatley — bénévolat, dons, partenariats et encan silencieux.'
        : 'Discover how to support the North Hatley Jazz Festival — volunteering, donations, partnerships and silent auction.',
    path: '/get-involved',
    locale,
  })
}

export default async function GetInvolvedPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('getInvolved')
  const data = await getGetInvolvedPageData()

  return (
    <div className="mx-auto max-w-7xl bg-cream">
      <Header />
      <main>
        <PageHero
          heroImage={data?.heroImage}
          fallbackImage="/images/Volunteers.jpg"
          title={localizedField(data ?? {}, 'heroTitle', locale) || t('heroTitle')}
          subtitle={localizedField(data ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
        />
        <InvolvementSections data={data} locale={locale} />
      </main>
      <Footer />
    </div>
  )
}
