import { useLocale, useTranslations } from 'next-intl'
import { SanityImage } from './sanity-image'
import { Link } from '@/i18n/navigation'
import { localizedField } from '@/lib/localize'
import type { NewsArticle } from '@/types/sanity'

interface NewsCardProps {
  article: NewsArticle
  featured?: boolean
}

export function NewsCard({ article, featured }: NewsCardProps) {
  const locale = useLocale() as 'en' | 'fr'
  const t = useTranslations('buttons')
  const title = localizedField(article, 'title', locale)
  const excerpt = localizedField(article, 'excerpt', locale)
  const slug = article.slug?.current
  const ctaLabel = localizedField(article, 'ctaLabel', locale)
  const ctaUrl = locale === 'fr' ? article.ctaUrl_fr : article.ctaUrl_en

  const date = new Date(article.publishedAt).toLocaleDateString(
    locale === 'fr' ? 'fr-CA' : 'en-CA',
    { year: 'numeric', month: 'long', day: 'numeric' }
  )

  if (featured) {
    return (
      <article className="group overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl">
        <div className="h-1 bg-accent-500" />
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
            <time className="mb-2 text-sm font-medium text-accent-600" dateTime={article.publishedAt}>
              {date}
            </time>
            <h3 className="font-heading mb-3 text-2xl font-bold text-primary-800 md:text-3xl">
              {title}
            </h3>
            {excerpt && (
              <p className="mb-5 line-clamp-4 text-primary-600">{excerpt}</p>
            )}
            <div className="flex flex-wrap items-center gap-3">
              {slug && (
                <Link
                  href={`/news/${slug}` as never}
                  className="text-sm font-semibold text-accent-600 transition-colors hover:text-accent-700"
                >
                  {t('readMore')} &rarr;
                </Link>
              )}
              {ctaLabel && ctaUrl && (
                <a
                  href={ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
                >
                  {ctaLabel}
                  <ExternalIcon />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl">
      <div className="h-1 bg-accent-500" />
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
        <time className="mb-2 text-sm font-medium text-accent-600" dateTime={article.publishedAt}>
          {date}
        </time>
        <h3 className="font-heading mb-2 text-xl font-bold text-primary-800">
          {title}
        </h3>
        {excerpt && (
          <p className="mb-4 line-clamp-3 text-primary-600">{excerpt}</p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-3">
          {slug && (
            <Link
              href={`/news/${slug}` as never}
              className="text-sm font-semibold text-accent-600 transition-colors hover:text-accent-700"
            >
              {t('readMore')} &rarr;
            </Link>
          )}
          {ctaLabel && ctaUrl && (
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
            >
              {ctaLabel}
              <ExternalIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function ExternalIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  )
}
