import { getTranslations } from 'next-intl/server'
import type { PortableTextBlock } from '@portabletext/types'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { RichText } from '@/components/shared/rich-text'

interface MediaKitLinkProps {
  content?: PortableTextBlock[]
  url?: string
}

export async function MediaKitLink({ content, url }: MediaKitLinkProps) {
  const t = await getTranslations('mediaKit')
  const tButtons = await getTranslations('buttons')

  if (!content?.length && !url) return null

  return (
    <section className="bg-primary-800 py-16 text-white">
      <Container className="max-w-3xl text-center">
        <SectionHeading
          title={t('mediaKitTitle')}
          className="[&_h2]:text-accent-400"
        />
        {content && content.length > 0 && (
          <RichText value={content} className="mb-8 text-lg text-white/90" />
        )}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-accent-500 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-600"
          >
            {tButtons('downloadMediaKit')}
          </a>
        )}
      </Container>
    </section>
  )
}
