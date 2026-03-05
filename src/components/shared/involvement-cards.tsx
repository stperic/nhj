import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { SanityImage } from '@/components/shared/sanity-image'
import type { GetInvolvedPageData } from '@/types/sanity'

interface InvolvementCardsProps {
  data: GetInvolvedPageData | null
  locale: 'en' | 'fr'
}

export function InvolvementCards({ data, locale }: InvolvementCardsProps) {
  const currentLocale = useLocale()
  const t = useTranslations('getInvolved')

  const cards = [
    {
      titleKey: 'friendTitle' as const,
      descKey: 'friendDesc' as const,
      title: locale === 'fr' ? data?.friendTitle_fr : data?.friendTitle_en,
      desc: locale === 'fr' ? data?.friendDescription_fr : data?.friendDescription_en,
      ctaLabel: locale === 'fr' ? data?.friendCtaLabel_fr : data?.friendCtaLabel_en,
      ctaUrl: locale === 'fr' ? data?.friendCtaUrl_fr : data?.friendCtaUrl_en,
      sanityImage: data?.friendImage,
      fallbackImage: '/images/donateurs.jpg',
      href: '/get-involved#friends',
    },
    {
      titleKey: 'partnerTitle' as const,
      descKey: 'partnerDesc' as const,
      title: locale === 'fr' ? data?.partnerTitle_fr : data?.partnerTitle_en,
      desc: locale === 'fr' ? data?.partnerDescription_fr : data?.partnerDescription_en,
      ctaLabel: locale === 'fr' ? data?.partnerCtaLabel_fr : data?.partnerCtaLabel_en,
      ctaUrl: locale === 'fr' ? data?.partnerCtaUrl_fr : data?.partnerCtaUrl_en,
      sanityImage: data?.partnerImage,
      fallbackImage: '/images/PartenaireFinancier.jpg',
      href: '/get-involved#partners',
    },
    {
      titleKey: 'auctionTitle' as const,
      descKey: 'auctionDesc' as const,
      title: locale === 'fr' ? data?.auctionTitle_fr : data?.auctionTitle_en,
      desc: locale === 'fr' ? data?.auctionDescription_fr : data?.auctionDescription_en,
      ctaLabel: locale === 'fr' ? data?.auctionCtaLabel_fr : data?.auctionCtaLabel_en,
      ctaUrl: locale === 'fr' ? data?.auctionCtaUrl_fr : data?.auctionCtaUrl_en,
      sanityImage: data?.auctionImage,
      fallbackImage: '/images/ConcertBenefice.jpg',
      href: '/get-involved#auction',
    },
    {
      titleKey: 'volunteerTitle' as const,
      descKey: 'volunteerDesc' as const,
      title: locale === 'fr' ? data?.volunteerTitle_fr : data?.volunteerTitle_en,
      desc: locale === 'fr' ? data?.volunteerDescription_fr : data?.volunteerDescription_en,
      ctaLabel: locale === 'fr' ? data?.volunteerCtaLabel_fr : data?.volunteerCtaLabel_en,
      ctaUrl: locale === 'fr' ? data?.volunteerCtaUrl_fr : data?.volunteerCtaUrl_en,
      sanityImage: data?.volunteerImage,
      fallbackImage: '/images/Volunteers.jpg',
      href: '/get-involved#volunteer',
    },
  ]

  return (
    <section className="px-4 py-12 md:py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-heading mb-12 text-center text-3xl font-bold text-primary-900 md:text-4xl lg:text-5xl">
          {t('sectionTitle')}
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {cards.map((card) => (
            <div
              key={card.titleKey}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="relative h-48 w-full overflow-hidden">
                {card.sanityImage ? (
                  <SanityImage
                    image={card.sanityImage}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={card.fallbackImage}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="p-6">
                <h3 className="font-heading mb-2 text-xl font-semibold text-primary-900">
                  {card.title || t(card.titleKey)}
                </h3>
                <p className="font-body mb-4 text-sm leading-relaxed text-primary-700/70">
                  {card.desc || t(card.descKey)}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`/${currentLocale}${card.href}`}
                    className="text-sm font-semibold text-accent-600 hover:text-accent-700"
                  >
                    {t('learnMore')} →
                  </a>
                  {card.ctaLabel && card.ctaUrl && (
                    <a
                      href={card.ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
                    >
                      {card.ctaLabel}
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
