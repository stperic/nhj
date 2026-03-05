import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { PageHero } from '@/components/shared/page-hero'
import { VisitSection } from '@/components/about/visit-section'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { RichText } from '@/components/shared/rich-text'
import { LodgingGrid, DiningGrid, ShoppingGrid, ActivityGrid } from '@/components/about/visit-listings'
import { createMetadata } from '@/lib/metadata'
import { getVisitPageData } from '@/sanity/fetchers'
import { localizedField } from '@/lib/localize'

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
  const { visitPage: data, lodging, dining, shopping, activities } = await getVisitPageData()

  const gettingThere = locale === 'fr' ? data?.gettingThere_fr : data?.gettingThere_en
  const whereToStay = locale === 'fr' ? data?.whereToStay_fr : data?.whereToStay_en
  const whereToEat = locale === 'fr' ? data?.whereToEat_fr : data?.whereToEat_en
  const whereToShop = locale === 'fr' ? data?.whereToShop_fr : data?.whereToShop_en
  const thingsToDo = locale === 'fr' ? data?.thingsToDo_fr : data?.thingsToDo_en
  const showLodging = data?.showLodging !== false
  const showDining = data?.showDining !== false
  const showShopping = data?.showShopping !== false
  const showActivities = data?.showActivities !== false

  return (
    <div className="mx-auto max-w-7xl bg-cream">
      <Header />
      <main>
        <PageHero
          heroImage={data?.heroImage}
          fallbackImage="/images/AboutUs.jpg"
          title={localizedField(data ?? {}, 'heroTitle', locale) || t('heroTitle')}
          subtitle={localizedField(data ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
        />
        {/* Getting There + Map side by side */}
        <section className="py-16">
          <Container>
            <div className="grid items-start gap-8 lg:grid-cols-2">
              <div>
                <SectionHeading title={t('gettingThereTitle')} />
                {gettingThere && gettingThere.length > 0 && (
                  <RichText value={gettingThere} className="text-navy-700" />
                )}
              </div>
              {data?.mapEmbedUrl && (
                <div className="overflow-hidden rounded-2xl">
                  <iframe
                    src={data.mapEmbedUrl}
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps — North Hatley"
                  />
                </div>
              )}
            </div>
          </Container>
        </section>
        <VisitSection title={t('whereToStayTitle')} content={whereToStay} variant="dark">
          {showLodging && <LodgingGrid items={lodging} />}
        </VisitSection>
        <VisitSection title={t('whereToEatTitle')} content={whereToEat}>
          {showDining && <DiningGrid items={dining} />}
        </VisitSection>
        <VisitSection title={t('whereToShopTitle')} content={whereToShop} variant="dark">
          {showShopping && <ShoppingGrid items={shopping} />}
        </VisitSection>
        <VisitSection title={t('thingsToDoTitle')} content={thingsToDo}>
          {showActivities && <ActivityGrid items={activities} />}
        </VisitSection>
      </main>
      <Footer />
    </div>
  )
}
