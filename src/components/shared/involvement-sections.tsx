'use client'

import type { PortableTextBlock } from '@portabletext/types'
import { useLocale, useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Container } from '@/components/ui/container'
import { RichText } from '@/components/shared/rich-text'
import { SanityImage } from '@/components/shared/sanity-image'
import { ExternalLinkIcon } from '@/components/icons'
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

function SectionBlock({
  id,
  title,
  body,
  abstractText,
  ctaLabel,
  ctaUrl,
  image,
  imageRight,
  isDark,
  locale,
}: {
  id: string
  title: string
  body?: PortableTextBlock[]
  abstractText?: string
  ctaLabel?: string
  ctaUrl?: string
  image?: SanityImageType
  imageRight: boolean
  isDark: boolean
  locale: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const isRelative = ctaUrl?.startsWith('/')
  const resolvedUrl = isRelative ? `/${locale}${ctaUrl}` : ctaUrl

  const textContent = (
    <div className="flex flex-col justify-center">
      <div className="mb-4 h-0.5 w-12 rounded-full bg-accent-500" />
      <h2
        className={
          isDark
            ? 'font-heading mb-4 text-2xl font-bold text-accent-400 md:text-3xl'
            : 'font-heading mb-4 text-2xl font-bold text-primary-800 md:text-3xl'
        }
      >
        {title}
      </h2>
      {abstractText ? (
        <p className={isDark ? 'text-white/90' : 'text-primary-700'}>{abstractText}</p>
      ) : body && body.length > 0 ? (
        <RichText
          value={body}
          className={isDark ? 'text-white/90' : 'text-primary-700'}
        />
      ) : (
        <p className={isDark ? 'text-white/60' : 'text-primary-400'}>
          {/* no content yet */}
        </p>
      )}
      {ctaLabel && resolvedUrl && (
        <div className="mt-6">
          <a
            href={resolvedUrl}
            {...(!isRelative ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-400"
          >
            {ctaLabel}
            {!isRelative && <ExternalLinkIcon className="h-3.5 w-3.5" />}
          </a>
        </div>
      )}
    </div>
  )

  const imageContent = image?.asset ? (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
      <SanityImage
        image={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  ) : null

  return (
    <section
      id={id}
      className={isDark ? 'bg-primary-800 py-16 text-white md:py-20' : 'py-16 md:py-20'}
    >
      <Container>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14"
        >
          <div className={imageRight ? 'order-1' : 'order-2'}>{textContent}</div>
          <div className={imageRight ? 'order-2' : 'order-1'}>{imageContent}</div>
        </motion.div>
      </Container>
    </section>
  )
}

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
            <SectionBlock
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
          <SectionBlock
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
