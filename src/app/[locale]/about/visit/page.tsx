import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { PageHero } from '@/components/shared/page-hero'
import { VisitMap } from '@/components/about/visit-map'
import { VisitSection } from '@/components/about/visit-section'
import { createMetadata } from '@/lib/metadata'
import { getVisitPageData } from '@/sanity/fetchers'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Planifier votre visite' : 'Plan Your Visit',
    description:
      locale === 'fr'
        ? 'Tout ce que vous devez savoir pour profiter du Festival de Jazz de North Hatley.'
        : 'Everything you need to know to enjoy the North Hatley Jazz Festival.',
    path: '/about/visit',
    locale,
  })
}

export default async function VisitPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('visit')
  const data = await getVisitPageData()

  const gettingThere = locale === 'fr' ? data?.gettingThere_fr : data?.gettingThere_en
  const whereToStay = locale === 'fr' ? data?.whereToStay_fr : data?.whereToStay_en
  const makeAWeekend = locale === 'fr' ? data?.makeAWeekend_fr : data?.makeAWeekend_en

  return (
    <div className="mx-auto max-w-7xl bg-cream">
      <Header />
      <main>
        <PageHero
          heroImage={data?.heroImage}
          fallbackImage="/images/AboutUs.jpg"
          title={t('heroTitle')}
          subtitle={t('heroSubtitle')}
        />
        <VisitMap embedUrl={data?.mapEmbedUrl} />
        <VisitSection title={t('gettingThereTitle')} content={gettingThere} />
        <VisitSection title={t('whereToStayTitle')} content={whereToStay} variant="dark" />
        <VisitSection title={t('makeAWeekendTitle')} content={makeAWeekend} />
      </main>
      <Footer />
    </div>
  )
}
