import { getLocale, getTranslations } from 'next-intl/server'
import { PageHero } from '@/components/shared/page-hero'
import { RichText } from '@/components/shared/rich-text'
import { SocialIcons } from '@/components/shared/social-icons'
import { ContactForm } from '@/components/contact/contact-form'
import { createMetadata } from '@/lib/metadata'
import { getContactPageData, getSiteSettings } from '@/sanity/fetchers'
import { localizedField, localizedContent } from '@/lib/localize'
import type { PortableTextBlock } from '@portabletext/types'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Nous joindre' : 'Contact Us',
    description:
      locale === 'fr'
        ? 'Communiquez avec le Festival de Jazz de North Hatley.'
        : 'Get in touch with the North Hatley Jazz Festival.',
    path: '/contact',
    locale,
  })
}

export default async function ContactPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('contact')
  const [data, settings] = await Promise.all([
    getContactPageData(),
    getSiteSettings(),
  ])

  const intro = localizedContent<PortableTextBlock[]>(data, 'intro', locale)

  return (
    <>
      <PageHero
        heroImage={data?.heroImage}
        heroImageAlign={data?.heroImageAlign}
        title={localizedField(data ?? {}, 'heroTitle', locale) || t('heroTitle')}
        subtitle={localizedField(data ?? {}, 'heroSubtitle', locale) || t('heroSubtitle')}
      />
      <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {intro && <RichText value={intro} className="mb-10 text-primary-700" />}

        {/* Contact form */}
        <div className="mb-12">
          <h2 className="font-heading mb-6 text-2xl font-semibold text-primary-800">
            {t('formTitle')}
          </h2>
          <ContactForm />
        </div>

        {/* Contact info */}
        <div className="border-t border-primary-100 pt-10">
          <div className="grid gap-8 sm:grid-cols-2">
            {settings?.contactEmail && (
              <div>
                <h2 className="font-heading mb-2 text-lg font-semibold text-primary-800">
                  {t('email')}
                </h2>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="text-accent-600 transition-colors hover:text-accent-700"
                >
                  {settings.contactEmail}
                </a>
              </div>
            )}

            {settings?.contactPhone && (
              <div>
                <h2 className="font-heading mb-2 text-lg font-semibold text-primary-800">
                  {t('phone')}
                </h2>
                <a
                  href={`tel:${settings.contactPhone.replace(/\s/g, '')}`}
                  className="text-accent-600 transition-colors hover:text-accent-700"
                >
                  {settings.contactPhone}
                </a>
              </div>
            )}

            {settings?.address && (
              <div>
                <h2 className="font-heading mb-2 text-lg font-semibold text-primary-800">
                  {t('address')}
                </h2>
                <p className="whitespace-pre-line text-primary-600">{settings.address}</p>
              </div>
            )}

            {settings?.socialLinks && (
              <div>
                <h2 className="font-heading mb-2 text-lg font-semibold text-primary-800">
                  {t('followUs')}
                </h2>
                <SocialIcons iconClassName="text-primary-500 hover:text-accent-600" />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
