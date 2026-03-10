'use client'

import { useState, useEffect, useCallback } from 'react'

interface Stat {
  label: string
  value: string
}

function getStats(): Stat[] {
  const stats: Stat[] = []

  const env = process.env.NEXT_PUBLIC_VERCEL_ENV || 'development'
  stats.push({ label: 'Environment', value: env })

  const hash = process.env.NEXT_PUBLIC_BUILD_HASH
  if (hash) stats.push({ label: 'Commit', value: hash })

  const buildTime = process.env.NEXT_PUBLIC_BUILD_TIME
  if (buildTime) {
    const d = new Date(buildTime)
    stats.push({
      label: 'Built',
      value: d.toLocaleString('en-CA', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
      }),
    })
  }

  const region = process.env.NEXT_PUBLIC_VERCEL_REGION
  if (region) stats.push({ label: 'Region', value: region })

  const url = process.env.NEXT_PUBLIC_VERCEL_URL
  if (url) stats.push({ label: 'Deployment', value: url })

  stats.push({ label: 'Viewport', value: `${window.innerWidth} \u00d7 ${window.innerHeight}` })
  stats.push({ label: 'Pixel ratio', value: `${window.devicePixelRatio}x` })

  return stats
}

export function BuildStats({ copyright }: { copyright: string }) {
  const [open, setOpen] = useState(false)
  const [stats, setStats] = useState<Stat[]>([])

  const handleDoubleClick = useCallback(() => {
    setOpen(true)
    setStats(getStats())
  }, [])

  useEffect(() => {
    if (!open) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [open])

  return (
    <>
      <p
        onDoubleClick={handleDoubleClick}
        className="cursor-default select-none font-body text-xs text-primary-400"
      >
        {copyright}
      </p>

      {open && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="mx-4 w-full max-w-sm rounded-xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary-800">
                Site Info
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-1 text-primary-400 transition-colors hover:bg-primary-100 hover:text-primary-600"
                aria-label="Close"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <dl className="space-y-2.5">
              {stats.map((s) => (
                <div key={s.label} className="flex gap-3">
                  <dt className="w-24 shrink-0 text-xs font-medium text-primary-400">{s.label}</dt>
                  <dd className="break-all text-xs text-primary-700">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </>
  )
}
