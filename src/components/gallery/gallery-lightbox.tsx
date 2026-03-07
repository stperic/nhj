'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { urlFor } from '@/sanity/image'
import { resolvePhotoMeta } from './photo-meta'
import type { GalleryPhoto } from '@/types/sanity'

interface GalleryLightboxProps {
  photos: GalleryPhoto[]
  initialIndex: number
  locale: 'en' | 'fr'
  onClose: () => void
}

export function GalleryLightbox({ photos, initialIndex, locale, onClose }: GalleryLightboxProps) {
  const t = useTranslations('gallery')
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const overlayRef = useRef<HTMLDivElement>(null)

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : photos.length - 1))
  }, [photos.length])

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < photos.length - 1 ? prev + 1 : 0))
  }, [photos.length])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      switch (e.key) {
        case 'Escape':
          onClose()
          break
        case 'ArrowLeft':
          goToPrevious()
          break
        case 'ArrowRight':
          goToNext()
          break
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, goToPrevious, goToNext])

  useEffect(() => {
    overlayRef.current?.focus()
  }, [])

  useEffect(() => {
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [])

  const photo = photos[currentIndex]
  const src = urlFor(photo.image)
    .width(1920)
    .quality(85)
    .auto('format')
    .url()

  const { credit, context } = resolvePhotoMeta(photo, locale)
  const counter = t('photoOf', { current: currentIndex + 1, total: photos.length })

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={counter}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 outline-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        aria-label={t('close')}
        className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Previous / Next */}
      {photos.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            aria-label={t('previous')}
            className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button
            onClick={goToNext}
            aria-label={t('next')}
            className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </>
      )}

      {/* Image */}
      <div className="relative h-[80vh] w-[90vw] max-w-5xl">
        <Image
          src={src}
          alt={credit || counter}
          fill
          className="object-contain"
          sizes="90vw"
          priority
        />
      </div>

      {/* Bottom bar: credit left, counter center, context right */}
      <div className="absolute bottom-6 left-4 right-4 flex items-center justify-between text-sm text-white">
        <span className="text-white/70">{credit || ''}</span>
        <span className="rounded-full bg-black/60 px-4 py-2 text-xs">{counter}</span>
        <span className="text-white/70 text-right">{context || ''}</span>
      </div>
    </div>
  )
}
