import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { PageHero } from '@/components/shared/page-hero'
import { TeamJoin } from '@/components/about/team-join'
import { TeamBoard } from '@/components/about/team-board'
import { TeamFounders } from '@/components/about/team-founders'
import { ImageGallery } from '@/components/shared/image-gallery'
import { createMetadata } from '@/lib/metadata'
import { getTeamPageData } from '@/sanity/fetchers'
import { localizedField } from '@/lib/localize'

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

  const joinContent = locale === 'fr' ? data?.joinAdventure_fr : data?.joinAdventure_en
  const foundersContent = locale === 'fr' ? data?.founders_fr : data?.founders_en

  return (
    <div className="mx-auto max-w-7xl bg-cream">
      <Header />
      <main>
        <PageHero
          heroImage={data?.heroImage}
          fallbackImage="/images/Membres.jpg"
          title={localizedField(data ?? {}, 'heroTitle', locale) || t('heroTitle')}
          subtitle={localizedField(data ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
        />
        <TeamJoin content={joinContent} />
        <TeamBoard members={data?.boardMembers} />
        <TeamFounders content={foundersContent} />
        <ImageGallery images={data?.bottomImages} />
      </main>
      <Footer />
    </div>
  )
}
