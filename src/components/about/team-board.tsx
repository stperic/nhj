import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'
import { urlFor } from '@/sanity/image'
import { localizedField } from '@/lib/localize'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import type { TeamMember } from '@/types/sanity'

interface TeamBoardProps {
  members?: TeamMember[]
}

export async function TeamBoard({ members }: TeamBoardProps) {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('team')

  if (!members || members.length === 0) return null

  return (
    <section className="py-16">
      <Container>
        <SectionHeading title={t('boardTitle')} />
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {members.map((member) => (
            <div key={member._key} className="flex flex-col items-center text-center">
              <div className="relative mb-4 h-32 w-32 overflow-hidden rounded-full bg-primary-100 md:h-40 md:w-40">
                {member.photo ? (
                  <Image
                    src={urlFor(member.photo).width(320).height(320).url()}
                    alt={member.name}
                    fill
                    className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                    sizes="160px"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-primary-100 text-primary-400">
                    {member.name.charAt(0)}
                  </div>
                )}
              </div>
              <h3 className="font-heading text-lg font-semibold text-primary-800">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-primary-600">
                {localizedField(member, 'role', locale)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
