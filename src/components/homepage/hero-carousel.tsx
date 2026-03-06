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
  const t = useTranslations('a11y')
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

  const goToSlide = useCallback(
    (index: number) => {
      setCurrent(index)
    },
    []
  )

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

  // Reduced motion: show only the first slide, no animation
  if (prefersReducedMotion) {
    const slide = safeSlides[0]
    const heading = localizedField(slide as unknown as Record<string, unknown>, 'heading', locale) || defaultHeading
    const subheading = localizedField(slide as unknown as Record<string, unknown>, 'subheading', locale) || defaultSubheading
    const caption = localizedField(slide as unknown as Record<string, unknown>, 'caption', locale) as unknown as PortableTextBlock[] | undefined
    const captionColor = slide.captionColor

    return (
      <section className="relative h-[80vh] max-h-[750px] w-full overflow-hidden">
        <SlideMedia slide={slide} priority />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary-900/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            {heading && (
              <h1 className="font-heading text-3xl font-bold text-white drop-shadow-lg sm:text-4xl md:text-6xl lg:text-7xl">
                {heading}
              </h1>
            )}
            {subheading && (
              <p className="mt-4 text-xl text-surface drop-shadow-md md:text-2xl">
                {subheading}
              </p>
            )}
          </div>
        </div>
        <HeroButtons buttons={buttons} locale={locale} />
        {caption?.length && (
          <div
            className="absolute bottom-8 right-4 flex items-center h-8 text-sm drop-shadow-sm text-right [&_a]:underline"
            style={{ color: captionColor || 'rgba(255,255,255,0.5)' }}
          >
            <PortableText value={caption} />
          </div>
        )}
      </section>
    )
  }

  const slide = safeSlides[current]
  const heading = localizedField(slide as unknown as Record<string, unknown>, 'heading', locale) || defaultHeading
  const subheading = localizedField(slide as unknown as Record<string, unknown>, 'subheading', locale) || defaultSubheading
  const caption = localizedField(slide as unknown as Record<string, unknown>, 'caption', locale) as unknown as PortableTextBlock[] | undefined
  const captionColor = slide.captionColor
  const isVideo = !!(slide.video?.asset || slide.videoUrl)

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
          <div className="text-center px-4 max-w-4xl">
            {heading && (
              <h1 className="font-heading text-3xl font-bold text-white drop-shadow-lg sm:text-4xl md:text-6xl lg:text-7xl">
                {heading}
              </h1>
            )}
            {subheading && (
              <p className="mt-4 text-xl text-surface drop-shadow-md md:text-2xl">
                {subheading}
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Hero overlay buttons — left side */}
      <HeroButtons buttons={buttons} locale={locale} />

      {/* Caption — bottom right, above controls */}
      {caption?.length && (
        <AnimatePresence mode="wait">
          <motion.div
            key={`caption-${current}`}
            className="absolute bottom-8 right-4 flex items-center h-8 text-sm drop-shadow-sm text-right [&_a]:underline sm:right-6"
            style={{ color: captionColor || 'rgba(255,255,255,0.5)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <PortableText value={caption} />
          </motion.div>
        </AnimatePresence>
      )}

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
                    ? 'w-8 bg-accent-500'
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

          {/* Mute/Unmute button (only for video slides) */}
          {isVideo && (
            <button
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? t('unmuteVideo') : t('muteVideo')}
              className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isMuted ? (
                <SoundOffIcon className="h-4 w-4" />
              ) : (
                <SoundOnIcon className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      )}
    </section>
  )
}

function HeroButtons({ buttons, locale }: { buttons?: HeroButton[]; locale: 'en' | 'fr' }) {
  const visibleButtons = buttons?.filter((btn) => btn.visible !== false)
  if (!visibleButtons || visibleButtons.length === 0) return null

  return (
    <div className="absolute bottom-24 left-4 z-10 flex flex-col gap-3 sm:left-8 md:bottom-28 md:left-12">
      {visibleButtons.map((btn) => {
        const label = locale === 'fr' ? btn.label_fr : btn.label_en
        const url = locale === 'fr' ? btn.url_fr : btn.url_en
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

const FALLBACK_MEDIA = [
  { type: 'image' as const, src: '/images/Others/20250808_195432.jpg' },
  { type: 'video' as const, src: '/images/20250807_195718.mp4' },
  { type: 'image' as const, src: '/images/Others/20250809_170748.jpg' },
  { type: 'image' as const, src: '/images/Others/20250808_180925.jpg' },
  { type: 'image' as const, src: '/images/Others/20250810_172534.jpg' },
  { type: 'image' as const, src: '/images/Others/20250807_204041.jpg' },
  { type: 'image' as const, src: '/images/Others/20250809_205457.jpg' },
]

function FallbackHero({ locale }: { locale: 'en' | 'fr' }) {
  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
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
  const isVideo = media.type === 'video'

  return (
    <section className="relative flex h-[80vh] max-h-[750px] w-full items-center justify-center overflow-hidden bg-black">
      {/* Background media — crossfade */}
      <AnimatePresence>
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          {media.type === 'video' ? (
            <video
              src={media.src}
              autoPlay
              muted={isMuted}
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
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-900/20 to-primary-900/80 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        <h1 className="font-heading text-3xl font-bold text-white drop-shadow-lg sm:text-4xl md:text-6xl lg:text-7xl">
          {locale === 'fr'
            ? 'Festival de Jazz de North Hatley'
            : 'North Hatley Jazz Festival'}
        </h1>
        <p className="mt-4 text-2xl font-semibold text-accent-300 drop-shadow-md md:text-4xl lg:text-5xl">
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

      {/* Dot indicators + pause + mute buttons */}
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
                  ? 'w-8 bg-accent-500'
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
        {isVideo && (
          <button
            onClick={() => setIsMuted((m) => !m)}
            aria-label={isMuted ? t('unmuteVideo') : t('muteVideo')}
            className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          >
            {isMuted ? (
              <SoundOffIcon className="h-4 w-4" />
            ) : (
              <SoundOnIcon className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
    </section>
  )
}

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
        priority={priority}
      />
    )
  }

  return <div className="absolute inset-0 bg-primary-900" />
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

function SoundOnIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.5v7a4.49 4.49 0 002.5-3.5zM14 3.23v2.06a6.51 6.51 0 010 13.42v2.06A8.51 8.51 0 0014 3.23z" />
    </svg>
  )
}

function SoundOffIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.5 12A4.5 4.5 0 0014 8.5v2.09l2.44 2.44c.03-.17.06-.34.06-.53zm2.5 0a6.5 6.5 0 01-.54 2.6l1.54 1.54A8.46 8.46 0 0021 12a8.51 8.51 0 00-7-8.77v2.06A6.51 6.51 0 0119 12zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.46 8.46 0 003.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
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
