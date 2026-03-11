import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { ArtistSlider } from '@/components/program/artist-slider'
import { ProgramGrid } from '@/components/program/program-grid'
import { VenuesSection } from '@/components/program/venues-section'
import { FaqsSection } from '@/components/program/faqs-section'
import { ArchivesIndex } from '@/components/archives/archives-index'
import { RichText } from '@/components/shared/rich-text'
import { getProgramPageData, getArchivesPageData, getTimezone } from '@/sanity/fetchers'
import { groupEventsByDay, groupDaysIntoColumns, extractUniqueArtists } from '@/lib/group-events'
import { createMetadata } from '@/lib/metadata'
import { localizedField } from '@/lib/localize'
import type { Venue, FaqItem, ProgramColumn } from '@/types/sanity'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Programmation' : 'Program',
    description:
      locale === 'fr'
        ? 'Découvrez les artistes et l\u2019horaire complet du Festival de Jazz de North Hatley.'
        : 'Discover the artists and full schedule of the North Hatley Jazz Festival.',
    path: '/program',
    locale,
  })
}

const DEFAULT_SECTIONS = ['artists', 'program']

function renderSection(
  key: string,
  {
    artists,
    columns,
    maxColumns,
    testDateTime,
    timezone,
    venues,
    faqs,
  }: {
    artists: ReturnType<typeof extractUniqueArtists>
    columns: ProgramColumn[]
    maxColumns: number
    testDateTime?: string
    timezone: string
    venues: Venue[]
    faqs: FaqItem[]
  },
) {
  switch (key) {
    case 'artists':
      return artists.length > 0 ? <ArtistSlider key={key} artists={artists} /> : null
    case 'program':
      return columns.length > 0 ? (
        <ProgramGrid key={key} columns={columns} maxColumns={maxColumns} testDateTime={testDateTime} timezone={timezone} />
      ) : null
    case 'venues':
      return <VenuesSection key={key} venues={venues} />
    case 'faqs':
      return <FaqsSection key={key} faqs={faqs} />
    default:
      return null
  }
}

export default async function ProgramPage({ searchParams }: { searchParams: Promise<{ preview?: string }> }) {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('program')
  const [{ events, programPage, venues, faqs, archivedEditions }, archivesPage, timezone, resolvedParams] = await Promise.all([
    getProgramPageData(),
    getArchivesPageData(),
    getTimezone(),
    searchParams,
  ])

  const edition = programPage?.edition
  const previewToken = resolvedParams.preview
  const isLive = edition?.live === true || (!!previewToken && previewToken === String(edition?.year))
  const aboutContent = locale === 'fr' ? edition?.about_fr : edition?.about_en
  const days = groupEventsByDay(events, timezone)
  const maxColumns = programPage?.maxColumns ?? 4
  const columns = groupDaysIntoColumns(days, maxColumns)
  const artists = extractUniqueArtists(events)

  const previousEditionsDisplay = programPage?.previousEditionsDisplay ?? 'button'
  const previousEditionsTitle = localizedField(archivesPage, 'heroTitle', locale) || t('previousEditions')
  const previousEditionsButton = localizedField(archivesPage, 'buttonLabel', locale) || previousEditionsTitle

  const sectionKeys = programPage?.sections?.length
    ? programPage.sections.map((s) => s.key)
    : DEFAULT_SECTIONS

  return (
    <>
      <PageHero
        heroImage={programPage?.heroImage}
        heroImageAlign={programPage?.heroImageAlign}
        title={localizedField(programPage ?? {}, 'heroTitle', locale) || t('heroTitle')}
        subtitle={localizedField(programPage ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
      />
      <Container>
          {aboutContent && (
            <section className="py-12">
              <RichText value={aboutContent} className="mx-auto max-w-3xl text-center text-primary-700" />
            </section>
          )}
          {isLive &&
            sectionKeys.map((key) =>
              renderSection(key, { artists, columns, maxColumns, testDateTime: programPage?.testDateTime, timezone, venues, faqs })
            )}
          {previousEditionsDisplay !== 'hidden' && archivedEditions.length > 0 && (
            <div className="border-t border-primary-200 py-12">
              {previousEditionsDisplay === 'list' ? (
                <>
                  <h2 className="mb-8 text-center font-heading text-2xl text-primary-800 md:text-3xl">
                    {previousEditionsTitle}
                  </h2>
                  <div className="mx-auto max-w-2xl">
                    <ArchivesIndex editions={archivedEditions} locale={locale} fromProgram />
                  </div>
                </>
              ) : (
                <div className="text-center">
                  <Link
                    href={`/${locale}/program/archives`}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-accent-400 px-6 py-3 font-medium text-accent-700 transition-colors hover:bg-accent-50"
                  >
                    {previousEditionsButton}
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
              )}
            </div>
          )}
      </Container>
    </>
  )
}
