import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { ArchiveDaySchedule } from '@/components/archives/archive-day-schedule'
import { ArchiveYearNav } from '@/components/archives/archive-year-nav'
import { getArchiveEditionData } from '@/sanity/fetchers'
import { createMetadata } from '@/lib/metadata'

interface Props {
  params: Promise<{ locale: string; year: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale, year } = await params
  const isFr = locale === 'fr'

  return createMetadata({
    title: isFr
      ? `\u00c9dition ${year} \u2014 Programmation`
      : `${year} Edition \u2014 Program`,
    description: isFr
      ? `Programmation compl\u00e8te de l'\u00e9dition ${year} du Festival de Jazz de North Hatley.`
      : `Full program for the ${year} edition of the North Hatley Jazz Festival.`,
    path: `/program/archives/${year}`,
    locale,
  })
}

export default async function ArchiveYearPage({ params }: Props) {
  const { locale, year: yearStr } = await params
  const year = parseInt(yearStr, 10)
  const { edition, events } = await getArchiveEditionData(year)

  if (!edition) notFound()

  const t = await getTranslations('archives')

  return (
    <>
      <PageHero title={t('editionTitle', { year })} />
      <Container className="py-16">
        <ArchiveYearNav />
        <ArchiveDaySchedule events={events} locale={locale as 'en' | 'fr'} />
        <div className="mt-12">
          <ArchiveYearNav />
        </div>
      </Container>
    </>
  )
}
