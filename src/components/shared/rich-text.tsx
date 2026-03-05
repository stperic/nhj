import { PortableText } from '@portabletext/react'
import type { PortableTextBlock } from '@portabletext/types'
import { cn } from '@/lib/utils'

interface RichTextProps {
  value?: PortableTextBlock[]
  className?: string
}

const components = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mb-4 last:mb-0">{children}</p>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="font-heading mb-4 mt-8 text-2xl font-bold first:mt-0">{children}</h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="font-heading mb-3 mt-6 text-xl font-semibold first:mt-0">{children}</h3>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="mb-4 ml-6 list-disc space-y-1">{children}</ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="mb-4 ml-6 list-decimal space-y-1">{children}</ol>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em>{children}</em>
    ),
    link: ({ value, children }: { value?: { href: string }; children?: React.ReactNode }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent-600 underline transition-colors hover:text-accent-700"
      >
        {children}
      </a>
    ),
  },
}

export function RichText({ value, className }: RichTextProps) {
  if (!value || value.length === 0) return null

  return (
    <div className={cn('leading-relaxed', className)}>
      <PortableText value={value} components={components} />
    </div>
  )
}
