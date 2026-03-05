import { cn } from '@/lib/utils'
import { Link } from '@/i18n/navigation'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps {
  children: React.ReactNode
  variant?: ButtonVariant
  href?: string
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-gold-500 text-white hover:bg-gold-600 focus-visible:ring-gold-500',
  secondary:
    'bg-navy-800 text-white hover:bg-navy-700 focus-visible:ring-navy-500',
  ghost:
    'bg-transparent text-navy-800 hover:bg-navy-100 focus-visible:ring-navy-500',
}

export function Button({
  children,
  variant = 'primary',
  href,
  className,
  onClick,
  type = 'button',
  disabled,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
    variantStyles[variant],
    className
  )

  if (href) {
    return (
      <Link href={href as '/'} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
