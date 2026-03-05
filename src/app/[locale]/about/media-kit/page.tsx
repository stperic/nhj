import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { PageHero } from '@/components/shared/page-hero'
import { MediaPress } from '@/components/about/media-press'
import { MediaKitLink } from '@/components/about/media-kit-link'
import { createMetadata } from '@/lib/metadata'
import { getMediaKitPageData } from '@/sanity/fetchers'
import { localizedField } from '@/lib/localize'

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

  const pressContent = locale === 'fr' ? data?.press_fr : data?.press_en
  const mediaKitDesc = locale === 'fr' ? data?.mediaKitDescription_fr : data?.mediaKitDescription_en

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
        <MediaPress content={pressContent} />
        <MediaKitLink content={mediaKitDesc} url={data?.mediaKitUrl} />
      </main>
      <Footer />
    </div>
  )
}
