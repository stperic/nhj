import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { Button } from '@/components/ui/button'
import { DaySchedule } from '@/components/program/day-schedule'
import type { ProgramDay } from '@/types/sanity'

interface ProgramCtaProps {
  days: ProgramDay[]
  titleOverride?: string
}

export async function ProgramCta({ days, titleOverride }: ProgramCtaProps) {
  const t = await getTranslations('program')
  const tBtn = await getTranslations('buttons')

  return (
    <section className="py-10 md:py-14" aria-labelledby="program-heading">
      <Container>
        <SectionHeading title={titleOverride || t('scheduleTitle')} />
        <DaySchedule days={days} />
        <div className="mt-12 flex justify-center">
          <Button href="/program" variant="primary">
            {tBtn('seeProgram')}
          </Button>
        </div>
      </Container>
    </section>
  )
}
