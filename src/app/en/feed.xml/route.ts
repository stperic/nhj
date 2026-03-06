import { buildFeed } from '@/app/feed.xml/route'

export const revalidate = 3600

export async function GET() {
  return buildFeed('en')
}
