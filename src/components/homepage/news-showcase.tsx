import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { NewsCard } from '@/components/shared/news-card'
import { cn } from '@/lib/utils'
import type { NewsArticle } from '@/types/sanity'

interface NewsShowcaseProps {
  articles: NewsArticle[]
  titleOverride?: string
}

export async function NewsShowcase({ articles, titleOverride }: NewsShowcaseProps) {
  const t = await getTranslations('sections')
  const title = titleOverride || t('showcaseNews')

  if (!articles || articles.length === 0) return null

  const hasFeatured = articles.some((a) => a.featured)

  if (hasFeatured) {
    const featuredArticles = articles.filter((a) => a.featured)
    const regularArticles = articles.filter((a) => !a.featured)

    return (
      <section className="py-10 md:py-14" aria-labelledby="showcase-news-heading">
        <Container>
          <SectionHeading title={title} />
          <div className="space-y-6">
            {featuredArticles.map((article) => (
              <NewsCard key={article._id} article={article} featured />
            ))}
            {regularArticles.length > 0 && (
              <div className={cn(
                'grid grid-cols-1 gap-6 sm:grid-cols-2',
                regularArticles.length >= 3 ? 'lg:grid-cols-3' : ''
              )}>
                {regularArticles.map((article) => (
                  <NewsCard key={article._id} article={article} />
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>
    )
  }

  return (
    <section className="py-10 md:py-14" aria-labelledby="showcase-news-heading">
      <Container>
        <SectionHeading title={title} />
        <div className={cn(
          'grid grid-cols-1 gap-6 sm:grid-cols-2',
          articles.length >= 3 ? 'lg:grid-cols-3' : 'lg:max-w-3xl lg:mx-auto'
        )}>
          {articles.map((article) => (
            <NewsCard key={article._id} article={article} />
          ))}
        </div>
      </Container>
    </section>
  )
}
