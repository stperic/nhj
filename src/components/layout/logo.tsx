import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LogoProps {
  variant?: 'color' | 'white'
  className?: string
  size?: 'default' | 'footer'
}

const SIZE_CLASSES = {
  default: 'w-[158px] lg:w-[211px]',
  footer: 'w-[190px] lg:w-[253px]',
} as const

export function Logo({ variant = 'color', className, size = 'default' }: LogoProps) {
  const src =
    variant === 'white'
      ? '/images/logos/monochrome/white.svg'
      : '/images/logos/main-logo-colored/jazz-main-color-logo.svg'

  return (
    <Image
      src={src}
      alt="North Hatley Jazz Festival"
      width={160}
      height={80}
      className={cn(SIZE_CLASSES[size], 'h-auto transition-all duration-300', className)}
      priority
    />
  )
}
