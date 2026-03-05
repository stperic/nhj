import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/section-heading'
import { NewsCard } from '@/components/shared/news-card'
import { cn } from '@/lib/utils'
import type { NewsArticle } from '@/types/sanity'

interface LatestNewsProps {
  articles: NewsArticle[]
  locale: string
}

export async function LatestNews({ articles, locale }: LatestNewsProps) {
  const t = await getTranslations('sections')
  const tBtn = await getTranslations('buttons')

  if (!articles || articles.length === 0) return null

  // Show at most 3 articles
  const displayArticles = articles.slice(0, 3)

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-cream-dark" aria-labelledby="latest-news-heading">
      <Container>
        <SectionHeading
          title={t('latestNews')}
        />

        <div className={cn(
          'grid grid-cols-1 gap-6 sm:grid-cols-2',
          displayArticles.length >= 3 ? 'lg:grid-cols-3' : 'lg:max-w-3xl lg:mx-auto'
        )}>
          {displayArticles.map((article) => (
            <NewsCard key={article._id} article={article} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/news" variant="secondary">
            {tBtn('seeAll')}
          </Button>
        </div>
      </Container>
    </section>
  )
}
