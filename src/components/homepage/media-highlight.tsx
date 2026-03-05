import { SanityImage as SanityImageComponent } from '@/components/shared/sanity-image'
import type { SanityImage } from '@/types/sanity'
import { cn } from '@/lib/utils'

interface MediaHighlightProps {
  image?: SanityImage
  videoUrl?: string
}

export function MediaHighlight({ image, videoUrl }: MediaHighlightProps) {
  if (!image && !videoUrl) return null

  return (
    <section
      className="w-full overflow-hidden bg-primary-900"
      aria-label="Media highlight"
    >
      {/* 16:9 on desktop, ~9:16 portrait ratio on mobile */}
      <div
        className={cn(
          'relative w-full',
          // Taller on mobile (portrait-ish), 16:9 on md+
          'aspect-[3/4] sm:aspect-[4/3] md:aspect-video'
        )}
      >
        {videoUrl ? (
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
            aria-hidden="true"
          />
        ) : image ? (
          <SanityImageComponent
            image={image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        ) : null}

        {/* Subtle vignette overlay */}
        <div
          className="absolute inset-0 bg-radial-gradient pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 50%, rgba(17,27,48,0.35) 100%)',
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
