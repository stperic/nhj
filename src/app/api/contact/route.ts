import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

let resend: Resend | null = null
function getResend() {
  if (!resend) resend = new Resend(process.env.RESEND_API_KEY)
  return resend
}
const TO_EMAIL = 'info@northhatleyjazz.ca'

// Simple in-memory rate limiter: max 3 submissions per IP per 15 minutes
// For low-traffic sites - uses max size cap to prevent unbounded growth
const submissions = new Map<string, number[]>()
const RATE_LIMIT = 3
const RATE_WINDOW_MS = 15 * 60 * 1000
const MAX_ENTRIES = 100 // Hard cap on stored IPs

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  
  // Filter to only valid (non-expired) timestamps for this IP
  const timestamps = submissions.get(ip)?.filter((t) => now - t < RATE_WINDOW_MS) ?? []
  
  // If at rate limit, reject
  if (timestamps.length >= RATE_LIMIT) {
    submissions.set(ip, timestamps)
    return true
  }
  
  // Add new timestamp
  timestamps.push(now)
  
  // If Map is full, remove oldest entry before adding new one
  if (!submissions.has(ip) && submissions.size >= MAX_ENTRIES) {
    const oldestKey = submissions.keys().next().value
    if (oldestKey) submissions.delete(oldestKey)
  }
  
  submissions.set(ip, timestamps)
  return false
}

export async function POST(request: NextRequest) {
  // Same-origin check
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  if (!origin || !host || !origin.includes(host.split(':')[0])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  // Rate limiting
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
  }

  try {
    const body = await request.json()
    const { name, email, subject, message, locale, website } = body as {
      name: string
      email: string
      subject: string
      message: string
      locale?: string
      website?: string
    }

    // Honeypot: if "website" field is filled, it's a bot
    if (website) {
      // Return success to not alert the bot
      return NextResponse.json({ ok: true })
    }

    // Basic validation
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      const msg = locale === 'fr'
        ? 'Veuillez remplir tous les champs obligatoires.'
        : 'Please fill in all required fields.'
      return NextResponse.json({ error: msg }, { status: 400 })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const msg = locale === 'fr'
        ? 'Veuillez entrer une adresse courriel valide.'
        : 'Please enter a valid email address.'
      return NextResponse.json({ error: msg }, { status: 400 })
    }

    await getResend().emails.send({
      from: 'North Hatley Jazz <noreply@northhatleyjazz.ca>',
      to: TO_EMAIL,
      replyTo: email,
      subject: subject?.trim()
        ? `[Contact] ${subject.trim()}`
        : `[Contact] Message from ${name.trim()}`,
      text: [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        subject?.trim() ? `Subject: ${subject.trim()}` : '',
        '',
        message.trim(),
      ].filter(Boolean).join('\n'),
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}
