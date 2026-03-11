import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { ArchivesIndex } from '@/components/archives/archives-index'
import { getArchivedEditions, getArchivesPageData } from '@/sanity/fetchers'
import { localizedField } from '@/lib/localize'
import { createMetadata } from '@/lib/metadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const loc = locale as 'en' | 'fr'
  const pageData = await getArchivesPageData()
  const title = localizedField(pageData, 'heroTitle', loc)
    || (loc === 'fr' ? 'Éditions précédentes' : 'Previous Editions')
  const description = loc === 'fr'
    ? 'Revivez les moments forts des éditions précédentes du Festival de Jazz de North Hatley.'
    : 'Relive the highlights of past editions of the North Hatley Jazz Festival.'

  return createMetadata({
    title,
    description,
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
  const loc = locale as 'en' | 'fr'
  const t = await getTranslations('archives')
  const [pageData, editions] = await Promise.all([
    getArchivesPageData(),
    getArchivedEditions(),
  ])

  const title = localizedField(pageData, 'heroTitle', loc) || t('heroTitle')
  const subtitle = localizedField(pageData, 'heroSubtitle', loc) || t('heroSubtitle')

  return (
    <>
      <PageHero
        heroImage={pageData?.heroImage}
        heroImageAlign={pageData?.heroImageAlign}
        title={title}
        subtitle={subtitle}
      />
      <Container className="py-16">
        {editions.length > 0 ? (
          <ArchivesIndex editions={editions} locale={loc} />
        ) : (
          <p className="text-center text-primary-500">{t('noArchives')}</p>
        )}
      </Container>
    </>
  )
}
