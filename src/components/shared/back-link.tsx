import Link from 'next/link'
import { ArrowLeftIcon } from '@/components/icons'

interface BackLinkProps {
  href: string
  children: React.ReactNode
}

export function BackLink({ href, children }: BackLinkProps) {
  return (
    <div className="pt-6">
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-600 transition-colors hover:text-accent-700"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        {children}
      </Link>
    </div>
  )
}
