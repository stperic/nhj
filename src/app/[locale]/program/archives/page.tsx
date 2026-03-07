import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { ArchivesIndex } from '@/components/archives/archives-index'
import { getArchivedEditions } from '@/sanity/fetchers'
import { createMetadata } from '@/lib/metadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const isFr = locale === 'fr'

  return createMetadata({
    title: isFr ? '\u00c9ditions pr\u00e9c\u00e9dentes' : 'Previous Editions',
    description: isFr
      ? 'Revivez les moments forts des \u00e9ditions pr\u00e9c\u00e9dentes du Festival de Jazz de North Hatley.'
      : 'Relive the highlights of past editions of the North Hatley Jazz Festival.',
    path: '/program/archives',
    locale,
  })
}

export default async function ArchivesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations('archives')
  const editions = await getArchivedEditions()

  return (
    <>
      <PageHero
        title={t('heroTitle')}
        subtitle={t('heroSubtitle')}
      />
      <Container className="py-16">
        {editions.length > 0 ? (
          <ArchivesIndex editions={editions} locale={locale as 'en' | 'fr'} />
        ) : (
          <p className="text-center text-primary-500">{t('noArchives')}</p>
        )}
      </Container>
    </>
  )
}
