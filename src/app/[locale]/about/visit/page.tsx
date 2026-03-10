import { getLocale, getTranslations } from 'next-intl/server'
import { PageHero } from '@/components/shared/page-hero'
import { VisitSection } from '@/components/about/visit-section'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { RichText } from '@/components/shared/rich-text'
import { LodgingGrid, DiningGrid, ShoppingGrid, ActivityGrid } from '@/components/about/visit-listings'
import { createMetadata } from '@/lib/metadata'
import { getVisitPageData } from '@/sanity/fetchers'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'
import type { VisitPageSection, Lodging, Dining, Shopping, Activity } from '@/types/sanity'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Planifier votre visite' : 'Plan Your Visit',
    description:
      locale === 'fr'
        ? 'Tout ce que vous devez savoir pour profiter du Festival de Jazz de North Hatley.'
        : 'Everything you need to know to enjoy the North Hatley Jazz Festival.',
    path: '/about/visit',
    locale,
  })
}

const DEFAULT_SECTIONS = ['gettingThere', 'whereToStay', 'whereToEat', 'whereToShop', 'thingsToDo']

const TITLE_KEYS: Record<string, string> = {
  gettingThere: 'gettingThereTitle',
  whereToStay: 'whereToStayTitle',
  whereToEat: 'whereToEatTitle',
  whereToShop: 'whereToShopTitle',
  thingsToDo: 'thingsToDoTitle',
  announcement: 'announcementTitle',
}

// Map section keys to listing components
const LISTING_MAP: Record<string, string> = {
  whereToStay: 'lodging',
  whereToEat: 'dining',
  whereToShop: 'shopping',
  thingsToDo: 'activities',
}

/** Get section content from the inline content_en/content_fr fields. */
function getSectionContent(
  section: VisitPageSection,
  locale: 'en' | 'fr',
): PortableTextBlock[] | undefined {
  return localizedContent<PortableTextBlock[]>(section, 'content', locale)
}

export default async function VisitPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('visit')
  const { visitPage: data, lodging, dining, shopping, activities } = await getVisitPageData()

  const listings: Record<string, Lodging[] | Dining[] | Shopping[] | Activity[]> = {
    lodging,
    dining,
    shopping,
    activities,
  }

  const sectionConfigs = data?.visitPageSections
  const sections: VisitPageSection[] = sectionConfigs?.length
    ? sectionConfigs
    : DEFAULT_SECTIONS.map((key) => ({ _key: key, key }))

  // Alternating variant: track visible index for dark/light
  let visibleIndex = 0

  return (
    <>
      <PageHero
        heroImage={data?.heroImage}
        heroImageAlign={data?.heroImageAlign}
        title={localizedField(data ?? {}, 'heroTitle', locale) || t('heroTitle')}
        subtitle={localizedField(data ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
      />
      {sections.map((section) => {
        const titleKey = TITLE_KEYS[section.key]
        if (!titleKey) return null

        const titleOverride = locale === 'fr' ? section.title_fr : section.title_en
        const title = titleOverride || t(titleKey)
        const content = getSectionContent(section, locale)

        // Determine if listings should show
        const listingType = LISTING_MAP[section.key]
        const showListings = section.showListings !== false
        const listingItems = listingType ? listings[listingType] : undefined

        // Getting There has special layout with map
        if (section.key === 'gettingThere') {
          const variant = visibleIndex % 2 === 0 ? 'light' : 'dark'
          visibleIndex++
          return (
            <section
              key={section._key}
              className={variant === 'dark' ? 'bg-primary-800 py-16 text-white' : 'py-16'}
            >
              <Container>
                <div className="grid items-start gap-8 lg:grid-cols-2">
                  <div>
                    <SectionHeading
                      title={title}
                      className={variant === 'dark' ? '[&_h2]:text-accent-400' : undefined}
                    />
                    {content && content.length > 0 && (
                      <RichText
                        value={content}
                        className={variant === 'dark' ? 'text-white/90' : 'text-primary-700'}
                      />
                    )}
                  </div>
                  {data?.mapEmbedUrl && (
                    <div className="overflow-hidden rounded-2xl">
                      <iframe
                        src={data.mapEmbedUrl}
                        width="100%"
                        height="350"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Maps — North Hatley"
                      />
                    </div>
                  )}
                </div>
              </Container>
            </section>
          )
        }

        // Announcement section — special layout with icon and optional CTA button
        if (section.key === 'announcement') {
          if (!content || content.length === 0) return null
          const buttonLabel = localizedField(section, 'buttonLabel', locale)
          const rawUrl = section.buttonUrl
          // Prepend locale for relative paths (e.g. "/contact" → "/fr/contact")
          const buttonUrl = rawUrl?.startsWith('/') ? `/${locale}${rawUrl}` : rawUrl
          // Announcement is always light — force next section to be dark
          if (visibleIndex % 2 === 0) visibleIndex++
          return (
            <section
              key={section._key}
              className="bg-accent-500/10 border-y border-accent-500/20 py-12"
            >
              <Container>
                <div className="mx-auto max-w-3xl text-center">
                  <div className="mb-4 flex justify-center">
                    <svg
                      className="h-10 w-10 text-accent-600"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                  </div>
                  {title && (
                    <h2 className="mb-4 font-heading text-2xl text-primary-800 md:text-3xl">
                      {title}
                    </h2>
                  )}
                  <div className="prose-like mx-auto max-w-2xl text-primary-700">
                    <RichText value={content} />
                  </div>
                  {buttonLabel && buttonUrl && (
                    <div className="mt-6">
                      <a
                        href={buttonUrl}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
                      >
                        {buttonLabel}
                      </a>
                    </div>
                  )}
                </div>
              </Container>
            </section>
          )
        }

        // Skip sections that have no content and no listings
        const hasContent = (content && content.length > 0) || (showListings && listingItems && listingItems.length > 0)
        if (!hasContent) return null

        const variant = visibleIndex % 2 === 0 ? 'light' : 'dark'
        visibleIndex++

        return (
          <VisitSection
            key={section._key}
            title={title}
            content={content}
            variant={variant}
          >
            {showListings && listingType === 'lodging' && <LodgingGrid items={lodging} />}
            {showListings && listingType === 'dining' && <DiningGrid items={dining} />}
            {showListings && listingType === 'shopping' && <ShoppingGrid items={shopping} />}
            {showListings && listingType === 'activities' && <ActivityGrid items={activities} />}
          </VisitSection>
        )
      })}
    </>
  )
}
