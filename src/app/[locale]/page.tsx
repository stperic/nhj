import { getHomepageData, getGetInvolvedPageData, getShowcaseNews } from '@/sanity/fetchers'
import { getLocale } from 'next-intl/server'
import { HeroCarousel } from '@/components/homepage/hero-carousel'
import { CountdownBar } from '@/components/homepage/countdown-bar'
import { FeaturedEvents } from '@/components/homepage/featured-events'
import { AboutSnippet } from '@/components/homepage/about-snippet'
import { LatestNews } from '@/components/homepage/latest-news'
import { InvolvementCards } from '@/components/shared/involvement-cards'
import { MediaHighlight } from '@/components/homepage/media-highlight'
import { PartnerShowcase } from '@/components/shared/partner-showcase'
import { NewsletterSignup } from '@/components/homepage/newsletter-signup'
import { NewsShowcase } from '@/components/homepage/news-showcase'
import { ArtistSlider } from '@/components/program/artist-slider'
import { BookedArtists } from '@/components/homepage/booked-artists'
import { ProgramCta } from '@/components/homepage/program-cta'
import { groupEventsByDay, extractUniqueArtists } from '@/lib/group-events'
import { localizedField } from '@/lib/localize'
import { createMetadata } from '@/lib/metadata'
import { getFestivalJsonLd, getOrganizationJsonLd } from '@/lib/structured-data'
import type { PortableTextBlock } from '@portabletext/types'
import type { HomepageData, GetInvolvedPageData, NewsArticle, HomepageSection } from '@/types/sanity'

const DEFAULT_SECTIONS = [
  'showcaseNews',
  'latestNews',
  'countdown',
  'artists',
  'program',
  'featuredEvents',
  'about',
  'partners',
  'getInvolved',
  'mediaHighlight',
  'newsletter',
]

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  const meta = createMetadata({
    title: locale === 'fr' ? 'Festival de Jazz de North Hatley' : 'North Hatley Jazz Festival',
    description:
      locale === 'fr'
        ? 'Festival de jazz annuel à North Hatley, Québec. Concerts, artistes et ambiance unique au bord du lac Massawippi.'
        : 'Annual jazz festival in North Hatley, Quebec. Concerts, artists, and a unique atmosphere on the shores of Lake Massawippi.',
    locale,
  })
  return {
    ...meta,
    title: {
      absolute: locale === 'fr' ? 'Festival de Jazz de North Hatley' : 'North Hatley Jazz Festival',
    },
  }
}

const DEFAULT_TZ = 'America/Montreal'

