# North Hatley Jazz Festival

Bilingual (FR/EN) website for the North Hatley Jazz Festival.

**Stack:** Next.js 16 · Tailwind CSS 4 · Sanity CMS · next-intl · Framer Motion

## Getting Started

```bash
npm install
npm run dev        # runs on port 3001
```

Sanity Studio is embedded at `/studio`.

## Environment Variables

Copy `.env.example` (if available) or set:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID (`mf0v6rsq`) |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset name (`production`) |
| `SANITY_API_READ_TOKEN` | API read token for draft mode / live preview |
| `SANITY_REVALIDATION_SECRET` | Webhook secret for on-demand revalidation |
| `NEXT_PUBLIC_SITE_URL` | Production URL (`https://northhatleyjazz.ca`) |

## Program Preview Link

The program page is hidden until the edition is marked **Live** in Sanity (Edition → Live toggle).

To share a preview before going live, append `?preview=YEAR` to the program URL:

```
https://northhatleyjazz.ca/fr/program?preview=2026
https://northhatleyjazz.ca/en/program?preview=2026
```

The year must match the edition year configured in Sanity. This lets you share the link with a few people for review without making the program public.

## Display Timezone

Event times are displayed using the timezone configured in **Site Settings → General → Display Timezone** (IANA format, e.g. `America/Montreal`). This ensures correct times regardless of the visitor's location or server timezone.

## Deployment

Hosted on Vercel. Pushes to `main` trigger auto-deploy.

Sanity webhook at `/api/revalidate` purges cached pages on content changes.
