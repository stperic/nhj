import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { ArtistSlider } from '@/components/program/artist-slider'
import { ProgramGrid } from '@/components/program/program-grid'
import { RichText } from '@/components/shared/rich-text'
import { getProgramPageData } from '@/sanity/fetchers'
import { groupEventsByDay, groupDaysIntoColumns, extractUniqueArtists } from '@/lib/group-events'
import { createMetadata } from '@/lib/metadata'
import { localizedField } from '@/lib/localize'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Programmation' : 'Program',
    description:
      locale === 'fr'
        ? 'Découvrez les artistes et l\u2019horaire complet du Festival de Jazz de North Hatley, du 6 au 9 août 2026.'
        : 'Discover the artists and full schedule of the North Hatley Jazz Festival, August 6\u20139, 2026.',
    path: '/program',
    locale,
  })
}

export default async function ProgramPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('program')
  const { events, programPage } = await getProgramPageData()

  const edition = programPage?.edition
  const hasEdition = !!edition
  const aboutContent = locale === 'fr' ? edition?.about_fr : edition?.about_en
  const days = groupEventsByDay(events)
  const maxColumns = programPage?.maxColumns ?? 4
  const mergeThreshold = programPage?.mergeThreshold ?? 3
  const columns = groupDaysIntoColumns(days, mergeThreshold)
  const artists = extractUniqueArtists(events)

  return (
    <div className="bg-surface">
      <Header />
      <main>
        <PageHero
          heroImage={programPage?.heroImage}
          fallbackImage="/images/Programme.jpg"
          title={localizedField(programPage ?? {}, 'heroTitle', locale) || t('heroTitle')}
          subtitle={localizedField(programPage ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
        />
        <Container>
          {aboutContent && (
            <section className="py-12">
              <RichText value={aboutContent} className="mx-auto max-w-3xl text-center text-primary-700" />
            </section>
          )}
          {hasEdition && events.length > 0 && (
            <>
              <ArtistSlider artists={artists} />
              <ProgramGrid columns={columns} maxColumns={maxColumns} testDateTime={programPage?.testDateTime} />
            </>
          )}
          <div className="border-t border-primary-200 py-12 text-center">
            <Link
              href={`/${locale}/program/archives`}
              className="inline-flex items-center gap-2 rounded-full border-2 border-accent-400 px-6 py-3 font-medium text-accent-700 transition-colors hover:bg-accent-50"
            >
              {t('previousEditions')}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  )
}
