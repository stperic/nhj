'use client'

import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { SanityImage } from '@/components/shared/sanity-image'
import { ExternalLinkIcon } from '@/components/icons'
import type { GetInvolvedPageData, SanityImage as SanityImageType } from '@/types/sanity'

interface InvolvementCardsProps {
  data: GetInvolvedPageData | null
  locale: 'en' | 'fr'
}

interface BentoCardProps {
  title: string
  desc: string
  ctaLabel?: string
  ctaUrl?: string
  sanityImage?: SanityImageType
  fallbackImage: string
  href: string
  learnMore: string
  locale: string
  size: 'large' | 'small'
  bgColor: string
  index: number
}

function BentoCard({
  title,
  desc,
  ctaLabel,
  ctaUrl,
  sanityImage,
  fallbackImage,
  href,
  learnMore,
  locale,
  size,
  bgColor,
  index,
}: BentoCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const isLarge = size === 'large'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.12 }}
      className={`group relative overflow-hidden rounded-2xl ${bgColor} ${
        isLarge ? 'md:col-span-1 md:row-span-2' : ''
      }`}
    >
      {/* Background image */}
      <div
        className={`relative w-full overflow-hidden ${
          isLarge ? 'aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[16/9]'
        }`}
      >
        {sanityImage ? (
          <SanityImage
            image={sanityImage}
            alt={title}
            fill
            sizes={isLarge ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 25vw'}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <Image
            src={fallbackImage}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}

        {/* Gradient overlay — stronger at bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Content overlay pinned to bottom */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 sm:p-6 lg:p-7">
          {/* Accent stripe */}
          <div className="mb-3 h-0.5 w-10 rounded-full bg-accent-400" />

          <h3
            className={`font-heading mb-2 font-bold text-white ${
              isLarge ? 'text-xl sm:text-2xl lg:text-3xl' : 'text-lg sm:text-xl'
            }`}
          >
            {title}
          </h3>

          <p
            className={`font-body mb-4 leading-relaxed text-white/80 ${
              isLarge
                ? 'line-clamp-4 text-sm sm:text-base'
                : 'line-clamp-2 text-xs sm:text-sm'
            }`}
          >
            {desc}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`/${locale}${href}`}
              className="group/link inline-flex items-center gap-1 text-sm font-semibold text-accent-300 transition-colors hover:text-accent-200"
            >
              {learnMore}
              <span className="inline-block transition-transform group-hover/link:translate-x-1">
                &rarr;
              </span>
            </a>
            {ctaLabel && ctaUrl && (
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-400 sm:text-sm"
              >
                {ctaLabel}
                <ExternalLinkIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function InvolvementCards({ data, locale }: InvolvementCardsProps) {
  const currentLocale = useLocale()
  const t = useTranslations('getInvolved')

  // Card config: first and last are "large" (tall), middle two are "small" (stacked)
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
      size: 'large' as const,
      bgColor: 'bg-primary-900',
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
      size: 'small' as const,
      bgColor: 'bg-primary-800',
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
      size: 'small' as const,
      bgColor: 'bg-primary-800',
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
      size: 'large' as const,
      bgColor: 'bg-primary-900',
    },
  ]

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
          {t('sectionTitle')}
        </motion.h2>

        {/* Bento grid: 2 columns on desktop
            Left col: large card (row-span-2)
            Right col: 2 small cards stacked
            Then flipped: right col large, left col 2 small — but we do it as one grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-2 md:gap-5">
          {/* Top-left: large "Friends" card spanning 2 rows */}
          <BentoCard
            title={cards[0].title || t(cards[0].titleKey)}
            desc={cards[0].desc || t(cards[0].descKey)}
            ctaLabel={cards[0].ctaLabel}
            ctaUrl={cards[0].ctaUrl}
            sanityImage={cards[0].sanityImage}
            fallbackImage={cards[0].fallbackImage}
            href={cards[0].href}
            learnMore={t('learnMore')}
            locale={currentLocale}
            size="large"
            bgColor={cards[0].bgColor}
            index={0}
          />
          {/* Top-right: small "Partners" card */}
          <BentoCard
            title={cards[1].title || t(cards[1].titleKey)}
            desc={cards[1].desc || t(cards[1].descKey)}
            ctaLabel={cards[1].ctaLabel}
            ctaUrl={cards[1].ctaUrl}
            sanityImage={cards[1].sanityImage}
            fallbackImage={cards[1].fallbackImage}
            href={cards[1].href}
            learnMore={t('learnMore')}
            locale={currentLocale}
            size="small"
            bgColor={cards[1].bgColor}
            index={1}
          />
          {/* Bottom-right: small "Auction" card */}
          <BentoCard
            title={cards[2].title || t(cards[2].titleKey)}
            desc={cards[2].desc || t(cards[2].descKey)}
            ctaLabel={cards[2].ctaLabel}
            ctaUrl={cards[2].ctaUrl}
            sanityImage={cards[2].sanityImage}
            fallbackImage={cards[2].fallbackImage}
            href={cards[2].href}
            learnMore={t('learnMore')}
            locale={currentLocale}
            size="small"
            bgColor={cards[2].bgColor}
            index={2}
          />
        </div>

        {/* Second row: Volunteer as a full-width banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="group relative mt-4 overflow-hidden rounded-2xl bg-primary-900 md:mt-5"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
            {cards[3].sanityImage ? (
              <SanityImage
                image={cards[3].sanityImage}
                alt={cards[3].title || t(cards[3].titleKey)}
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <Image
                src={cards[3].fallbackImage}
                alt={cards[3].title || t(cards[3].titleKey)}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center p-6 sm:p-8 lg:p-12">
              <div className="max-w-lg">
                <div className="mb-3 h-0.5 w-10 rounded-full bg-accent-400" />
                <h3 className="font-heading mb-2 text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                  {cards[3].title || t(cards[3].titleKey)}
                </h3>
                <p className="font-body mb-5 line-clamp-3 text-sm leading-relaxed text-white/80 sm:text-base">
                  {cards[3].desc || t(cards[3].descKey)}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`/${currentLocale}${cards[3].href}`}
                    className="group/link inline-flex items-center gap-1 text-sm font-semibold text-accent-300 transition-colors hover:text-accent-200"
                  >
                    {t('learnMore')}
                    <span className="inline-block transition-transform group-hover/link:translate-x-1">
                      &rarr;
                    </span>
                  </a>
                  {cards[3].ctaLabel && cards[3].ctaUrl && (
                    <a
                      href={cards[3].ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-400"
                    >
                      {cards[3].ctaLabel}
                      <ExternalLinkIcon />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
