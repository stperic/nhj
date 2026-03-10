import { cn } from '@/lib/utils'

export function SectionHeading({
  id,
  title,
  subtitle,
  className,
  align = 'center',
}: {
  id?: string
  title: string
  subtitle?: string
  className?: string
  align?: 'left' | 'center'
}) {
  return (
    <div
      className={cn(
        'mb-10',
        align === 'center' && 'text-center',
        className
      )}
    >
      <h2 id={id} className="font-heading text-3xl text-primary-800 md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-lg text-primary-600">{subtitle}</p>
      )}
    </div>
  )
}
