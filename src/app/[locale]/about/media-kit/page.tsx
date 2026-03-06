import { getLocale, getTranslations } from 'next-intl/server'
import { PageHero } from '@/components/shared/page-hero'
import { MediaPress } from '@/components/about/media-press'
import { MediaKitLink } from '@/components/about/media-kit-link'
import { createMetadata } from '@/lib/metadata'
import { getMediaKitPageData } from '@/sanity/fetchers'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Kit média' : 'Media Kit',
    description:
      locale === 'fr'
        ? 'Ressources presse et informations médias du Festival de Jazz de North Hatley.'
        : 'Press resources and media information for the North Hatley Jazz Festival.',
    path: '/about/media-kit',
    locale,
  })
}

export default async function MediaKitPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('mediaKit')
  const data = await getMediaKitPageData()

  const pressContent = localizedContent<PortableTextBlock[]>(data, 'press', locale)
  const mediaKitDesc = localizedContent<PortableTextBlock[]>(data, 'mediaKitDescription', locale)

  return (
    <>
      <PageHero
        heroImage={data?.heroImage}
        heroImageAlign={data?.heroImageAlign}
        title={localizedField(data ?? {}, 'heroTitle', locale) || t('heroTitle')}
        subtitle={localizedField(data ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
      />
      <MediaPress content={pressContent} />
      <MediaKitLink content={mediaKitDesc} url={data?.mediaKitUrl} />
    </>
  )
}
