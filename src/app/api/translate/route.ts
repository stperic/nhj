import { NextRequest, NextResponse } from 'next/server'

interface DeepLTranslation {
  detected_source_language: string
  text: string
}

interface DeepLResponse {
  translations: DeepLTranslation[]
}

export async function POST(request: NextRequest) {
  // Only allow requests from the same origin (Studio)
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  if (!origin || !host || new URL(origin).host !== host) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const apiKey = process.env.DEEPL_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'DEEPL_API_KEY is not configured' },
      { status: 500 }
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { texts, sourceLang, targetLang, context } = body as {
    texts: string[]
    sourceLang: 'EN' | 'FR'
    targetLang: 'FR' | 'EN'
    context?: string
  }

  if (!texts?.length || !sourceLang || !targetLang) {
    return NextResponse.json(
      { error: 'Missing required fields: texts, sourceLang, targetLang' },
      { status: 400 }
    )
  }

  // Default context nudges DeepL toward Quebec French with formal tone
  const defaultContext =
    'This text is for a jazz music festival website in North Hatley, Quebec, Canada. ' +
    'Use Canadian French (québécois) when translating to French. ' +
    'Use a polished, professional, and respectful tone appropriate for a cultural event.'

  const params = new URLSearchParams()
  for (const text of texts) {
    params.append('text', text)
  }
  params.append('source_lang', sourceLang)
  params.append('target_lang', targetLang)
  params.append('context', context || defaultContext)
  params.append('formality', 'prefer_more')
  params.append('model_type', 'quality_optimized')
  params.append('preserve_formatting', '1')

  const res = await fetch('https://api-free.deepl.com/v2/translate', {
    method: 'POST',
    headers: {
      Authorization: `DeepL-Auth-Key ${apiKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params.toString(),
  })

  if (!res.ok) {
    const errorText = await res.text()
    console.error('DeepL API error:', res.status, errorText)
    return NextResponse.json(
      { error: `DeepL API error: ${res.status}` },
      { status: res.status }
    )
  }

  const data = (await res.json()) as DeepLResponse
  return NextResponse.json({
    translations: data.translations.map((t) => t.text),
  })
}
