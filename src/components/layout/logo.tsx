import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LogoProps {
  variant?: 'color' | 'white'
  className?: string
}

export function Logo({ variant = 'color', className }: LogoProps) {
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
      className={cn('w-[158px] lg:w-[211px] h-auto transition-all duration-300', className)}
      priority
    />
  )
}
