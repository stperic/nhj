'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import Image from 'next/image'
import { SanityImage } from '@/components/shared/sanity-image'
import { localizedField } from '@/lib/localize'
import type { HeroSlide } from '@/types/sanity'
import { cn } from '@/lib/utils'

interface HeroCarouselProps {
  slides?: HeroSlide[]
  autoplay?: boolean
  transitionInterval?: number
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return prefersReducedMotion
}

export function HeroCarousel({ slides, autoplay = true, transitionInterval = 5 }: HeroCarouselProps) {
  const t = useTranslations('a11y')
  const locale = useLocale() as 'en' | 'fr'
  const safeSlides = slides ?? []
  const intervalMs = transitionInterval * 1000
  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(autoplay)
  const prefersReducedMotion = usePrefersReducedMotion()
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goToSlide = useCallback(
    (index: number) => {
      setCurrent(index)
    },
    []
  )

  const startAutoplay = useCallback(() => {
    if (prefersReducedMotion || safeSlides.length <= 1) return
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % safeSlides.length)
    }, intervalMs)
  }, [prefersReducedMotion, safeSlides.length, intervalMs])

  const stopAutoplay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  useEffect(() => {
    if (isPlaying && !prefersReducedMotion) {
      startAutoplay()
    } else {
      stopAutoplay()
    }
    return () => stopAutoplay()
  }, [isPlaying, prefersReducedMotion, startAutoplay, stopAutoplay])

  if (safeSlides.length === 0) {
    return <FallbackHero locale={locale} />
  }

  // Reduced motion: show only the first slide, no animation
  if (prefersReducedMotion) {
    const slide = safeSlides[0]
    const heading = localizedField(slide as unknown as Record<string, unknown>, 'heading', locale)
    const subheading = localizedField(slide as unknown as Record<string, unknown>, 'subheading', locale)

    return (
      <section className="relative h-[80vh] max-h-[750px] w-full overflow-hidden">
        <SlideMedia slide={slide} priority />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-900/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            {heading && (
              <h1 className="font-heading text-3xl font-bold text-white drop-shadow-lg sm:text-4xl md:text-6xl lg:text-7xl">
                {heading}
              </h1>
            )}
            {subheading && (
              <p className="mt-4 text-xl text-cream drop-shadow-md md:text-2xl">
                {subheading}
              </p>
            )}
          </div>
        </div>
      </section>
    )
  }

  const slide = safeSlides[current]
  const heading = localizedField(slide as unknown as Record<string, unknown>, 'heading', locale)
  const subheading = localizedField(slide as unknown as Record<string, unknown>, 'subheading', locale)

  return (
    <section
      className="relative h-[80vh] max-h-[750px] w-full overflow-hidden"
      aria-label="Hero carousel"
    >
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <SlideMedia slide={slide} priority={current === 0} />
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient overlay for bottom text */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-900/70 pointer-events-none" />

      {/* Slide text */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`text-${current}`}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        >
          <div className="text-center px-4 max-w-4xl">
            {heading && (
              <h1 className="font-heading text-3xl font-bold text-white drop-shadow-lg sm:text-4xl md:text-6xl lg:text-7xl">
                {heading}
              </h1>
            )}
            {subheading && (
              <p className="mt-4 text-xl text-cream drop-shadow-md md:text-2xl">
                {subheading}
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Scroll hint on mobile */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-center md:hidden pointer-events-none" aria-hidden="true">
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDownIcon className="h-5 w-5 text-white/60" />
        </motion.div>
      </div>

      {/* Bottom controls */}
      {safeSlides.length > 1 && (
        <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-4">
          {/* Dot indicators */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
            {safeSlides.map((_, index) => (
              <button
                key={index}
                role="tab"
                aria-selected={index === current}
                aria-label={`Slide ${index + 1}`}
                onClick={() => goToSlide(index)}
                className={cn(
                  'h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
                  index === current
                    ? 'w-8 bg-gold-500'
                    : 'w-2 bg-white/60 hover:bg-white/80'
                )}
              />
            ))}
          </div>

          {/* Pause/Play button */}
          <button
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? t('pauseCarousel') : t('playCarousel')}
            className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {isPlaying ? (
              <PauseIcon className="h-4 w-4" />
            ) : (
              <PlayIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      )}
    </section>
  )
}

const FALLBACK_MEDIA = [
  { type: 'image' as const, src: '/images/Others/20250808_195432.jpg' },
  { type: 'video' as const, src: '/images/20250807_195718.mp4' },
  { type: 'image' as const, src: '/images/Others/20250809_170748.jpg' },
  { type: 'image' as const, src: '/images/Others/20250808_180925.jpg' },
  { type: 'video' as const, src: '/images/20250808_210716.mp4' },
  { type: 'image' as const, src: '/images/Others/20250810_172534.jpg' },
  { type: 'image' as const, src: '/images/Others/20250807_204041.jpg' },
  { type: 'image' as const, src: '/images/Others/20250809_205457.jpg' },
]

function FallbackHero({ locale }: { locale: 'en' | 'fr' }) {
  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const prefersReducedMotion = usePrefersReducedMotion()
  const t = useTranslations('a11y')

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % FALLBACK_MEDIA.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isPlaying, prefersReducedMotion])

  const media = FALLBACK_MEDIA[current]

  return (
    <section className="relative flex h-[80vh] max-h-[750px] w-full items-center justify-center overflow-hidden">
      {/* Background media */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {media.type === 'video' ? (
            <video
              src={media.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <Image
              src={media.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              priority={current === 0}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Scrim band for header readability */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/70 via-black/40 to-transparent pointer-events-none z-10" />

      {/* Dark gradient overlay for bottom content */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/20 to-navy-900/80 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        <h1 className="font-heading text-3xl font-bold text-white drop-shadow-lg sm:text-4xl md:text-6xl lg:text-7xl">
          {locale === 'fr'
            ? 'Festival de Jazz de North Hatley'
            : 'North Hatley Jazz Festival'}
        </h1>
        <p className="mt-4 text-2xl font-semibold text-gold-300 drop-shadow-md md:text-4xl lg:text-5xl">
          {locale === 'fr'
            ? '6 au 9 Août 2026'
            : 'August 6–9, 2026'}
        </p>
      </div>

      {/* Scroll hint on mobile */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-center md:hidden pointer-events-none z-10" aria-hidden="true">
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDownIcon className="h-5 w-5 text-white/60" />
        </motion.div>
      </div>

      {/* Dot indicators + pause button */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-4 z-10">
        <div className="flex items-center gap-2">
          {FALLBACK_MEDIA.map((_, index) => (
            <button
              key={index}
              aria-label={`Slide ${index + 1}`}
              onClick={() => setCurrent(index)}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                index === current
                  ? 'w-8 bg-gold-500'
                  : 'w-2 bg-white/60 hover:bg-white/80'
              )}
            />
          ))}
        </div>
        <button
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? t('pauseCarousel') : t('playCarousel')}
          className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
        >
          {isPlaying ? (
            <PauseIcon className="h-4 w-4" />
          ) : (
            <PlayIcon className="h-4 w-4" />
          )}
        </button>
      </div>
    </section>
  )
}

function SlideMedia({ slide, priority }: { slide: HeroSlide; priority?: boolean }) {
  if (slide.mediaType === 'video' && slide.videoUrl) {
    return (
      <video
        src={slide.videoUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      />
    )
  }

  if (slide.image) {
    return (
      <SanityImage
        image={slide.image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        priority={priority}
      />
    )
  }

  return <div className="absolute inset-0 bg-navy-900" />
}

function PauseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  )
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}
