/**
 * Seed script: creates the 2025 edition and all events in Sanity.
 * Run: node scripts/seed-2025.mjs
 */
import { createClient } from '@sanity/client'
import { randomUUID } from 'crypto'

const client = createClient({
  projectId: 'mf0v6rsq',
  dataset: 'production',
  apiVersion: '2024-12-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
})

if (!process.env.SANITY_API_TOKEN) {
  console.error('Error: SANITY_API_TOKEN env var is required.')
  console.error('Get a token from https://www.sanity.io/manage/project/mf0v6rsq/api#tokens')
  process.exit(1)
}

// ── Edition ──────────────────────────────────────────
const editionId = 'edition-2025'

const edition = {
  _id: editionId,
  _type: 'edition',
  year: 2025,
  startDate: '2025-08-07',
  endDate: '2025-08-10',
  live: false,
  archive: false,
}

// ── Events ───────────────────────────────────────────
// Helper: parse "16:30–17:30" on a given date into ISO datetimes
function parseTime(date, timeStr) {
  const parts = timeStr.split('–').map((s) => s.trim())
  const startISO = `${date}T${parts[0].padStart(5, '0')}:00-04:00`
  const endISO = parts[1] ? `${date}T${parts[1].padStart(5, '0')}:00-04:00` : undefined
  return { startISO, endISO }
}

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// Raw data from the hardcoded 2025 edition
const days = [
  {
    date: '2025-08-07',
    events: [
      { time: '16:30–17:30', fr: 'Gentiane Michaud-Gagnon', en: 'Gentiane Michaud-Gagnon', venue_fr: 'Église Sainte-Élisabeth', venue_en: 'Église Sainte-Élisabeth', note_fr: 'CFLX Radio en direct', note_en: 'CFLX Radio live', isFree: false, status: 'normal' },
      { time: '17:30–18:30', fr: 'CFLX Radio en direct', en: 'CFLX Radio Live', venue_fr: 'Massawippi Mercantile', venue_en: 'Massawippi Mercantile', note_fr: 'Réservation suggérée auprès du restaurant', note_en: 'Reservation suggested at the restaurant', isFree: false, status: 'reservation' },
      { time: '19:15–20:15', fr: 'Isabella Hallia, quatuor', en: 'Isabella Hallia, Quartet', venue_fr: 'Parc Dreamland', venue_en: 'Dreamland Park', isFree: true, status: 'normal' },
      { time: '20:30–21:30', fr: 'Quatuor Satellite et Jon Gearey', en: 'Satellite Quartet & Jon Gearey', venue_fr: 'Parc Rivière', venue_en: 'River Park', isFree: true, status: 'normal' },
      { time: '22:00', fr: 'Jam Session', en: 'Jam Session', venue_fr: 'North Hatley Curling Club', venue_en: 'North Hatley Curling Club', isFree: true, status: 'normal' },
    ],
  },
  {
    date: '2025-08-08',
    events: [
      { time: '10:30–11:15', fr: 'Théâtre et conte (français)', en: 'Theatre & Storytelling (French)', venue_fr: 'Bibliothèque de North Hatley', venue_en: 'North Hatley Library', note_fr: 'Pour enfants 1–6 ans', note_en: 'For children ages 1–6', isFree: false, status: 'normal' },
      { time: '15:00–16:00', fr: 'Quatuor de jazz : Université de Sherbrooke', en: 'Jazz Quartet: Université de Sherbrooke', venue_fr: 'Parc Dreamland', venue_en: 'Dreamland Park', isFree: true, status: 'normal' },
      { time: '16:30–17:30', fr: 'Le Théo Abellard Trio', en: 'Le Théo Abellard Trio', venue_fr: 'Église Sainte-Élisabeth', venue_en: 'Église Sainte-Élisabeth', note_fr: 'Présenté par les productions Éclectia', note_en: 'Presented by Éclectia Productions', isFree: false, status: 'normal' },
      { time: '18:00–19:00', fr: 'Michael Gearey Trio', en: 'Michael Gearey Trio', venue_fr: 'Manoir Hovey', venue_en: 'Manoir Hovey', isFree: false, status: 'sold-out' },
      { time: '19:15–20:15', fr: 'Julián Gutierrez, quatuor cubain', en: 'Julián Gutierrez, Cuban Quartet', venue_fr: 'Parc Dreamland', venue_en: 'Dreamland Park', isFree: true, status: 'normal' },
      { time: '20:30–21:30', fr: 'Yannick Rieu, quatuor', en: 'Yannick Rieu, Quartet', venue_fr: 'Parc Rivière', venue_en: 'River Park', isFree: true, status: 'normal' },
      { time: '22:00', fr: 'Jam Session', en: 'Jam Session', venue_fr: 'North Hatley Curling Club', venue_en: 'North Hatley Curling Club', isFree: true, status: 'normal' },
    ],
  },
  {
    date: '2025-08-09',
    events: [
      { time: '13:30–14:30', fr: 'Conférence : Miles Davis (anglais)', en: 'Conference: Miles Davis (English)', venue_fr: 'Église Sainte-Élisabeth, Salle LV', venue_en: 'Église Sainte-Élisabeth, LV Hall', isFree: false, status: 'normal' },
      { time: '14:00–14:45', fr: 'Théâtre et conte (français)', en: 'Theatre & Storytelling (French)', venue_fr: 'Bibliothèque de North Hatley', venue_en: 'North Hatley Library', note_fr: 'Pour enfants 1–6 ans', note_en: 'For children ages 1–6', isFree: false, status: 'normal' },
      { time: '15:00–16:00', fr: "Quintette de jazz : Université Bishop's", en: "Jazz Quintet: Bishop's University", venue_fr: 'Parc Dreamland', venue_en: 'Dreamland Park', isFree: true, status: 'normal' },
      { time: '16:30–17:30', fr: 'Trio Auburn', en: 'Trio Auburn', venue_fr: 'Église Sainte-Élisabeth', venue_en: 'Église Sainte-Élisabeth', isFree: false, status: 'normal' },
      { time: '17:30–18:30', fr: 'Duo Boudreau Savoie', en: 'Duo Boudreau Savoie', venue_fr: 'Resto-pub la Cie Villandré', venue_en: 'Resto-pub la Cie Villandré', note_fr: 'Réservation suggérée', note_en: 'Reservation suggested', isFree: false, status: 'reservation' },
      { time: '18:00–19:00', fr: 'Louise Thibault, Aron Doyle & Jon Gearey', en: 'Louise Thibault, Aron Doyle & Jon Gearey', venue_fr: 'Massawippi Mercantile', venue_en: 'Massawippi Mercantile', note_fr: 'Réservation suggérée', note_en: 'Reservation suggested', isFree: false, status: 'reservation' },
      { time: '19:15–20:15', fr: 'Sérafin Larivière Quintette', en: 'Sérafin Larivière Quintet', venue_fr: 'Parc Dreamland', venue_en: 'Dreamland Park', note_fr: 'Les concerts du village', note_en: 'Village concerts', isFree: true, status: 'normal' },
      { time: '20:30–21:30', fr: 'Rachel Therrien Quintette', en: 'Rachel Therrien Quintet', venue_fr: 'Parc Rivière', venue_en: 'River Park', isFree: true, status: 'normal' },
      { time: '22:00', fr: 'Jam Session', en: 'Jam Session', venue_fr: 'North Hatley Curling Club', venue_en: 'North Hatley Curling Club', isFree: true, status: 'normal' },
    ],
  },
  {
    date: '2025-08-10',
    events: [
      { time: '10:30–11:30', fr: 'Conférence : Le jazz du sud du Québec', en: 'Conference: Jazz from Southern Quebec', venue_fr: 'Église UU Estrie', venue_en: 'UU Church Estrie', note_fr: 'Bilingue', note_en: 'Bilingual', isFree: false, status: 'normal' },
      { time: '11:00–12:00', fr: 'Swing and Solo Jazz Danse', en: 'Swing and Solo Jazz Dance', venue_fr: 'Parc Rivière', venue_en: 'River Park', note_fr: 'Démonstration de danse et volet participatif', note_en: 'Dance demonstration and participatory segment', isFree: true, status: 'normal' },
    ],
  },
]

