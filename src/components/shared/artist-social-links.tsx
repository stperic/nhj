import { cn } from '@/lib/utils'
import {
  GlobeIcon,
  InstagramIcon,
  SpotifyIcon,
  FacebookIcon,
  BandcampIcon,
} from '@/components/icons'

interface ArtistSocialLinksProps {
  artist: {
    name: string
    website?: string
    instagram?: string
    spotify?: string
    facebook?: string
    bandcamp?: string
  }
  iconClassName?: string
  className?: string
}

const LINK_CLASSES = 'text-primary-400 transition-colors hover:text-primary-600'

export function ArtistSocialLinks({ artist, iconClassName = 'h-5 w-5', className }: ArtistSocialLinksProps) {
  const links = [
    { url: artist.website, label: 'website', Icon: GlobeIcon },
    { url: artist.instagram, label: 'Instagram', Icon: InstagramIcon },
    { url: artist.spotify, label: 'Spotify', Icon: SpotifyIcon },
    { url: artist.facebook, label: 'Facebook', Icon: FacebookIcon },
    { url: artist.bandcamp, label: 'Bandcamp', Icon: BandcampIcon },
  ].filter((l) => l.url)

  if (links.length === 0) return null

  return (
    <div className={cn('flex gap-3', className)}>
      {links.map(({ url, label, Icon }) => (
        <a
          key={label}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASSES}
          aria-label={`${artist.name} ${label}`}
        >
          <Icon className={iconClassName} />
        </a>
      ))}
    </div>
  )
}
