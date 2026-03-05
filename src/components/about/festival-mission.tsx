import { getTranslations } from 'next-intl/server'
import type { PortableTextBlock } from '@portabletext/types'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { RichText } from '@/components/shared/rich-text'

interface FestivalMissionProps {
  content?: PortableTextBlock[]
}

export async function FestivalMission({ content }: FestivalMissionProps) {
  const t = await getTranslations('festival')

  if (!content || content.length === 0) return null

  return (
    <section className="bg-surface-dark py-16">
      <Container className="max-w-3xl text-center">
        <SectionHeading
          title={t('missionTitle')}
          className="[&_h2]:text-accent-500"
        />
        <RichText value={content} className="text-lg text-primary-700" />
      </Container>
    </section>
  )
}
