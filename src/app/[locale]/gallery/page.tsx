import { getLocale, getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { GalleryGrid } from '@/components/gallery/gallery-grid'
import { getGalleryData } from '@/sanity/fetchers'
import { createMetadata } from '@/lib/metadata'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Galerie' : 'Gallery',
    description:
      locale === 'fr'
        ? 'Galerie photo du Festival de Jazz de North Hatley. Revivez les moments forts des éditions passées.'
        : 'Photo gallery from the North Hatley Jazz Festival. Relive the highlights from past editions.',
    path: '/gallery',
    locale,
  })
}

export default async function GalleryPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('gallery')
  const editions = await getGalleryData()

  return (
    <>
      <PageHero
        title={t('heroTitle')}
        subtitle={t('heroSubtitle')}
      />
      <Container className="py-16">
        {editions.length > 0 ? (
          <GalleryGrid editions={editions} locale={locale} />
        ) : (
          <p className="text-center text-primary-500">{t('noPhotos')}</p>
        )}
      </Container>
    </>
  )
}
