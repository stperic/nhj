import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/section-heading'
import { NewsCard } from '@/components/shared/news-card'
import type { NewsArticle } from '@/types/sanity'

interface LatestNewsProps {
  articles: NewsArticle[]
  titleOverride?: string
}

export async function LatestNews({ articles, titleOverride }: LatestNewsProps) {
  const t = await getTranslations('sections')
  const tBtn = await getTranslations('buttons')

  if (!articles || articles.length === 0) return null

  const displayArticles = articles.slice(0, 3)
  const hasFeatured = displayArticles.some((a) => a.featured)

  return (
    <section className="py-10 md:py-14" aria-labelledby="latest-news-heading">
      <Container>
        <SectionHeading title={titleOverride || t('latestNews')} />

        {hasFeatured ? (
          <div className="space-y-6">
            {displayArticles.filter((a) => a.featured).map((article) => (
              <NewsCard key={article._id} article={article} featured />
            ))}
            {displayArticles.filter((a) => !a.featured).length > 0 && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {displayArticles.filter((a) => !a.featured).map((article) => (
                  <NewsCard key={article._id} article={article} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayArticles.map((article) => (
              <NewsCard key={article._id} article={article} />
            ))}
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <Button href="/news" variant="secondary">
            {tBtn('seeAll')}
          </Button>
        </div>
      </Container>
    </section>
  )
}
