import { getLocale, getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { NewsList } from '@/components/news/news-list'
import { getAllNewsArticles, getNewsPageData } from '@/sanity/fetchers'
import { createMetadata } from '@/lib/metadata'
import { localizedField } from '@/lib/localize'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Nouvelles' : 'News',
    description:
      locale === 'fr'
        ? 'Les dernières nouvelles du Festival de Jazz de North Hatley.'
        : 'The latest news from the North Hatley Jazz Festival.',
    path: '/news',
    locale,
  })
}

export default async function NewsPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('news')
  const [articles, newsPageData] = await Promise.all([
    getAllNewsArticles(),
    getNewsPageData(),
  ])

  return (
    <>
      <PageHero
        heroImage={newsPageData?.heroImage}
        heroImageAlign={newsPageData?.heroImageAlign}
        title={localizedField(newsPageData ?? {}, 'heroTitle', locale) || t('heroTitle')}
        subtitle={localizedField(newsPageData ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
      />
      <Container className="py-16">
        {articles.length > 0 ? (
          <NewsList articles={articles} />
        ) : (
          <p className="text-center text-primary-500">{t('noArticles')}</p>
        )}
      </Container>
    </>
  )
}
