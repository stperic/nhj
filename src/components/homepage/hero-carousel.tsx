'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import Image from 'next/image'
import { SanityImage } from '@/components/shared/sanity-image'
import { fileUrl } from '@/sanity/image'
import { localizedField } from '@/lib/localize'
import { PortableText } from '@portabletext/react'
import type { PortableTextBlock } from '@portabletext/types'
import type { HeroSlide, HeroButton } from '@/types/sanity'
import { cn } from '@/lib/utils'
import { ChevronDownIcon, PauseIcon, PlayIcon, SoundOnIcon, SoundOffIcon } from '@/components/icons'

interface HeroCarouselProps {
  slides?: HeroSlide[]
  buttons?: HeroButton[]
  autoplay?: boolean
  transitionInterval?: number
  defaultHeading_en?: string
  defaultHeading_fr?: string
  defaultSubheading_en?: string
  defaultSubheading_fr?: string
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

// ── Shared sub-components ────────────────────────────

function ScrollHint() {
  return (
    <div className="absolute bottom-2 left-0 right-0 flex justify-center md:hidden pointer-events-none" aria-hidden="true">
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDownIcon className="h-5 w-5 text-white/60" />
      </motion.div>
    </div>
  )
}

interface CarouselControlsProps {
  count: number
  current: number
  isPlaying: boolean
  isVideo: boolean
  isMuted: boolean
  onSelect: (index: number) => void
  onTogglePlay: () => void
  onToggleMute: () => void
  className?: string
}

function CarouselControls({
  count,
  current,
  isPlaying,
  isVideo,
  isMuted,
  onSelect,
  onTogglePlay,
  onToggleMute,
  className,
}: CarouselControlsProps) {
  const t = useTranslations('a11y')

  if (count <= 1) return null

  return (
    <div className={cn('absolute bottom-8 left-0 right-0 flex items-center justify-center gap-4', className)}>
      <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            role="tab"
            aria-selected={index === current}
            aria-label={`Slide ${index + 1}`}
            onClick={() => onSelect(index)}
            className={cn(
              'h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
              index === current
                ? 'w-8 bg-accent-500'
                : 'w-2 bg-white/60 hover:bg-white/80'
            )}
          />
        ))}
      </div>

      <button
        onClick={onTogglePlay}
        aria-label={isPlaying ? t('pauseCarousel') : t('playCarousel')}
        className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      {isVideo && (
        <button
          onClick={onToggleMute}
          aria-label={isMuted ? t('unmuteVideo') : t('muteVideo')}
          className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {isMuted ? <SoundOffIcon /> : <SoundOnIcon />}
        </button>
      )}
    </div>
  )
}

function HeroOverlayText({ heading, subheading }: { heading?: string; subheading?: string }) {
  return (
    <div className="text-center px-4 max-w-4xl">
      {heading && (
        <h1 className="font-heading text-3xl font-bold text-white drop-shadow-lg sm:text-4xl md:text-6xl lg:text-7xl">
          {heading}
        </h1>
      )}
      {subheading && (
        <p className="mt-4 text-2xl font-bold text-white drop-shadow-md md:text-3xl">
          {subheading}
        </p>
      )}
    </div>
  )
}

// ── Main export ──────────────────────────────────────

