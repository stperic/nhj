import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import type { PortableTextBlock } from '@portabletext/types'
import { urlFor } from '@/sanity/image'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { RichText } from '@/components/shared/rich-text'
import type { SanityImage } from '@/types/sanity'

interface FestivalStoryProps {
  content?: PortableTextBlock[]
  image?: SanityImage
}

export async function FestivalStory({ content, image }: FestivalStoryProps) {
  const t = await getTranslations('festival')

  if (!content || content.length === 0) return null

  const hasImage = !!image
  const imageSrc = hasImage
    ? urlFor(image).width(800).quality(80).url()
    : undefined

  return (
    <section className="bg-primary-900 py-16 text-white">
      <Container>
        <SectionHeading
          title={t('storyTitle')}
          className="[&_h2]:text-accent-400"
        />
        <div className={hasImage ? 'grid gap-10 lg:grid-cols-2 lg:gap-16' : 'mx-auto max-w-3xl'}>
          <RichText value={content} className="text-white/90" />
          {hasImage && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={imageSrc!} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
