import { notFound } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { ArchiveDaySchedule } from '@/components/archives/archive-day-schedule'
import { ArchiveYearNav } from '@/components/archives/archive-year-nav'
import { getEditionArchive, getAllEditionYears } from '@/data/editions'
import { createMetadata } from '@/lib/metadata'

interface Props {
  params: Promise<{ year: string }>
}

export async function generateStaticParams() {
  return getAllEditionYears().map((year) => ({ year: String(year) }))
}

export async function generateMetadata({ params }: Props) {
  const { year } = await params
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title:
      locale === 'fr'
        ? `Édition ${year} — Programmation`
        : `${year} Edition — Program`,
    description:
      locale === 'fr'
        ? `Programmation complète de l'édition ${year} du Festival de Jazz de North Hatley.`
        : `Full program for the ${year} edition of the North Hatley Jazz Festival.`,
    path: `/program/archives/${year}`,
    locale,
  })
}

export default async function ArchiveYearPage({ params }: Props) {
  const { year: yearStr } = await params
  const year = parseInt(yearStr, 10)
  const edition = await getEditionArchive(year)

  if (!edition) notFound()

  const t = await getTranslations('archives')

  return (
    <div className="mx-auto max-w-7xl bg-cream">
      <Header />
      <main>
        <PageHero
          fallbackImage="/images/Programme.jpg"
          title={t('editionTitle', { year })}
        />
        <Container className="py-16">
          <ArchiveYearNav />
          <ArchiveDaySchedule days={edition.days} />
          <div className="mt-12">
            <ArchiveYearNav />
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  )
}
