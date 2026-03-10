'use client'

import type { PortableTextBlock } from '@portabletext/types'
import { useLocale, useTranslations } from 'next-intl'
import { ContentSection } from '@/components/shared/content-section'
import { localizedField } from '@/lib/localize'
import type { GetInvolvedPageData, GetInvolvedSection, SanityImage as SanityImageType } from '@/types/sanity'

interface InvolvementSectionsProps {
  data: GetInvolvedPageData | null
  locale: 'en' | 'fr'
}

const SECTION_META: Record<string, { id: string; titleKey: string; imageField: string }> = {
  friend: { id: 'friends', titleKey: 'friendTitle', imageField: 'friendImage' },
  partner: { id: 'partners', titleKey: 'partnerTitle', imageField: 'partnerImage' },
  auction: { id: 'auction', titleKey: 'auctionTitle', imageField: 'auctionImage' },
  volunteer: { id: 'volunteer', titleKey: 'volunteerTitle', imageField: 'volunteerImage' },
}

const DEFAULT_SECTIONS: GetInvolvedSection[] = [
  { _key: 'friend', key: 'friend' },
  { _key: 'partner', key: 'partner' },
  { _key: 'auction', key: 'auction' },
  { _key: 'volunteer', key: 'volunteer' },
]

export function InvolvementSections({ data, locale }: InvolvementSectionsProps) {
  const currentLocale = useLocale()
  const t = useTranslations('getInvolved')
  const tButtons = useTranslations('buttons')

  const sections = data?.sections?.length ? data.sections : DEFAULT_SECTIONS

  return (
    <div>
      {sections.map((section, i) => {
        const meta = SECTION_META[section.key]
        if (!meta) return null

        const d = data ?? ({} as Record<string, unknown>)
        const image = (d as Record<string, unknown>)[meta.imageField] as SanityImageType | undefined
        const isDark = i % 2 === 1
        const pos = section.imagePosition
        const imageRight = pos === 'right' ? true : pos === 'left' ? false : i % 2 === 0

        // Partner section: show only abstract + Learn More link to /partners
        if (section.key === 'partner') {
          const description = localizedField(d, 'partnerDescription', locale) || undefined
          return (
            <ContentSection
              key={section._key}
              id={meta.id}
              title={t(meta.titleKey)}
              abstractText={description}
              ctaLabel={tButtons('learnMore')}
              ctaUrl="/partners"
              image={image}
              imageRight={imageRight}
              isDark={isDark}
              locale={currentLocale}
            />
          )
        }

        const body = (d as Record<string, unknown>)[`${section.key}Body_${locale}`] as PortableTextBlock[] | undefined
        const ctaLabel = localizedField(d, `${section.key}CtaLabel`, locale) || undefined
        const ctaUrl = localizedField(d, `${section.key}CtaUrl`, locale) || undefined

        return (
          <ContentSection
            key={section._key}
            id={meta.id}
            title={t(meta.titleKey)}
            body={body}
            ctaLabel={ctaLabel}
            ctaUrl={ctaUrl}
            image={image}
            imageRight={imageRight}
            isDark={isDark}
            locale={currentLocale}
          />
        )
      })}
    </div>
  )
}
