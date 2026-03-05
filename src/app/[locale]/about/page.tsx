import { redirect } from 'next/navigation'
import { getLocale } from 'next-intl/server'

export default async function AboutPage() {
  const locale = await getLocale()
  redirect(`/${locale}/about/festival`)
}
