import type { PortableTextBlock } from '@portabletext/types'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { RichText } from '@/components/shared/rich-text'

interface VisitSectionProps {
  title: string
  content?: PortableTextBlock[]
  variant?: 'light' | 'dark'
  children?: React.ReactNode
}

export function VisitSection({ title, content, variant = 'light', children }: VisitSectionProps) {
  const hasContent = (content && content.length > 0) || children
  if (!hasContent) return null

  if (variant === 'dark') {
    return (
      <section className="bg-primary-800 py-16 text-white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading title={title} className="[&_h2]:text-accent-400" />
            {content && content.length > 0 && (
              <RichText value={content} className="text-white/90" />
            )}
          </div>
          {children}
        </Container>
      </section>
    )
  }

  return (
    <section className="py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading title={title} />
          {content && content.length > 0 && (
            <RichText value={content} className="text-primary-700" />
          )}
        </div>
        {children}
      </Container>
    </section>
  )
}
