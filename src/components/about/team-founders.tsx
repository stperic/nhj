import { getTranslations } from 'next-intl/server'
import type { PortableTextBlock } from '@portabletext/types'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { RichText } from '@/components/shared/rich-text'

interface TeamFoundersProps {
  content?: PortableTextBlock[]
}

export async function TeamFounders({ content }: TeamFoundersProps) {
  const t = await getTranslations('team')

  if (!content || content.length === 0) return null

  return (
    <section className="bg-primary-800 py-16 text-white">
      <Container className="max-w-3xl text-center">
        <SectionHeading
          title={t('foundersTitle')}
          className="[&_h2]:text-accent-400"
        />
        <RichText value={content} className="text-lg text-white/90" />
      </Container>
    </section>
  )
}
