import type { EditionArchive } from '@/types/edition-archive'

export const availableYears = [2025] as const

export type AvailableYear = (typeof availableYears)[number]

const loaders: Record<AvailableYear, () => Promise<EditionArchive>> = {
  2025: () => import('./2025').then((m) => m.default),
}

export async function getEditionArchive(year: number): Promise<EditionArchive | null> {
  if (!availableYears.includes(year as AvailableYear)) return null
  return loaders[year as AvailableYear]()
}

export function getAllEditionYears(): number[] {
  return [...availableYears]
}
