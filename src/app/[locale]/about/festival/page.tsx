import { getLocale, getTranslations } from 'next-intl/server'
import { PageHero } from '@/components/shared/page-hero'
import { FestivalMission } from '@/components/about/festival-mission'
import { FestivalStory } from '@/components/about/festival-story'
import { ImageGallery } from '@/components/shared/image-gallery'
import { createMetadata } from '@/lib/metadata'
import { getFestivalPageData } from '@/sanity/fetchers'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'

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

  const missionContent = localizedContent<PortableTextBlock[]>(data, 'mission', locale)
  const storyContent = localizedContent<PortableTextBlock[]>(data, 'story', locale)

  return (
    <>
      <PageHero
        heroImage={data?.heroImage}
        heroImageAlign={data?.heroImageAlign}
        title={localizedField(data ?? {}, 'heroTitle', locale) || t('heroTitle')}
        subtitle={localizedField(data ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
      />
      <FestivalMission content={missionContent} />
      <FestivalStory content={storyContent} image={data?.storyImage} />
      <ImageGallery images={data?.bottomImages} />
    </>
  )
}
