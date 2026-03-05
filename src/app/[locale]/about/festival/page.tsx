import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { PageHero } from '@/components/shared/page-hero'
import { FestivalMission } from '@/components/about/festival-mission'
import { FestivalStory } from '@/components/about/festival-story'
import { ImageGallery } from '@/components/shared/image-gallery'
import { createMetadata } from '@/lib/metadata'
import { getFestivalPageData } from '@/sanity/fetchers'
import { localizedField } from '@/lib/localize'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Le Festival' : 'The Festival',
    description:
      locale === 'fr'
        ? 'Découvrez l\u2019histoire et la mission du Festival de Jazz de North Hatley.'
        : 'Discover the story and mission of the North Hatley Jazz Festival.',
    path: '/about/festival',
    locale,
  })
}

export default async function FestivalPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('festival')
  const data = await getFestivalPageData()

  const missionContent = locale === 'fr' ? data?.mission_fr : data?.mission_en
  const storyContent = locale === 'fr' ? data?.story_fr : data?.story_en

  return (
    <div className="mx-auto max-w-7xl bg-cream">
      <Header />
      <main>
        <PageHero
          heroImage={data?.heroImage}
          fallbackImage="/images/AboutUs.jpg"
          title={localizedField(data ?? {}, 'heroTitle', locale) || t('heroTitle')}
          subtitle={localizedField(data ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
        />
        <FestivalMission content={missionContent} />
        <FestivalStory content={storyContent} image={data?.storyImage} />
        <ImageGallery images={data?.bottomImages} />
      </main>
      <Footer />
    </div>
  )
}
