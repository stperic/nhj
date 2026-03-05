import { getTranslations } from 'next-intl/server'
import type { PortableTextBlock } from '@portabletext/types'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { RichText } from '@/components/shared/rich-text'

interface MediaPressProps {
  content?: PortableTextBlock[]
}

export async function MediaPress({ content }: MediaPressProps) {
  const t = await getTranslations('mediaKit')

  if (!content || content.length === 0) return null

  return (
    <section className="py-16">
      <Container className="max-w-3xl">
        <SectionHeading title={t('pressTitle')} />
        <RichText value={content} className="text-primary-700" />
      </Container>
    </section>
  )
}
