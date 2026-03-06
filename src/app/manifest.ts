import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Festival de Jazz de North Hatley',
    short_name: 'NHJ Festival',
    description: 'Festival de jazz annuel à North Hatley, Québec',
    start_url: '/fr',
    display: 'standalone',
    background_color: '#0a101d',
    theme_color: '#0a101d',
    icons: [
      {
        src: '/images/favicon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/images/favicon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
