import { getLocale, getTranslations } from 'next-intl/server'
import { PageHero } from '@/components/shared/page-hero'
import { RichText } from '@/components/shared/rich-text'
import { createMetadata } from '@/lib/metadata'
import { getPrivacyPageData } from '@/sanity/fetchers'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy',
    description:
      locale === 'fr'
        ? 'Politique de confidentialité du Festival de Jazz de North Hatley.'
        : 'Privacy policy for the North Hatley Jazz Festival.',
    path: '/privacy',
    locale,
  })
}

export default async function PrivacyPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('privacy')
  const data = await getPrivacyPageData()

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