function renderSection(
  key: string,
  data: HomepageData,
  locale: 'en' | 'fr',
  getInvolvedData: GetInvolvedPageData | null,
  showcaseArticles: NewsArticle[],
  aboutContent: PortableTextBlock[] | null | undefined,
  sectionConfig?: HomepageSection,
) {
  const tz = data.siteSettings?.timezone || DEFAULT_TZ
  const titleOverride = locale === 'fr' ? sectionConfig?.title_fr : sectionConfig?.title_en
  const subtitleOverride = locale === 'fr' ? sectionConfig?.subtitle_fr : sectionConfig?.subtitle_en

  switch (key) {
    case 'showcaseNews':
      return showcaseArticles.length > 0 ? (
        <NewsShowcase key={key} articles={showcaseArticles} titleOverride={titleOverride} />
      ) : null
    case 'latestNews':
      return data.latestNews.length > 0 ? (
        <LatestNews key={key} articles={data.latestNews} titleOverride={titleOverride} />
      ) : null
    case 'countdown':
      return data.edition ? (
        <CountdownBar
          key={key}
          startDate={data.edition.startDate}
          endDate={data.edition.endDate}
          testDateTime={data.testDateTime}
          events={data.allEvents}
          timezone={tz}
        />
      ) : null
    case 'bookedArtists': {
      if (!data.edition?.year || data.bookedArtists.length === 0) return null
      return <BookedArtists key={key} artists={data.bookedArtists} year={data.edition.year} titleOverride={titleOverride} subtitleOverride={subtitleOverride} />
    }
    case 'artists': {
      if (!data.editionId || !data.edition?.live) return null
      const uniqueArtists = extractUniqueArtists(data.allEvents)
      return uniqueArtists.length > 0 ? (
        <ArtistSlider key={key} artists={uniqueArtists} titleOverride={titleOverride} />
      ) : null
    }
    case 'program': {
      if (!data.editionId || !data.edition?.live) return null
      const programDays = groupEventsByDay(data.allEvents, tz)
      return programDays.length > 0 ? (
        <ProgramCta key={key} days={programDays} titleOverride={titleOverride} />
      ) : null
    }
    case 'featuredEvents':
      if (!data.edition?.live) return null
      return data.featuredEvents.length > 0 ? (
        <FeaturedEvents key={key} events={data.featuredEvents} titleOverride={titleOverride} />
      ) : null
    case 'about':
      return aboutContent ? (
        <AboutSnippet key={key} content={aboutContent} locale={locale} titleOverride={titleOverride} />
      ) : null
    case 'partners': {
      const partnerDescription = getInvolvedData
        ? localizedField(getInvolvedData, 'partnerDescription', locale)
        : undefined
      return (
        <PartnerShowcase
          key={key}
          partners={data.partners}
          titleOverride={titleOverride}
          description={partnerDescription || undefined}
        />
      )
    }
    case 'getInvolved':
      return (
        <InvolvementCards key={key} data={getInvolvedData} locale={locale} titleOverride={titleOverride} cardSizes={sectionConfig} />
      )
    case 'mediaHighlight':
      return data.edition?.galleryImages?.[0] ? (
        <MediaHighlight key={key} image={data.edition.galleryImages[0]} />
      ) : null
    case 'newsletter': {
      const subscribeUrl = locale === 'fr'
        ? data.siteSettings?.subscribeUrl_fr
        : data.siteSettings?.subscribeUrl_en
      return <NewsletterSignup key={key} subscribeUrl={subscribeUrl} titleOverride={titleOverride} subtitleOverride={subtitleOverride} />
    }
    default:
      return null
  }
}

function SectionDivider({ bg }: { bg: 'bg-surface' | 'bg-surface-dark' }) {
  return (
    <div className={`flex justify-center py-4 ${bg}`}>
      <div className="h-0.5 w-20 rounded-full bg-accent-500/60" />
    </div>
  )
}

export default async function HomePage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const [data, getInvolvedData, showcaseArticles] = await Promise.all([
    getHomepageData(),
    getGetInvolvedPageData(),
    getShowcaseNews(),
  ])

  const aboutContent =
    locale === 'fr'
      ? data.edition?.about_fr
      : data.edition?.about_en

  const sectionConfigs = data.siteSettings?.homepageSections
  const sections = sectionConfigs?.length
    ? sectionConfigs
    : DEFAULT_SECTIONS.map((key) => ({ _key: key, key }))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFestivalJsonLd(locale, {
            startDate: data.edition?.startDate,
            endDate: data.edition?.endDate,
          })),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getOrganizationJsonLd()),
        }}
      />
        <HeroCarousel
          slides={data.siteSettings?.heroSlides}
          buttons={data.siteSettings?.heroButtons}
          autoplay={data.siteSettings?.heroAutoplay}
          transitionInterval={data.siteSettings?.heroTransitionInterval}
          defaultHeading_en={data.siteSettings?.heroDefaultHeading_en}
          defaultHeading_fr={data.siteSettings?.heroDefaultHeading_fr}
          defaultSubheading_en={data.siteSettings?.heroDefaultSubheading_en}
          defaultSubheading_fr={data.siteSettings?.heroDefaultSubheading_fr}
        />
        {sections.reduce<{ elements: React.ReactNode[]; visibleIndex: number }>(
          (acc, section) => {
            const content = renderSection(section.key, data, locale, getInvolvedData, showcaseArticles, aboutContent, section as HomepageSection)
            if (content) {
              const isEven = acc.visibleIndex % 2 === 0
              if (acc.visibleIndex > 0) {
                acc.elements.push(
                  <SectionDivider key={`divider-${section.key}`} bg={isEven ? 'bg-surface' : 'bg-surface-dark'} />
                )
              }
              acc.elements.push(
                <div
                  key={section.key}
                  className={isEven ? 'bg-surface' : 'bg-surface-dark'}
                >
                  {content}
                </div>
              )
              acc.visibleIndex++
            }
            return acc
          },
          { elements: [], visibleIndex: 0 }
        ).elements}
    </>
  )
}
