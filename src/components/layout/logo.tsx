import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LogoProps {
  variant?: 'color' | 'white' | 'dark-color'
  shape?: 'main' | 'circle'
  className?: string
  size?: 'default' | 'footer'
}

const DEFAULT_SIZE = {
  main: {
    default: 'w-[120px] lg:w-[160px]',
    footer: 'w-[140px] lg:w-[180px]',
  },
  circle: {
    default: 'w-[80px] lg:w-[100px]',
    footer: 'w-[120px] lg:w-[140px]',
  },
} as const

const LOGO_SRC = {
  main: {
    white: '/images/logos/main_white.svg',
    color: '/images/logos/main_light_color.svg',
    'dark-color': '/images/logos/main_dark_color.svg',
  },
  circle: {
    white: '/images/logos/circle_white.svg',
    color: '/images/logos/circle_light_color.svg',
    'dark-color': '/images/logos/circle_dark_color.svg',
  },
} as const

export function Logo({ variant = 'color', shape = 'main', className, size = 'default' }: LogoProps) {
  const src = LOGO_SRC[shape][variant]
  const isCircle = shape === 'circle'

  return (
    <Image
      src={src}
      alt="North Hatley Jazz Festival"
      width={isCircle ? 100 : 130}
      height={isCircle ? 100 : 78}
      className={cn('h-auto', className ?? DEFAULT_SIZE[shape][size])}
      priority
      unoptimized
    />
  )
}
