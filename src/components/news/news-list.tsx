'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { NewsCard } from '@/components/shared/news-card'
import type { NewsArticle } from '@/types/sanity'

const PAGE_SIZE = 6

interface NewsListProps {
  articles: NewsArticle[]
}

export function NewsList({ articles }: NewsListProps) {
  const t = useTranslations('news')
  const [shown, setShown] = useState(PAGE_SIZE)

  const visible = articles.slice(0, shown)
  const hasMore = shown < articles.length

  const featuredArticles = visible.filter((a) => a.featured)
  const regularArticles = visible.filter((a) => !a.featured)

  return (
    <>
      <div className="space-y-6">
        {featuredArticles.map((article) => (
          <NewsCard key={article._id} article={article} featured />
        ))}
        {regularArticles.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {regularArticles.map((article) => (
              <NewsCard key={article._id} article={article} />
            ))}
          </div>
        )}
      </div>
      {hasMore && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setShown((prev) => prev + PAGE_SIZE)}
            className="rounded-full border-2 border-primary-800 px-8 py-3 text-sm font-semibold text-primary-800 transition-colors hover:bg-primary-800 hover:text-white"
          >
            {t('loadMore')}
          </button>
        </div>
      )}
    </>
  )
}
