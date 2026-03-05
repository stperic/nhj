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

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => (
          <NewsCard key={article._id} article={article} />
        ))}
      </div>
      {hasMore && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setShown((prev) => prev + PAGE_SIZE)}
            className="rounded-full border-2 border-navy-800 px-8 py-3 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-800 hover:text-white"
          >
            {t('loadMore')}
          </button>
        </div>
      )}
    </>
  )
}
