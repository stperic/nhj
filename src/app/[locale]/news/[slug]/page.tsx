import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { SanityImage } from '@/components/shared/sanity-image'
import { PortableText } from '@/components/shared/portable-text'
import { BackButton } from '@/components/shared/back-button'
import { ExternalLinkIcon } from '@/components/icons'
import { formatLongDate } from '@/lib/format-date'
import { getNewsArticleBySlug } from '@/sanity/fetchers'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'
import { createMetadata } from '@/lib/metadata'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ locale: 'en' | 'fr'; slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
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
  const { locale, slug } = await params
  const t = await getTranslations('buttons')
  const tNews = await getTranslations('news')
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
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-20 text-center text-white">
              <h1 className="font-heading px-4 text-4xl font-bold md:text-5xl lg:text-6xl">
                {title}
              </h1>
            </div>
          </div>
        )}

        <Container className="py-12">
          {!article.coverImage && (
            <div className="mb-8 pt-24">
              <h1 className="font-heading text-3xl font-bold text-primary-800 md:text-4xl lg:text-5xl">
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

            {date && (
              <p className="mt-8 text-sm italic text-primary-400">
                {tNews('publishedOn', { date })}
              </p>
            )}
          </article>

          <div className="mt-12 text-center">
            <BackButton fallbackHref={`/${locale}/news`} />
          </div>
        </Container>
    </>
  )
}
