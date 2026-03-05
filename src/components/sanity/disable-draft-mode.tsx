'use client'

import { useTransition } from 'react'
import { disableDraftMode } from '@/app/actions'
import { useIsPresentationTool } from 'next-sanity/hooks'

export function DisableDraftMode() {
  const [pending, startTransition] = useTransition()
  const isPresentationTool = useIsPresentationTool()

  // Only show when outside of Presentation Tool
  if (isPresentationTool) {
    return null
  }

  const disable = () => startTransition(() => disableDraftMode())

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {pending ? (
        <span className="rounded-full bg-primary-800 px-4 py-2 text-sm text-white">
          Exiting preview...
        </span>
      ) : (
        <button
          type="button"
          onClick={disable}
          className="rounded-full bg-primary-800 px-4 py-2 text-sm font-medium text-white shadow-lg transition-colors hover:bg-primary-700"
        >
          Exit preview
        </button>
      )}
    </div>
  )
}
