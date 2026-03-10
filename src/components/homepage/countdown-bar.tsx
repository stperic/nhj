'use client'

import { useState, useEffect } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { formatTime } from '@/lib/format-date'
import { eventHref } from '@/lib/routes'

interface CountdownEvent {
  _id: string
  title_en: string
  title_fr: string
  slug?: { current: string }
  startTime: string
  endTime?: string
}

interface CountdownBarProps {
  startDate: string
  endDate: string
  testDateTime?: string
  events?: CountdownEvent[]
  timezone?: string
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeLeft(targetDate: Date, now: number): TimeLeft {
  const diff = targetDate.getTime() - now
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }

  const totalSeconds = Math.floor(diff / 1000)
  const seconds = totalSeconds % 60
  const totalMinutes = Math.floor(totalSeconds / 60)
  const minutes = totalMinutes % 60
  const totalHours = Math.floor(totalMinutes / 60)
  const hours = totalHours % 24
  const days = Math.floor(totalHours / 24)

  return { days, hours, minutes, seconds }
}

type FestivalState = 'before' | 'during' | 'after'

function getFestivalState(startDate: Date, endDate: Date, now: number): FestivalState {
  if (now < startDate.getTime()) return 'before'
  if (now <= endDate.getTime()) return 'during'
  return 'after'
}

const THREE_HOURS = 3 * 60 * 60 * 1000
const ROTATE_INTERVAL = 3000

interface UpcomingSlot {
  event: CountdownEvent
  label: 'nowPlaying' | 'nextUp' | 'tomorrow'
}

function getUpcomingSlots(events: CountdownEvent[], now: number): UpcomingSlot[] {
  const slots: UpcomingSlot[] = []
  const todayStr = new Date(now).toDateString()

  // Currently playing events
  for (const e of events) {
    const eventStart = new Date(e.startTime).getTime()
    const eventEnd = e.endTime ? new Date(e.endTime).getTime() : eventStart + 3600000
    if (eventStart <= now && now <= eventEnd) {
      slots.push({ event: e, label: 'nowPlaying' })
    }
  }

  // Events starting within the next 3 hours
  for (const e of events) {
    const eventStart = new Date(e.startTime).getTime()
    if (eventStart > now && eventStart <= now + THREE_HOURS) {
      slots.push({ event: e, label: 'nextUp' })
    }
  }

  // If no slots yet, find the next future event
  if (slots.length === 0) {
    const next = events.find(e => new Date(e.startTime).getTime() > now)
    if (next) {
      const isToday = new Date(next.startTime).toDateString() === todayStr
      slots.push({ event: next, label: isToday ? 'nextUp' : 'tomorrow' })
    }
  }

  return slots
}

export function CountdownBar({ startDate, endDate, testDateTime, events, timezone }: CountdownBarProps) {
  const t = useTranslations('countdown')
  const locale = useLocale() as 'en' | 'fr'
  const start = new Date(startDate)
  const end = new Date(endDate)
  const testNow = testDateTime ? new Date(testDateTime).getTime() : null

  const [mounted, setMounted] = useState(false)
  const [state, setState] = useState<FestivalState>('before')
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [slots, setSlots] = useState<UpcomingSlot[]>([])
  const [activeIndex, setActiveIndex] = useState(0)

  // Festival state + event slot computation (every second)
  useEffect(() => {
    const tick = () => {
      const now = testNow ?? Date.now()
      const newState = getFestivalState(start, end, now)
      setState(newState)
      if (newState === 'before') {
        setTimeLeft(getTimeLeft(start, now))
      }
      if (newState === 'during' && events?.length) {
        setSlots(getUpcomingSlots(events, now))
      }
    }

    tick()
    setMounted(true)
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate])

  // Rotate through slots every 3 seconds
  useEffect(() => {
    if (slots.length <= 1) {
      setActiveIndex(0)
      return
    }
    const id = setInterval(() => {
      setActiveIndex(i => (i + 1) % slots.length)
    }, ROTATE_INTERVAL)
    return () => clearInterval(id)
  }, [slots.length])

  // Reset index when slots change to avoid stale index
  useEffect(() => {
    setActiveIndex(i => (slots.length > 0 ? i % slots.length : 0))
  }, [slots])

  const currentSlot = slots[activeIndex] ?? null
  const eventTitle = currentSlot
    ? (locale === 'fr' ? currentSlot.event.title_fr : currentSlot.event.title_en)
    : null

  return (
    <div
      className="w-full bg-primary-800 py-3"
      role="timer"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4">
        {(!mounted || state === 'before') && (
          <div className="flex items-center gap-4 sm:gap-8">
            {(
              [
                { value: timeLeft.days, label: t('days') },
                { value: timeLeft.hours, label: t('hours') },
                { value: timeLeft.minutes, label: t('minutes') },
                { value: timeLeft.seconds, label: t('seconds') },
              ] as { value: number; label: string }[]
            ).map(({ value, label }, index) => (
              <div key={label} className="flex items-center gap-4 sm:gap-8">
                <TimeUnit value={value} label={label} />
                {index < 3 && (
                  <span className="text-white text-xl font-bold select-none">:</span>
                )}
              </div>
            ))}
          </div>
        )}

        {mounted && state === 'during' && (
          <div className="flex items-center gap-2 sm:gap-3">
            <span
              className="inline-block h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-green-500 animate-pulse"
              aria-hidden="true"
            />
            {currentSlot && eventTitle ? (
              <Link
                key={currentSlot.event._id}
                href={eventHref(currentSlot.event) as '/'}
                className="group flex items-center gap-2 sm:gap-3 animate-fade-in"
              >
                <span className="text-xs font-medium uppercase tracking-wider text-primary-200 sm:text-base lg:text-lg">
                  {t(currentSlot.label)}
                </span>
                <span className="text-base font-bold text-white sm:text-2xl lg:text-3xl group-hover:text-accent-400 transition-colors">
                  {eventTitle}
                </span>
                <span className="text-sm font-medium text-accent-400 sm:text-lg lg:text-xl">
                  {formatTime(currentSlot.event.startTime, locale, timezone)}
                </span>
              </Link>
            ) : (
              <p className="text-base font-semibold text-accent-400 sm:text-lg">
                {t('happeningNow')}
              </p>
            )}
            <span
              className="inline-block h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-green-500 animate-pulse"
              aria-hidden="true"
            />
          </div>
        )}

        {mounted && state === 'after' && (
          <p className="text-base font-semibold text-surface sm:text-lg">
            {t('seeYouNextYear')}
          </p>
        )}
      </div>
    </div>
  )
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[3rem]">
      <span className="font-heading text-2xl font-bold tabular-nums text-white sm:text-3xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-xs uppercase tracking-widest text-primary-200 mt-0.5">
        {label}
      </span>
    </div>
  )
}
