import { getTranslations } from 'next-intl/server'
import type { PortableTextBlock } from '@portabletext/types'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { RichText } from '@/components/shared/rich-text'

interface TeamJoinProps {
  content?: PortableTextBlock[]
}

export async function TeamJoin({ content }: TeamJoinProps) {
  const t = await getTranslations('team')

  if (!content || content.length === 0) return null

  return (
    <section className="py-16">
      <Container className="max-w-3xl text-center">
        <SectionHeading title={t('joinTitle')} />
        <RichText value={content} className="text-lg text-primary-700" />
      </Container>
    </section>
  )
}
