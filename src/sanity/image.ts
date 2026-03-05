import { createImageUrlBuilder } from '@sanity/image-url'
import { client } from './client'
import { projectId, dataset } from './env'

const builder = createImageUrlBuilder(client)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
  return builder.image(source)
}

/**
 * Build a CDN URL for a Sanity file asset.
 * Asset ref format: file-{id}-{extension}
 */
export function fileUrl(ref: string): string {
  const [, id, ext] = ref.split('-')
  return `https://cdn.sanity.io/files/${projectId}/${dataset}/${id}.${ext}`
}
