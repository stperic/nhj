import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { ArchivesIndex } from '@/components/archives/archives-index'
import { getAllEditionYears, getEditionArchive } from '@/data/editions'
import { createMetadata } from '@/lib/metadata'
import type { EditionArchive } from '@/types/edition-archive'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Éditions précédentes' : 'Previous Editions',
    description:
      locale === 'fr'
        ? 'Revivez les moments forts des éditions précédentes du Festival de Jazz de North Hatley.'
        : 'Relive the highlights of past editions of the North Hatley Jazz Festival.',
    path: '/program/archives',
    locale,
  })
}

export default async function ArchivesPage() {
  const t = await getTranslations('archives')

  const years = getAllEditionYears()
  const editions: EditionArchive[] = []
  for (const year of years) {
    const edition = await getEditionArchive(year)
    if (edition) editions.push(edition)
  }

  return (
    <div className="mx-auto max-w-7xl bg-cream">
      <Header />
      <main>
        <PageHero
          fallbackImage="/images/Programme.jpg"
          title={t('heroTitle')}
          subtitle={t('heroSubtitle')}
        />
        <Container className="py-16">
          <ArchivesIndex editions={editions} />
        </Container>
      </main>
      <Footer />
    </div>
  )
}
