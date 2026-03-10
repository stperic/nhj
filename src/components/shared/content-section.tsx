'use client'

import type { PortableTextBlock } from '@portabletext/types'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Container } from '@/components/ui/container'
import { RichText } from '@/components/shared/rich-text'
import { SanityImage } from '@/components/shared/sanity-image'
import { ExternalLinkIcon } from '@/components/icons'
import { resolveLocalizedUrl } from '@/lib/localize'
import type { SanityImage as SanityImageType } from '@/types/sanity'

interface ContentSectionProps {
  id?: string
  title: string
  body?: PortableTextBlock[]
  abstractText?: string
  ctaLabel?: string
  ctaUrl?: string
  image?: SanityImageType
  imageRight?: boolean
  isDark?: boolean
  locale: string
}

export function ContentSection({
  id,
  title,
  body,
  abstractText,
  ctaLabel,
  ctaUrl,
  image,
  imageRight = true,
  isDark = false,
  locale,
}: ContentSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const resolvedUrl = resolveLocalizedUrl(ctaUrl, locale)
  const isExternal = ctaUrl ? !ctaUrl.startsWith('/') : false

  const textContent = (
    <div className="flex flex-col justify-center">
      <div className="mb-4 h-0.5 w-12 rounded-full bg-accent-500" />
      <h2
        id={id ? `${id}-heading` : undefined}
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
      ) : null}
      {ctaLabel && resolvedUrl && (
        <div className="mt-6">
          <a
            href={resolvedUrl}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-400"
          >
            {ctaLabel}
            {isExternal && <ExternalLinkIcon className="h-3.5 w-3.5" />}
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
      aria-labelledby={id ? `${id}-heading` : undefined}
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
