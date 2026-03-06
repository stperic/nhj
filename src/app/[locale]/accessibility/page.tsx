import { getLocale, getTranslations } from 'next-intl/server'
import { PageHero } from '@/components/shared/page-hero'
import { RichText } from '@/components/shared/rich-text'
import { createMetadata } from '@/lib/metadata'
import { getAccessibilityPageData } from '@/sanity/fetchers'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? "Déclaration d'accessibilité" : 'Accessibility Statement',
    description:
      locale === 'fr'
        ? "Déclaration d'accessibilité du Festival de Jazz de North Hatley."
        : 'Accessibility statement for the North Hatley Jazz Festival.',
    path: '/accessibility',
    locale,
  })
}

export default async function AccessibilityPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('accessibility')
  const data = await getAccessibilityPageData()

  const body = localizedContent<PortableTextBlock[]>(data, 'body', locale)

  return (
    <>
      <PageHero
        heroImage={data?.heroImage}
        heroImageAlign={data?.heroImageAlign}
        title={localizedField(data ?? {}, 'heroTitle', locale) || t('heroTitle')}
        subtitle={localizedField(data ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
      />
      <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <RichText value={body} className="text-primary-700" />
      </section>
    </>
  )
}
