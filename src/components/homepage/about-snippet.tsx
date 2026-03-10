import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { PortableText } from '@/components/shared/portable-text'
import type { PortableTextBlock } from '@portabletext/types'

interface AboutSnippetProps {
  content: PortableTextBlock[] | null
  locale: string
  titleOverride?: string
}

export async function AboutSnippet({ content, locale, titleOverride }: AboutSnippetProps) {
  const t = await getTranslations('buttons')

  if (!content) return null

  const title = titleOverride || (locale === 'fr' ? 'À propos du festival' : 'About the Festival')

  return (
    <section
      className="py-10 md:py-14"
      aria-labelledby="about-heading"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left: content */}
          <div>
            <h2
              id="about-heading"
              className="font-heading text-3xl text-primary-800 md:text-4xl lg:text-5xl mb-6"
            >
              {title}
            </h2>

            <div className="prose-like max-w-none">
              <PortableText value={content} />
            </div>

            <div className="mt-8">
              <Button href="/about" variant="primary">
                {t('learnMore')}
              </Button>
            </div>
          </div>

          {/* Right: decorative element */}
          <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
            <DecorativeElement />
          </div>
        </div>
      </Container>
    </section>
  )
}

function DecorativeElement() {
  return (
    <div className="relative w-full max-w-sm aspect-square">
      {/* Layered geometric decorative shapes evoking jazz / North Hatley */}
      <div className="absolute inset-0 rounded-full border-2 border-accent-300/40" />
      <div className="absolute inset-8 rounded-full border-2 border-accent-400/50" />
      <div className="absolute inset-16 rounded-full bg-primary-800/5 border-2 border-primary-200" />

      {/* Musical note SVG centred */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 80 100"
          className="h-24 w-24 text-accent-500 opacity-70"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M29 72a12 12 0 1 0 0 24 12 12 0 0 0 0-24ZM65 60a12 12 0 1 0 0 24 12 12 0 0 0 0-24ZM29 72V16l36-12v56" />
        </svg>
      </div>

      {/* Corner accent dots */}
      <div className="absolute top-4 right-4 h-3 w-3 rounded-full bg-accent-400" />
      <div className="absolute bottom-4 left-4 h-3 w-3 rounded-full bg-accent-400" />
      <div className="absolute top-4 left-4 h-2 w-2 rounded-full bg-primary-300" />
      <div className="absolute bottom-4 right-4 h-2 w-2 rounded-full bg-primary-300" />
    </div>
  )
}
