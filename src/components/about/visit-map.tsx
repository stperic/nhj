import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'

interface VisitMapProps {
  embedUrl?: string
}

export async function VisitMap({ embedUrl }: VisitMapProps) {
  const t = await getTranslations('visit')

  if (!embedUrl) return null

  return (
    <section className="py-16">
      <Container>
        <SectionHeading title={t('mapTitle')} />
        <div className="overflow-hidden rounded-2xl">
          <iframe
            src={embedUrl}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps — North Hatley"
          />
        </div>
      </Container>
    </section>
  )
}
