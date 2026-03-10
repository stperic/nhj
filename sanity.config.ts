'use client'

import { defineConfig, type DocumentActionsResolver } from 'sanity'
import { structureTool } from 'sanity/structure'
import { presentationTool } from 'sanity/presentation'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './src/sanity/schemas'
import { projectId, dataset } from './src/sanity/env'
import { translateAction } from './src/sanity/actions/translateAction'

// Singleton types: only one document should exist for each
const SINGLETON_TYPES = new Set([
  'siteSettings',
  'festivalPage',
  'teamPage',
  'visitPage',
  'mediaKitPage',
  'getInvolvedPage',
  'programPage',
  'newsPage',
  'contactPage',
  'privacyPage',
  'accessibilityPage',
  'galleryPage',
  'partnersPage',
])

const resolveDocumentActions: DocumentActionsResolver = (prev, context) => {
  if (SINGLETON_TYPES.has(context.schemaType)) {
    // Singletons: remove delete, duplicate, and unpublish actions
    return [
      ...prev.filter(
        (action) =>
          action.action !== 'delete' &&
          action.action !== 'duplicate' &&
          action.action !== 'unpublish'
      ),
      translateAction,
    ]
  }
  return [...prev, translateAction]
}

export default defineConfig({
  name: 'north-hatley-jazz',
  title: 'North Hatley Jazz',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool({
      structure: (S, { getClient }) => {
        const client = getClient({ apiVersion: '2024-12-01' })
        return S.list()
          .title('Content')
          .items([
            // ── Pages ──────────────────────────
            S.listItem()
              .title('Site Settings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
                  .title('Site Settings')
              ),
            S.listItem()
              .title('About')
              .child(
                S.list()
                  .title('About')
                  .items([
                    S.listItem()
                      .title('The Festival')
                      .child(
                        S.document()
                          .schemaType('festivalPage')
                          .documentId('festivalPage')
                          .title('The Festival')
                      ),
                    S.listItem()
                      .title('Our Team')
                      .child(
                        S.document()
                          .schemaType('teamPage')
                          .documentId('teamPage')
                          .title('Our Team')
                      ),
                    S.listItem()
                      .title('Plan Your Visit')
                      .child(
                        S.document()
                          .schemaType('visitPage')
                          .documentId('visitPage')
                          .title('Plan Your Visit')
                      ),
                    S.listItem()
                      .title('Media Kit')
                      .child(
                        S.document()
                          .schemaType('mediaKitPage')
                          .documentId('mediaKitPage')
                          .title('Media Kit')
                      ),
                  ])
              ),
            S.listItem()
              .title('Partners')
              .child(
                S.document()
                  .schemaType('partnersPage')
                  .documentId('partnersPage')
                  .title('Partners Page')
              ),
            S.listItem()
              .title('Get Involved')
              .child(
                S.document()
                  .schemaType('getInvolvedPage')
                  .documentId('getInvolvedPage')
                  .title('Get Involved')
              ),
            S.listItem()
              .title('Program')
              .child(
                S.document()
                  .schemaType('programPage')
                  .documentId('programPage')
                  .title('Program Page')
              ),
            S.listItem()
              .title('News')
              .child(
                S.list()
                  .title('News')
                  .items([
                    S.listItem()
                      .title('News Page Settings')
                      .child(
                        S.document()
                          .schemaType('newsPage')
                          .documentId('newsPage')
                          .title('News Page Settings')
                      ),
                    S.documentTypeListItem('newsArticle').title('Articles'),
                  ])
              ),
            S.listItem()
              .title('Gallery')
              .child(
                S.document()
                  .schemaType('galleryPage')
                  .documentId('galleryPage')
                  .title('Gallery')
              ),
            S.listItem()
              .title('Contact')
              .child(
                S.document()
                  .schemaType('contactPage')
                  .documentId('contactPage')
                  .title('Contact')
              ),
            S.listItem()
              .title('Legal')
              .child(
                S.list()
                  .title('Legal')
                  .items([
                    S.listItem()
                      .title('Privacy Policy')
                      .child(
                        S.document()
                          .schemaType('privacyPage')
                          .documentId('privacyPage')
                          .title('Privacy Policy')
                      ),
                    S.listItem()
                      .title('Accessibility Statement')
                      .child(
                        S.document()
                          .schemaType('accessibilityPage')
                          .documentId('accessibilityPage')
                          .title('Accessibility Statement')
                      ),
                  ])
              ),
            S.divider(),
            // ── Content ────────────────────────
            S.documentTypeListItem('edition').title('Editions'),
            S.listItem()
              .title('Events')
              .schemaType('event')
              .child(() =>
                client.fetch<{ _id: string; year: number; archive: boolean }[]>(
                  '*[_type == "edition"] | order(year desc) { _id, year, archive }'
                ).then((editions) => {
                  const active = editions.filter((e) => !e.archive)
                  const archived = editions.filter((e) => e.archive)

                  const editionItem = (edition: { _id: string; year: number; archive: boolean }) =>
                    S.listItem()
                      .title(`${edition.year} Edition${edition.archive ? ' (Archive)' : ''}`)
                      .schemaType('event')
                      .child(
                        S.documentList()
                          .title(`${edition.year} Events`)
                          .schemaType('event')
                          .filter('_type == "event" && edition._ref == $editionId')
                          .params({ editionId: edition._id })
                          .defaultOrdering([{ field: 'startTime', direction: 'asc' }])
                      )

                  return S.list()
                    .title('Events')
                    .items([
                      ...active.map(editionItem),
                      S.listItem()
                        .title('Standalone Events')
                        .schemaType('event')
                        .child(
                          S.documentList()
                            .title('Standalone Events')
                            .schemaType('event')
                            .filter('_type == "event" && !defined(edition)')
                            .defaultOrdering([{ field: 'startTime', direction: 'asc' }])
                        ),
                      S.divider(),
                      ...archived.map(editionItem),
                      S.divider(),
                      S.listItem()
                        .title('All Events')
                        .schemaType('event')
                        .child(
                          S.documentTypeList('event')
                            .title('All Events')
                            .defaultOrdering([{ field: 'startTime', direction: 'asc' }])
                        ),
                    ])
                }
                )
              ),
            S.documentTypeListItem('artist').title('Artists'),
            S.documentTypeListItem('venue').title('Venues'),
            S.divider(),
            // ── Supporting ─────────────────────
            S.documentTypeListItem('partner').title('Partners'),
            S.documentTypeListItem('faqItem').title('FAQ'),
            S.documentTypeListItem('lodging').title('Lodging'),
            S.documentTypeListItem('dining').title('Dining'),
            S.documentTypeListItem('shopping').title('Shopping'),
            S.documentTypeListItem('activity').title('Activities'),
          ])
      },
    }),
    presentationTool({
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_ORIGIN || '/fr',
        preview: '/',
        previewMode: {
          enable: '/api/draft-mode/enable',
        },
      },
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },
  document: {
    actions: resolveDocumentActions,
  },
})
