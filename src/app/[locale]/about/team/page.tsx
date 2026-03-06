import { getLocale, getTranslations } from 'next-intl/server'
import { PageHero } from '@/components/shared/page-hero'
import { TeamJoin } from '@/components/about/team-join'
import { TeamBoard } from '@/components/about/team-board'
import { TeamFounders } from '@/components/about/team-founders'
import { ImageGallery } from '@/components/shared/image-gallery'
import { createMetadata } from '@/lib/metadata'
import { getTeamPageData } from '@/sanity/fetchers'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Notre équipe' : 'Our Team',
    description:
      locale === 'fr'
        ? 'Rencontrez l\u2019équipe passionnée derrière le Festival de Jazz de North Hatley.'
        : 'Meet the passionate team behind the North Hatley Jazz Festival.',
    path: '/about/team',
    locale,
  })
}

export default async function TeamPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('team')
  const data = await getTeamPageData()

  const joinContent = localizedContent<PortableTextBlock[]>(data, 'joinAdventure', locale)
  const foundersContent = localizedContent<PortableTextBlock[]>(data, 'founders', locale)

  return (
    <>
      <PageHero
        heroImage={data?.heroImage}
        heroImageAlign={data?.heroImageAlign}
        title={localizedField(data ?? {}, 'heroTitle', locale) || t('heroTitle')}
        subtitle={localizedField(data ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
      />
      <TeamJoin content={joinContent} />
      <TeamBoard members={data?.boardMembers} />
      <TeamFounders content={foundersContent} />
      <ImageGallery images={data?.bottomImages} />
    </>
  )
}