// Map status to Sanity ticketStatus
function mapStatus(status) {
  if (status === 'sold-out') return 'soldOut'
  return undefined
}

// Build event documents
const events = []
let eventNum = 0

for (const day of days) {
  for (const ev of day.events) {
    eventNum++
    const { startISO, endISO } = parseTime(day.date, ev.time)
    const slug = slugify(ev.fr)

    const doc = {
      _id: `event-2025-${String(eventNum).padStart(2, '0')}`,
      _type: 'event',
      edition: { _type: 'reference', _ref: editionId },
      confirmed: true,
      featured: false,
      title_fr: ev.fr,
      title_en: ev.en,
      slug: { _type: 'slug', current: slug },
      startTime: startISO,
      isFree: ev.isFree,
      cancelled: false,
    }

    if (endISO) doc.endTime = endISO

    const ticketStatus = mapStatus(ev.status)
    if (ticketStatus) doc.ticketStatus = ticketStatus

    // Store notes in description fields
    if (ev.note_fr || ev.note_en) {
      if (ev.note_fr) {
        doc.description_fr = [
          { _type: 'block', _key: randomUUID().slice(0, 8), style: 'normal', markDefs: [], children: [{ _type: 'span', _key: randomUUID().slice(0, 8), text: ev.note_fr, marks: [] }] },
        ]
      }
      if (ev.note_en) {
        doc.description_en = [
          { _type: 'block', _key: randomUUID().slice(0, 8), style: 'normal', markDefs: [], children: [{ _type: 'span', _key: randomUUID().slice(0, 8), text: ev.note_en, marks: [] }] },
        ]
      }
    }

    events.push(doc)
  }
}

// ── Execute ──────────────────────────────────────────
async function run() {
  console.log('Creating 2025 edition...')
  const tx = client.transaction()

  tx.createOrReplace(edition)
  for (const event of events) {
    tx.createOrReplace(event)
  }

  const result = await tx.commit()
  console.log(`Done! Created/replaced ${1 + events.length} documents.`)
  console.log(`  Edition: ${editionId}`)
  console.log(`  Events: ${events.length}`)
  console.log(`  Transaction ID: ${result.transactionId}`)

  // Publish all documents
  console.log('\nPublishing all documents...')
  const publishTx = client.transaction()
  publishTx.createOrReplace({ ...edition, _id: editionId })
  for (const event of events) {
    publishTx.createOrReplace({ ...event, _id: event._id })
  }
  await publishTx.commit()
  console.log('All documents published.')
}

run().catch((err) => {
  console.error('Failed:', err.message)
  process.exit(1)
})
