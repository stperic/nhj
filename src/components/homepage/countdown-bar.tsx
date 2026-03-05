'use client'

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'

interface CountdownBarProps {
  startDate: string
  endDate: string
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeLeft(targetDate: Date): TimeLeft {
  const diff = targetDate.getTime() - Date.now()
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

function getFestivalState(startDate: Date, endDate: Date): FestivalState {
  const now = Date.now()
  if (now < startDate.getTime()) return 'before'
  if (now <= endDate.getTime()) return 'during'
  return 'after'
}

export function CountdownBar({ startDate, endDate }: CountdownBarProps) {
  const t = useTranslations('countdown')
  const start = new Date(startDate)
  const end = new Date(endDate)

  const [mounted, setMounted] = useState(false)
  const [state, setState] = useState<FestivalState>('before')
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const tick = () => {
      const newState = getFestivalState(start, end)
      setState(newState)
      if (newState === 'before') {
        setTimeLeft(getTimeLeft(start))
      }
    }

    tick()
    setMounted(true)
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate])

  return (
    <div
      className="w-full bg-primary-800 py-3"
      aria-live="polite"
      aria-atomic="true"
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
                  <span className="text-accent-400 text-xl font-bold select-none">:</span>
                )}
              </div>
            ))}
          </div>
        )}

        {mounted && state === 'during' && (
          <div className="flex items-center gap-3">
            <span
              className="inline-block h-3 w-3 rounded-full bg-accent-400 animate-pulse"
              aria-hidden="true"
            />
            <p className="text-base font-semibold text-accent-400 sm:text-lg">
              {t('happeningNow')}
            </p>
            <span
              className="inline-block h-3 w-3 rounded-full bg-accent-400 animate-pulse"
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
      <span className="font-heading text-2xl font-bold tabular-nums text-accent-400 sm:text-3xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-xs uppercase tracking-widest text-primary-200 mt-0.5">
        {label}
      </span>
    </div>
  )
}
