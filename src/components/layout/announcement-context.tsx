'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

interface AnnouncementBannerContextValue {
  height: number
  setHeight: (h: number) => void
}

const AnnouncementBannerContext = createContext<AnnouncementBannerContextValue>({
  height: 0,
  setHeight: () => {},
})

export function AnnouncementBannerProvider({ children }: { children: ReactNode }) {
  const [height, setHeight] = useState(0)
  return (
    <AnnouncementBannerContext.Provider value={{ height, setHeight }}>
      {children}
    </AnnouncementBannerContext.Provider>
  )
}

export function useAnnouncementBanner() {
  return useContext(AnnouncementBannerContext)
}
