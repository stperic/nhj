import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/ui/container'
import { PageHero } from '@/components/shared/page-hero'
import { NewsList } from '@/components/news/news-list'
import { getAllNewsArticles } from '@/sanity/fetchers'
import { createMetadata } from '@/lib/metadata'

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
  const t = await getTranslations('news')
  const articles = await getAllNewsArticles()

  return (
    <div className="mx-auto max-w-7xl bg-cream">
      <Header />
      <main>
        <PageHero
          fallbackImage="/images/Programme.jpg"
          title={t('heroTitle')}
          subtitle={t('heroSubtitle')}
        />
        <Container className="py-16">
          {articles.length > 0 ? (
            <NewsList articles={articles} />
          ) : (
            <p className="text-center text-navy-500">{t('noArticles')}</p>
          )}
        </Container>
      </main>
      <Footer />
    </div>
  )
}
