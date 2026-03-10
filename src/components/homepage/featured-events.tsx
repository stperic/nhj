'use client'

import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { SectionHeading } from '@/components/shared/section-heading'
import { EventCard } from '@/components/shared/event-card'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import type { Event } from '@/types/sanity'
import { cn } from '@/lib/utils'

interface FeaturedEventsProps {
  events: Event[]
  titleOverride?: string
}

export function FeaturedEvents({ events, titleOverride }: FeaturedEventsProps) {
  const t = useTranslations('sections')
  const tBtn = useTranslations('buttons')
  const scrollRef = useRef<HTMLDivElement>(null)
  const title = titleOverride || t('featuredEvents')

  if (!events || events.length === 0) return null

  return (
    <section className="py-10 md:py-14" aria-labelledby="featured-events-heading">
      <Container>
        <SectionHeading
          title={title}
        />
      </Container>

      {/* Horizontal scroll container */}
      <div
        ref={scrollRef}
        className={cn(
          'flex gap-5 overflow-x-auto px-4 pb-4 pt-2',
          'snap-x snap-mandatory',
          'scrollbar-thin scrollbar-thumb-primary-300 scrollbar-track-transparent',
          // Full-bleed from container edge on wider screens
          'sm:px-6 lg:px-8',
          // Hide scrollbar visually but keep functional
          '[&::-webkit-scrollbar]:h-1.5',
          '[&::-webkit-scrollbar-track]:bg-transparent',
          '[&::-webkit-scrollbar-thumb]:rounded-full',
          '[&::-webkit-scrollbar-thumb]:bg-primary-300/60'
        )}
        role="list"
        aria-label={title}
      >
        {events.map((event) => (
          <div
            key={event._id}
            className="snap-start shrink-0"
            role="listitem"
          >
            <EventCard event={event} />
          </div>
        ))}

        {/* CTA card at the end */}
        <div className="snap-start shrink-0 flex w-56 items-center justify-center rounded-xl border-2 border-dashed border-primary-300 bg-white/50 p-6">
          <Button href="/program" variant="secondary">
            {tBtn('seeProgram')}
          </Button>
        </div>
      </div>

      {/* Standalone CTA below on small screens where it's less visible in the scroll */}
      <Container className="mt-8 flex justify-center">
        <Button href="/program" variant="primary">
          {tBtn('seeProgram')}
        </Button>
      </Container>
    </section>
  )
}
