import type { PortableTextBlock } from '@portabletext/types'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { RichText } from '@/components/shared/rich-text'

interface VisitSectionProps {
  title: string
  content?: PortableTextBlock[]
  variant?: 'light' | 'dark'
}

export function VisitSection({ title, content, variant = 'light' }: VisitSectionProps) {
  if (!content || content.length === 0) return null

  if (variant === 'dark') {
    return (
      <section className="bg-navy-800 py-16 text-white">
        <Container className="max-w-3xl">
          <SectionHeading title={title} className="[&_h2]:text-gold-400" />
          <RichText value={content} className="text-white/90" />
        </Container>
      </section>
    )
  }

  return (
    <section className="py-16">
      <Container className="max-w-3xl">
        <SectionHeading title={title} />
        <RichText value={content} className="text-navy-700" />
      </Container>
    </section>
  )
}
