import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const TO_EMAIL = 'info@northhatleyjazz.ca'

// Simple in-memory rate limiter: max 3 submissions per IP per 15 minutes
const submissions = new Map<string, number[]>()
const RATE_LIMIT = 3
const RATE_WINDOW_MS = 15 * 60 * 1000
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000 // Clean up every 5 minutes
let lastCleanup = Date.now()

function cleanupOldEntries(): void {
  const now = Date.now()
  // Only run cleanup periodically to avoid performance overhead
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return
  lastCleanup = now
  
  for (const [ip, timestamps] of submissions.entries()) {
    const validTimestamps = timestamps.filter((t) => now - t < RATE_WINDOW_MS)
    if (validTimestamps.length === 0) {
      submissions.delete(ip)
    } else {
      submissions.set(ip, validTimestamps)
    }
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  
  // Periodic cleanup to prevent memory leak
  cleanupOldEntries()
  
  const timestamps = submissions.get(ip)?.filter((t) => now - t < RATE_WINDOW_MS) ?? []
  submissions.set(ip, timestamps)
  if (timestamps.length >= RATE_LIMIT) return true
  timestamps.push(now)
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

    await resend.emails.send({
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
