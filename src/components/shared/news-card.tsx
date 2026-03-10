'use client'

import { useLocale, useTranslations } from 'next-intl'
import { SanityImage } from './sanity-image'
import { Link } from '@/i18n/navigation'
import { ExternalLinkIcon } from '@/components/icons'
import { localizedField } from '@/lib/localize'
import { formatLongDate } from '@/lib/format-date'
import type { NewsArticle } from '@/types/sanity'

interface NewsCardProps {
  article: NewsArticle
  featured?: boolean
}

export function NewsCard({ article, featured }: NewsCardProps) {
  const locale = useLocale() as 'en' | 'fr'
  const t = useTranslations('buttons')
  const tNews = useTranslations('news')
  const title = localizedField(article, 'title', locale)
  const excerpt = localizedField(article, 'excerpt', locale)
  const slug = article.slug?.current
  const ctaLabel = localizedField(article, 'ctaLabel', locale)
  const ctaUrl = localizedField(article, 'ctaUrl', locale)

  const date = article.publishedAt ? formatLongDate(article.publishedAt, locale) : null

  if (featured) {
    return (
      <article className="group overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl">
        <div className="h-1 bg-accent-500" />
        <Link href={slug ? (`/news/${slug}` as never) : ('/news' as never)} className="block">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {article.coverImage && (
              <div className="relative aspect-video md:aspect-auto md:min-h-[320px] overflow-hidden">
                <SanityImage
                  image={article.coverImage}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            )}
            <div className="flex flex-col justify-center p-6 md:p-8">
              <h3 className="font-heading mb-3 text-2xl font-bold text-primary-800 md:text-3xl">
                {title}
              </h3>
              {excerpt && (
                <p className="mb-5 line-clamp-4 text-primary-600">{excerpt}</p>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-accent-600 transition-colors group-hover:text-accent-700">
                  {t('readMore')} &rarr;
                </span>
                {ctaLabel && ctaUrl && (
                  <span
                    role="link"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      window.open(ctaUrl, '_blank', 'noopener,noreferrer')
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent-500 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
                  >
                    {ctaLabel}
                    <ExternalLinkIcon />
                  </span>
                )}
              </div>
              {date && (
                <p className="mt-4 text-xs italic text-primary-400">
                  {tNews('publishedOn', { date })}
                </p>
              )}
            </div>
          </div>
        </Link>
      </article>
    )
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl">
      <div className="h-1 bg-accent-500" />
      <Link href={slug ? (`/news/${slug}` as never) : ('/news' as never)} className="flex flex-1 flex-col">
        {article.coverImage && (
          <div className="relative aspect-video overflow-hidden">
            <SanityImage
              image={article.coverImage}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        )}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-heading mb-2 text-xl font-bold text-primary-800">
            {title}
          </h3>
          {excerpt && (
            <p className="mb-4 line-clamp-3 text-primary-600">{excerpt}</p>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-accent-600 transition-colors group-hover:text-accent-700">
              {t('readMore')} &rarr;
            </span>
            {ctaLabel && ctaUrl && (
              <span
                role="link"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  window.open(ctaUrl, '_blank', 'noopener,noreferrer')
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent-500 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
              >
                {ctaLabel}
                <ExternalLinkIcon />
              </span>
            )}
          </div>
          {date && (
            <p className="mt-3 text-xs italic text-primary-400">
              {tNews('publishedOn', { date })}
            </p>
          )}
        </div>
      </Link>
    </article>
  )
}
