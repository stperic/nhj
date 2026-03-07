import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { GalleryGrid } from '@/components/gallery/gallery-grid'
import { getGalleryPageData } from '@/sanity/fetchers'
import { localizedField } from '@/lib/localize'
import { createMetadata } from '@/lib/metadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const isFr = locale === 'fr'

  return createMetadata({
    title: isFr ? 'Galerie' : 'Gallery',
    description: isFr
      ? 'Galerie photo du Festival de Jazz de North Hatley. Revivez les moments forts des \u00e9ditions pass\u00e9es.'
      : 'Photo gallery from the North Hatley Jazz Festival. Relive the highlights from past editions.',
    path: '/gallery',
    locale,
  })
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const loc = locale as 'en' | 'fr'
  const t = await getTranslations('gallery')
  const pageData = await getGalleryPageData()

  const heroTitle = (pageData && localizedField(pageData, 'heroTitle', loc)) || t('heroTitle')
  const heroSubtitle = (pageData && localizedField(pageData, 'heroSubtitle', loc)) || t('heroSubtitle')

  return (
    <>
      <PageHero
        title={heroTitle}
        subtitle={heroSubtitle}
        heroImage={pageData?.heroImage}
        heroImageAlign={pageData?.heroImageAlign}
      />
      <Container className="py-16">
        {pageData?.images && pageData.images.length > 0 ? (
          <GalleryGrid photos={pageData.images} locale={loc} />
        ) : (
          <p className="text-center text-primary-500">{t('noPhotos')}</p>
        )}
      </Container>
    </>
  )
}
