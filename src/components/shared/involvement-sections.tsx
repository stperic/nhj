import type { PortableTextBlock } from '@portabletext/types'
import { useTranslations } from 'next-intl'
import { Container } from '@/components/ui/container'
import { RichText } from '@/components/shared/rich-text'
import type { GetInvolvedPageData } from '@/types/sanity'

interface InvolvementSectionsProps {
  data: GetInvolvedPageData | null
  locale: 'en' | 'fr'
}

const SECTIONS = [
  { id: 'friends', titleKey: 'friendTitle', bodyFr: 'friendBody_fr', bodyEn: 'friendBody_en', ctaLabelFr: 'friendCtaLabel_fr', ctaLabelEn: 'friendCtaLabel_en', ctaUrlFr: 'friendCtaUrl_fr', ctaUrlEn: 'friendCtaUrl_en' },
  { id: 'partners', titleKey: 'partnerTitle', bodyFr: 'partnerBody_fr', bodyEn: 'partnerBody_en', ctaLabelFr: 'partnerCtaLabel_fr', ctaLabelEn: 'partnerCtaLabel_en', ctaUrlFr: 'partnerCtaUrl_fr', ctaUrlEn: 'partnerCtaUrl_en' },
  { id: 'auction', titleKey: 'auctionTitle', bodyFr: 'auctionBody_fr', bodyEn: 'auctionBody_en', ctaLabelFr: 'auctionCtaLabel_fr', ctaLabelEn: 'auctionCtaLabel_en', ctaUrlFr: 'auctionCtaUrl_fr', ctaUrlEn: 'auctionCtaUrl_en' },
  { id: 'volunteer', titleKey: 'volunteerTitle', bodyFr: 'volunteerBody_fr', bodyEn: 'volunteerBody_en', ctaLabelFr: 'volunteerCtaLabel_fr', ctaLabelEn: 'volunteerCtaLabel_en', ctaUrlFr: 'volunteerCtaUrl_fr', ctaUrlEn: 'volunteerCtaUrl_en' },
] as const

export function InvolvementSections({ data, locale }: InvolvementSectionsProps) {
  const t = useTranslations('getInvolved')

  return (
    <div className="divide-y divide-primary-100">
      {SECTIONS.map(({ id, titleKey, bodyFr, bodyEn, ctaLabelFr, ctaLabelEn, ctaUrlFr, ctaUrlEn }, i) => {
        const body = (locale === 'fr'
          ? data?.[bodyFr]
          : data?.[bodyEn]) as PortableTextBlock[] | undefined
        const ctaLabel = (locale === 'fr' ? data?.[ctaLabelFr] : data?.[ctaLabelEn]) as string | undefined
        const ctaUrl = (locale === 'fr' ? data?.[ctaUrlFr] : data?.[ctaUrlEn]) as string | undefined
        const isDark = i % 2 === 1

        return (
          <section
            key={id}
            id={id}
            className={isDark ? 'bg-primary-800 py-16 text-white' : 'py-16'}
          >
            <Container className="max-w-3xl">
              <h2
                className={
                  isDark
                    ? 'font-heading mb-6 text-center text-2xl font-bold text-accent-400 md:text-3xl'
                    : 'font-heading mb-6 text-center text-2xl font-bold text-primary-800 md:text-3xl'
                }
              >
                {t(titleKey)}
              </h2>
              {body && body.length > 0 ? (
                <RichText
                  value={body}
                  className={isDark ? 'text-white/90' : 'text-primary-700'}
                />
              ) : (
                <p className={isDark ? 'text-center text-white/60' : 'text-center text-primary-400'}>
                  {locale === 'fr' ? 'Contenu à venir...' : 'Content coming soon...'}
                </p>
              )}
              {ctaLabel && ctaUrl && (
                <div className="mt-8 text-center">
                  <a
                    href={ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isDark
                        ? 'inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600'
                        : 'inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600'
                    }
                  >
                    {ctaLabel}
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </a>
                </div>
              )}
            </Container>
          </section>
        )
      })}
    </div>
  )
}
