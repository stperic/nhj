import { notFound } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { SanityImage } from '@/components/shared/sanity-image'
import { PortableText } from '@/components/shared/portable-text'
import { ExternalLinkIcon } from '@/components/icons'
import { formatLongDate } from '@/lib/format-date'
import { getAllNewsArticles, getNewsArticleBySlug } from '@/sanity/fetchers'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'
import { createMetadata } from '@/lib/metadata'


interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const articles = await getAllNewsArticles()
  return articles
    .filter((a) => a.slug?.current)
    .map((a) => ({ slug: a.slug.current }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const locale = (await getLocale()) as 'en' | 'fr'
  const article = await getNewsArticleBySlug(slug)

  if (!article) return {}

  const title = localizedField(article, 'title', locale)
  const description = localizedField(article, 'excerpt', locale)

  return createMetadata({
    title,
    description: description || title,
    path: `/news/${slug}`,
    locale,
  })
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('buttons')
  const article = await getNewsArticleBySlug(slug)

  if (!article) notFound()

  const title = localizedField(article, 'title', locale)
  const body = localizedContent<PortableTextBlock[]>(article, 'body', locale)
  const ctaLabel = localizedField(article, 'ctaLabel', locale)
  const ctaUrl = localizedField(article, 'ctaUrl', locale)
  const imageAlign = article.coverImageAlign

  const date = article.publishedAt ? formatLongDate(article.publishedAt, locale) : null

  return (
    <>
        {article.coverImage && (
          <div className="relative h-[50vh] min-h-[320px] w-full overflow-hidden">
            <SanityImage
              image={article.coverImage}
              alt={title}
              fill
              sizes="100vw"
              className="object-cover"
              style={imageAlign ? { objectPosition: imageAlign } : undefined}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/40 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 pt-20 text-center text-white">
              {date && (
                <time className="mb-3 text-sm text-white/70" dateTime={article.publishedAt}>
                  {date}
                </time>
              )}
              <h1 className="font-heading px-4 text-3xl font-bold md:text-4xl lg:text-5xl">
                {title}
              </h1>
            </div>
          </div>
        )}

        <Container className="py-12">
          {!article.coverImage && (
            <div className="mb-8 pt-24">
              {date && (
                <time className="text-sm text-primary-500" dateTime={article.publishedAt}>
                  {date}
                </time>
              )}
              <h1 className="font-heading mt-2 text-3xl font-bold text-primary-800 md:text-4xl lg:text-5xl">
                {title}
              </h1>
            </div>
          )}

          <article className="mx-auto max-w-3xl">
            {body && <PortableText value={body} />}

            {ctaLabel && ctaUrl && (
              <div className="mt-8">
                <a
                  href={ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-600"
                >
                  {ctaLabel}
                  <ExternalLinkIcon className="h-4 w-4" />
                </a>
              </div>
            )}
          </article>

          <div className="mt-12 text-center">
            <a
              href={`/${locale}/news`}
              className="text-sm font-medium text-accent-600 hover:text-accent-700"
            >
              ← {t('seeAll')}
            </a>
          </div>
        </Container>
    </>
  )
}
