'use client'

import { useLocale, useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { SanityImage } from '@/components/shared/sanity-image'
import { ExternalLinkIcon } from '@/components/icons'
import { localizedField } from '@/lib/localize'
import type { GetInvolvedPageData, SanityImage as SanityImageType } from '@/types/sanity'

type CardSize = 'small' | 'medium' | 'large' | 'banner'

interface CardSizeConfig {
  friendCardSize?: CardSize
  partnerCardSize?: CardSize
  auctionCardSize?: CardSize
  volunteerCardSize?: CardSize
}

interface InvolvementCardsProps {
  data: GetInvolvedPageData | null
  locale: 'en' | 'fr'
  titleOverride?: string
  cardSizes?: CardSizeConfig
}

interface CardConfig {
  key: string
  title: string
  desc: string
  ctaLabel?: string
  ctaUrl?: string
  sanityImage?: SanityImageType
  href: string
  size: CardSize
  bgColor: string
}

const ASPECT_BY_SIZE: Record<CardSize, string> = {
  small: 'aspect-[16/7]',
  medium: 'aspect-[4/3]',
  large: 'aspect-[4/3]',
  banner: 'aspect-[21/9] sm:aspect-[3/1]',
}

function BentoCard({
  card,
  learnMore,
  locale,
  index,
  spanRows,
}: {
  card: CardConfig
  learnMore: string
  locale: string
  index: number
  spanRows?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const isBanner = card.size === 'banner'
  const isLargeText = card.size === 'large' || card.size === 'banner'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.12 }}
      className={`group relative overflow-hidden rounded-2xl ${card.bgColor} ${
        spanRows ? 'md:col-span-1 md:row-span-2' : ''
      } ${card.size === 'banner' ? 'md:col-span-2' : ''}`}
    >
      <div className={`relative w-full overflow-hidden ${ASPECT_BY_SIZE[card.size]}`}>
        {card.sanityImage ? (
          <SanityImage
            image={card.sanityImage}
            alt={card.title}
            fill
            sizes={isBanner ? '100vw' : isLargeText ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 25vw'}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : null}

        <div className={`absolute inset-0 ${
          isBanner
            ? 'bg-gradient-to-r from-black/80 via-black/40 to-transparent'
            : 'bg-gradient-to-t from-black/80 via-black/30 to-transparent'
        }`} />

        <div className={`absolute inset-0 flex ${
          isBanner ? 'items-center p-6 sm:p-8 lg:p-12' : 'flex-col justify-end p-5 sm:p-6 lg:p-7'
        }`}>
          <div className={isBanner ? 'max-w-lg' : ''}>
            <div className="mb-3 h-0.5 w-10 rounded-full bg-accent-400" />
            <h3 className={`font-heading mb-2 font-bold text-white ${
              isLargeText ? 'text-xl sm:text-2xl lg:text-3xl' : 'text-lg sm:text-xl'
            }`}>
              {card.title}
            </h3>
            <p className={`font-body mb-4 leading-relaxed text-white/80 ${
              isLargeText ? 'line-clamp-4 text-sm sm:text-base' : 'line-clamp-2 text-xs sm:text-sm'
            }`}>
              {card.desc}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`/${locale}${card.href}`}
                className="group/link inline-flex items-center gap-1 text-sm font-semibold text-accent-300 transition-colors hover:text-accent-200"
              >
                {learnMore}
                <span className="inline-block transition-transform group-hover/link:translate-x-1">&rarr;</span>
              </a>
              {card.ctaLabel && card.ctaUrl && (() => {
                const isRelative = card.ctaUrl!.startsWith('/')
                const resolvedUrl = isRelative ? `/${locale}${card.ctaUrl}` : card.ctaUrl
                return (
                  <a
                    href={resolvedUrl}
                    {...(!isRelative ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-400 sm:text-sm"
                  >
                    {card.ctaLabel}
                    {!isRelative && <ExternalLinkIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
                  </a>
                )
              })()}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Build a CSS grid layout from card sizes.
 * - "banner" cards get their own full-width row
 * - "large" cards span 2 rows in the grid
 * - "small" and "medium" cards fill single cells
 */
function buildGridLayout(cards: CardConfig[]) {
  const banners: CardConfig[] = []
  const gridCards: CardConfig[] = []

  for (const card of cards) {
    if (card.size === 'banner') {
      banners.push(card)
    } else {
      gridCards.push(card)
    }
  }

  // Count how many rows the grid needs
  const largeCount = gridCards.filter((c) => c.size === 'large').length
  const nonLargeCount = gridCards.length - largeCount
  // Each large takes 2 rows, each pair of non-large takes 1 row
  const gridRows = Math.max(largeCount * 2, Math.ceil(nonLargeCount / 1))

  return { banners, gridCards, gridRows }
}

const CARD_DEFAULTS: Record<string, { titleKey: string; descKey: string; imageField: string; href: string; defaultSize: CardSize; bgColor: string }> = {
  friend: { titleKey: 'friendTitle', descKey: 'friendDesc', imageField: 'friendImage', href: '/get-involved#friends', defaultSize: 'large', bgColor: 'bg-primary-900' },
  partner: { titleKey: 'partnerTitle', descKey: 'partnerDesc', imageField: 'partnerImage', href: '/get-involved#partners', defaultSize: 'small', bgColor: 'bg-primary-800' },
  auction: { titleKey: 'auctionTitle', descKey: 'auctionDesc', imageField: 'auctionImage', href: '/get-involved#auction', defaultSize: 'small', bgColor: 'bg-primary-800' },
  volunteer: { titleKey: 'volunteerTitle', descKey: 'volunteerDesc', imageField: 'volunteerImage', href: '/get-involved#volunteer', defaultSize: 'banner', bgColor: 'bg-primary-900' },
}

const CARD_SIZE_FIELDS: Record<string, keyof CardSizeConfig> = {
  friend: 'friendCardSize',
  partner: 'partnerCardSize',
  auction: 'auctionCardSize',
  volunteer: 'volunteerCardSize',
}

const DEFAULT_SECTIONS = ['friend', 'partner', 'auction', 'volunteer']

export function InvolvementCards({ data, locale, titleOverride, cardSizes }: InvolvementCardsProps) {
  const currentLocale = useLocale()
  const t = useTranslations('getInvolved')

  const lf = (field: string) => localizedField(data ?? {}, field, locale)

  // Use sections order from data if available, filtering hidden ones
  const sectionKeys = data?.sections?.length
    ? data.sections.map((s) => s.key)
    : DEFAULT_SECTIONS

  const allCards: CardConfig[] = sectionKeys
    .filter((key) => CARD_DEFAULTS[key])
    .map((key) => {
      const def = CARD_DEFAULTS[key]
      const sizeField = CARD_SIZE_FIELDS[key]
      return {
        key,
        title: lf(`${key}Title`) || t(def.titleKey),
        desc: lf(`${key}Description`) || t(def.descKey),
        ctaLabel: lf(`${key}CtaLabel`),
        ctaUrl: lf(`${key}CtaUrl`),
        sanityImage: (data as Record<string, unknown> | null)?.[def.imageField] as SanityImageType | undefined,
        href: def.href,
        size: (sizeField && cardSizes?.[sizeField]) || def.defaultSize,
        bgColor: def.bgColor,
      }
    })

  const { banners, gridCards } = buildGridLayout(allCards)

  // Only use row-span-2 when there's a mix of large and non-large cards
  const largeCount = gridCards.filter((c) => c.size === 'large').length
  const nonLargeCount = gridCards.length - largeCount
  const useRowSpan = largeCount > 0 && nonLargeCount > 0
  const gridRowClass = useRowSpan ? 'md:grid-rows-2' : ''

  return (
    <section className="px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="font-heading mb-12 text-center text-3xl text-primary-800 md:mb-16 md:text-4xl lg:text-5xl"
        >
          {titleOverride || t('sectionTitle')}
        </motion.h2>

        {/* Grid cards (small, medium, large) */}
        {gridCards.length > 0 && (
          <div className={`grid grid-cols-1 gap-4 md:grid-cols-2 ${gridRowClass} md:gap-5`}>
            {gridCards.map((card, i) => (
              <BentoCard key={card.key} card={card} learnMore={t('learnMore')} locale={currentLocale} index={i} spanRows={useRowSpan && card.size === 'large'} />
            ))}
          </div>
        )}

        {/* Banner cards (full width) */}
        {banners.map((card, i) => (
          <div key={card.key} className={gridCards.length > 0 || i > 0 ? 'mt-4 md:mt-5' : ''}>
            <BentoCard card={card} learnMore={t('learnMore')} locale={currentLocale} index={gridCards.length + i} />
          </div>
        ))}
      </div>
    </section>
  )
}
