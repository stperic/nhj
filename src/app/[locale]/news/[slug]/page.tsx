import { notFound } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/ui/container'
import { SanityImage } from '@/components/shared/sanity-image'
import { PortableText } from '@/components/shared/portable-text'
import { getNewsArticleBySlug } from '@/sanity/fetchers'
import { localizedField } from '@/lib/localize'
import { createMetadata } from '@/lib/metadata'

const alignClass: Record<string, string> = {
  top: 'object-top',
  center: 'object-center',
  bottom: 'object-bottom',
}

interface Props {
  params: Promise<{ slug: string }>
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
  const body = locale === 'fr' ? article.body_fr : article.body_en
  const ctaLabel = localizedField(article, 'ctaLabel', locale)
  const ctaUrl = locale === 'fr' ? article.ctaUrl_fr : article.ctaUrl_en
  const imageAlign = article.coverImageAlign || 'center'

  const date = new Date(article.publishedAt).toLocaleDateString(
    locale === 'fr' ? 'fr-CA' : 'en-CA',
    { year: 'numeric', month: 'long', day: 'numeric' }
  )

  return (
    <div className="bg-surface">
      <Header />
      <main>
        {article.coverImage && (
          <div className="relative h-[50vh] min-h-[320px] w-full overflow-hidden">
            <SanityImage
              image={article.coverImage}
              alt={title}
              fill
              sizes="100vw"
              className={`object-cover ${alignClass[imageAlign]}`}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/40 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 pt-20 text-center text-white">
              <time className="mb-3 text-sm text-white/70" dateTime={article.publishedAt}>
                {date}
              </time>
              <h1 className="font-heading px-4 text-3xl font-bold md:text-4xl lg:text-5xl">
                {title}
              </h1>
            </div>
          </div>
        )}

        <Container className="py-12">
          {!article.coverImage && (
            <div className="mb-8 pt-24">
              <time className="text-sm text-primary-500" dateTime={article.publishedAt}>
                {date}
              </time>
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
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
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
      </main>
      <Footer />
    </div>
  )
}
