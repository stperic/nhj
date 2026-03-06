'use client'

import type { PortableTextBlock } from '@portabletext/types'
import { useTranslations } from 'next-intl'
import { Container } from '@/components/ui/container'
import { RichText } from '@/components/shared/rich-text'
import { ExternalLinkIcon } from '@/components/icons'
import { localizedField } from '@/lib/localize'
import type { GetInvolvedPageData } from '@/types/sanity'

interface InvolvementSectionsProps {
  data: GetInvolvedPageData | null
  locale: 'en' | 'fr'
}

const SECTIONS = [
  { id: 'friends', titleKey: 'friendTitle', prefix: 'friend' },
  { id: 'partners', titleKey: 'partnerTitle', prefix: 'partner' },
  { id: 'auction', titleKey: 'auctionTitle', prefix: 'auction' },
  { id: 'volunteer', titleKey: 'volunteerTitle', prefix: 'volunteer' },
] as const

export function InvolvementSections({ data, locale }: InvolvementSectionsProps) {
  const t = useTranslations('getInvolved')

  return (
    <div className="divide-y divide-primary-100">
      {SECTIONS.map(({ id, titleKey, prefix }, i) => {
        const d = data ?? {}
        const body = (d as Record<string, unknown>)[`${prefix}Body_${locale}`] as PortableTextBlock[] | undefined
        const ctaLabel = localizedField(d, `${prefix}CtaLabel`, locale) || undefined
        const ctaUrl = localizedField(d, `${prefix}CtaUrl`, locale) || undefined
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
                  {t('comingSoon')}
                </p>
              )}
              {ctaLabel && ctaUrl && (
                <div className="mt-8 text-center">
                  <a
                    href={ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
                  >
                    {ctaLabel}
                    <ExternalLinkIcon />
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