export function HeroCarousel({
  slides,
  buttons,
  autoplay = true,
  transitionInterval = 5,
  defaultHeading_en,
  defaultHeading_fr,
  defaultSubheading_en,
  defaultSubheading_fr,
}: HeroCarouselProps) {
  const locale = useLocale() as 'en' | 'fr'
  const safeSlides = slides ?? []
  const defaultMs = (transitionInterval ?? 5) * 1000
  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(autoplay ?? true)
  const [isMuted, setIsMuted] = useState(true)
  const prefersReducedMotion = usePrefersReducedMotion()

  const slideCount = safeSlides.length
  const currentSlideHasVideo = !!(safeSlides[current]?.video?.asset || safeSlides[current]?.videoUrl)
  const isFullVideo = currentSlideHasVideo && safeSlides[current]?.duration === 0

  const goToSlide = useCallback((index: number) => setCurrent(index), [])

  const advanceSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slideCount)
  }, [slideCount])

  // Auto-advance: skip interval when current slide is a full-video slide (onEnded handles it)
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion || slideCount <= 1 || isFullVideo) return
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slideCount)
    }, defaultMs)
    return () => clearInterval(interval)
  }, [isPlaying, prefersReducedMotion, slideCount, defaultMs, isFullVideo])

  if (safeSlides.length === 0) {
    return <FallbackHero locale={locale} />
  }

  const defaultHeading = locale === 'fr' ? defaultHeading_fr : defaultHeading_en
  const defaultSubheading = locale === 'fr' ? defaultSubheading_fr : defaultSubheading_en

  const slide = prefersReducedMotion ? safeSlides[0] : safeSlides[current]
  const heading = localizedField(slide as unknown as Record<string, unknown>, 'heading', locale) || defaultHeading
  const subheading = localizedField(slide as unknown as Record<string, unknown>, 'subheading', locale) || defaultSubheading
  const caption = localizedField(slide as unknown as Record<string, unknown>, 'caption', locale) as unknown as PortableTextBlock[] | undefined
  const captionColor = slide.captionColor
  const isVideo = !!(slide.video?.asset || slide.videoUrl)

  // Reduced motion: show only the first slide, no animation
  if (prefersReducedMotion) {
    return (
      <section className="relative h-[80vh] max-h-[750px] w-full overflow-hidden">
        <SlideMedia slide={slide} priority />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary-900/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <HeroOverlayText heading={heading} subheading={subheading} />
        </div>
        <HeroButtons buttons={buttons} locale={locale} />
        {caption?.length && (
          <div
            className="absolute bottom-2 right-4 flex items-center h-8 text-base text-white drop-shadow-lg text-right [&_a]:underline"
          >
            <PortableText value={caption} />
          </div>
        )}
      </section>
    )
  }

  return (
    <section
      className="relative h-[80vh] max-h-[750px] w-full overflow-hidden bg-black"
      aria-label="Hero carousel"
    >
      {/* Slides — crossfade (no mode="wait" so both render simultaneously) */}
      <AnimatePresence>
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          <SlideMedia slide={slide} priority={current === 0} muted={isMuted} onEnded={isFullVideo ? advanceSlide : undefined} />
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient overlay for bottom text */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary-900/70 pointer-events-none" />

      {/* Slide text — only animates when text actually changes */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${heading}-${subheading}`}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        >
          <HeroOverlayText heading={heading} subheading={subheading} />
        </motion.div>
      </AnimatePresence>

      {/* Hero overlay buttons — left side */}
      <HeroButtons buttons={buttons} locale={locale} />

      {/* Caption — bottom right, above controls */}
      {caption?.length && (
        <AnimatePresence mode="wait">
          <motion.div
            key={`caption-${current}`}
            className="absolute bottom-2 right-4 flex items-center h-8 text-base text-white drop-shadow-lg text-right [&_a]:underline sm:right-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <PortableText value={caption} />
          </motion.div>
        </AnimatePresence>
      )}

      <ScrollHint />

      <CarouselControls
        count={slideCount}
        current={current}
        isPlaying={isPlaying}
        isVideo={isVideo}
        isMuted={isMuted}
        onSelect={goToSlide}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onToggleMute={() => setIsMuted((m) => !m)}
      />
    </section>
  )
}

// ── Hero buttons ─────────────────────────────────────

function HeroButtons({ buttons, locale }: { buttons?: HeroButton[]; locale: 'en' | 'fr' }) {
  const visibleButtons = buttons?.filter((btn) => btn.visible !== false)
  if (!visibleButtons || visibleButtons.length === 0) return null

  return (
    <div className="absolute bottom-24 z-10 flex flex-col gap-3 md:bottom-28 left-4 sm:left-6 lg:left-[max(2rem,calc((100%-80rem)/2+2rem))]">
      {visibleButtons.map((btn) => {
        const label = localizedField(btn, 'label', locale)
        const url = localizedField(btn, 'url', locale)
        const customStyle: React.CSSProperties = {}
        if (btn.color) customStyle.backgroundColor = btn.color
        if (btn.textColor) customStyle.color = btn.textColor

        return (
          <a
            key={btn._key}
            href={url}
            target={url.startsWith('http') ? '_blank' : undefined}
            rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            style={Object.keys(customStyle).length > 0 ? customStyle : undefined}
          >
            {label}
            <ExternalArrowIcon className="h-3.5 w-3.5" />
          </a>
        )
      })}
    </div>
  )
}

function ExternalArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
  )
}

// ── Fallback hero (no Sanity slides) ─────────────────

function FallbackHero({ locale }: { locale: 'en' | 'fr' }) {
  return (
    <section className="relative flex h-[80vh] max-h-[750px] w-full items-center justify-center overflow-hidden bg-primary-900">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-800 via-primary-900 to-black" />
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        <h1 className="font-heading text-3xl font-bold text-white drop-shadow-lg sm:text-4xl md:text-6xl lg:text-7xl">
          {locale === 'fr'
            ? 'Festival de Jazz de North Hatley'
            : 'North Hatley Jazz Festival'}
        </h1>
      </div>
      <ScrollHint />
    </section>
  )
}

// ── Slide media renderer ─────────────────────────────

function SlideMedia({ slide, priority, muted = true, onEnded }: { slide: HeroSlide; priority?: boolean; muted?: boolean; onEnded?: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  // Ensure muted + autoplay work reliably across browsers
  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    el.muted = muted
    el.play().catch(() => {
      // Browser blocked autoplay — mute and retry
      el.muted = true
      el.play().catch(() => {})
    })
  }, [muted])

  // Resolve video URL: new file field takes precedence, fall back to legacy videoUrl
  const videoSrc = slide.video?.asset?._ref
    ? fileUrl(slide.video.asset._ref)
    : slide.videoUrl

  if (videoSrc) {
    return (
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        loop={!onEnded}
        playsInline
        preload="metadata"
        onEnded={onEnded}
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
        style={slide.imageAlign ? { objectPosition: slide.imageAlign } : undefined}
        priority={priority}
      />
    )
  }

  return <div className="absolute inset-0 bg-primary-900" />
}
