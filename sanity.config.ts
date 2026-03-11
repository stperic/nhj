'use client'

import { defineConfig, type DocumentActionsResolver } from 'sanity'
import { structureTool } from 'sanity/structure'
import { presentationTool } from 'sanity/presentation'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './src/sanity/schemas'
import { projectId, dataset } from './src/sanity/env'
import { translateAction } from './src/sanity/actions/translateAction'
import {
  BoltIcon,
  DocumentIcon,
  DatabaseIcon,
  StackIcon,
  CogIcon,
  HomeIcon,
  UsersIcon,
  CalendarIcon,
  ComposeIcon,
  ImagesIcon,
  HeartIcon,
  EnvelopeIcon,
  LockIcon,
  StarIcon,
  PinIcon,
  DocumentsIcon,
  ClockIcon,
  MicrophoneIcon,
  TagIcon,
  HelpCircleIcon,
  BasketIcon,
  RocketIcon,
  LemonIcon,
  AccessDeniedIcon,
} from '@sanity/icons'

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
  'archivesPage',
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
            // ── Quick Access ─────────────────────
            S.listItem()
              .title('Quick Access')
              .icon(BoltIcon)
              .child(
                S.list()
                  .title('Quick Access')
                  .items([
                    S.documentTypeListItem('event').title('Events').icon(CalendarIcon),
                    S.documentTypeListItem('artist').title('Artists').icon(MicrophoneIcon),
                    S.documentTypeListItem('newsArticle').title('News Articles').icon(ComposeIcon),
                  ])
              ),
            S.divider(),

            // ── Pages ────────────────────────────
            S.listItem()
              .title('Pages')
              .icon(DocumentIcon)
              .child(
                S.list()
                  .title('Pages')
                  .items([
                    S.listItem()
                      .title('About')
                      .icon(UsersIcon)
                      .child(
                        S.list()
                          .title('About')
                          .items([
                            S.listItem()
                              .title('The Festival')
                              .icon(StarIcon)
                              .child(
                                S.document()
                                  .schemaType('festivalPage')
                                  .documentId('festivalPage')
                                  .title('The Festival')
                              ),
                            S.listItem()
                              .title('Our Team')
                              .icon(UsersIcon)
                              .child(
                                S.document()
                                  .schemaType('teamPage')
                                  .documentId('teamPage')
                                  .title('Our Team')
                              ),
                            S.listItem()
                              .title('Plan Your Visit')
                              .icon(PinIcon)
                              .child(
                                S.document()
                                  .schemaType('visitPage')
                                  .documentId('visitPage')
                                  .title('Plan Your Visit')
                              ),
                            S.listItem()
                              .title('Media Kit')
                              .icon(DocumentsIcon)
                              .child(
                                S.document()
                                  .schemaType('mediaKitPage')
                                  .documentId('mediaKitPage')
                                  .title('Media Kit')
                              ),
                          ])
                      ),
                    S.listItem()
                      .title('Program')
                      .icon(CalendarIcon)
                      .child(
                        S.list()
                          .title('Program')
                          .items([
                            S.listItem()
                              .title('Program Page')
                              .icon(CalendarIcon)
                              .child(
                                S.document()
                                  .schemaType('programPage')
                                  .documentId('programPage')
                                  .title('Program Page')
                              ),
                            S.listItem()
                              .title('Previous Editions')
                              .icon(ClockIcon)
                              .child(
                                S.document()
                                  .schemaType('archivesPage')
                                  .documentId('archivesPage')
                                  .title('Previous Editions')
                              ),
                          ])
                      ),
                    S.listItem()
                      .title('News')
                      .icon(ComposeIcon)
                      .child(
                        S.list()
                          .title('News')
                          .items([
                            S.listItem()
                              .title('News Landing Page')
                              .icon(ComposeIcon)
                              .child(
                                S.document()
                                  .schemaType('newsPage')
                                  .documentId('newsPage')
                                  .title('News Landing Page')
                              ),
                            S.documentTypeListItem('newsArticle').title('Articles').icon(ComposeIcon),
                          ])
                      ),
                    S.listItem()
                      .title('Gallery')
                      .icon(ImagesIcon)
                      .child(
                        S.document()
                          .schemaType('galleryPage')
                          .documentId('galleryPage')
                          .title('Gallery')
                      ),
                    S.listItem()
                      .title('Partners')
                      .icon(TagIcon)
                      .child(
                        S.document()
                          .schemaType('partnersPage')
                          .documentId('partnersPage')
                          .title('Partners Page')
                      ),
                    S.listItem()
                      .title('Get Involved')
                      .icon(HeartIcon)
                      .child(
                        S.document()
                          .schemaType('getInvolvedPage')
                          .documentId('getInvolvedPage')
                          .title('Get Involved')
                      ),
                    S.listItem()
                      .title('Contact')
                      .icon(EnvelopeIcon)
                      .child(
                        S.document()
                          .schemaType('contactPage')
                          .documentId('contactPage')
                          .title('Contact')
                      ),
                    S.listItem()
                      .title('Legal')
                      .icon(LockIcon)
                      .child(
                        S.list()
                          .title('Legal')
                          .items([
                            S.listItem()
                              .title('Privacy Policy')
                              .icon(LockIcon)
                              .child(
                                S.document()
                                  .schemaType('privacyPage')
                                  .documentId('privacyPage')
                                  .title('Privacy Policy')
                              ),
                            S.listItem()
                              .title('Accessibility Statement')
                              .icon(AccessDeniedIcon)
                              .child(
                                S.document()
                                  .schemaType('accessibilityPage')
                                  .documentId('accessibilityPage')
                                  .title('Accessibility Statement')
                              ),
                          ])
                      ),
                  ])
              ),
            S.divider(),

            // ── Content Data ─────────────────────
            S.listItem()
              .title('Content')
              .icon(DatabaseIcon)
              .child(
                S.list()
                  .title('Content')
                  .items([
                    S.documentTypeListItem('edition').title('Editions').icon(ClockIcon),
                    S.listItem()
                      .title('Events')
                      .icon(CalendarIcon)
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
                              .icon(CalendarIcon)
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
                                .icon(CalendarIcon)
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
                                .icon(CalendarIcon)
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
                    S.documentTypeListItem('artist').title('Artists').icon(MicrophoneIcon),
                    S.documentTypeListItem('venue').title('Venues').icon(PinIcon),
                    S.documentTypeListItem('partner').title('Partners').icon(TagIcon),
                    S.documentTypeListItem('faqItem').title('FAQ').icon(HelpCircleIcon),
                  ])
              ),
            S.divider(),

            // ── Content Business ──────────────────
            S.listItem()
              .title('Content Business')
              .icon(StackIcon)
              .child(
                S.list()
                  .title('Content Business')
                  .items([
                    S.documentTypeListItem('lodging').title('Lodging').icon(HomeIcon),
                    S.documentTypeListItem('dining').title('Dining').icon(LemonIcon),
                    S.documentTypeListItem('shopping').title('Shopping').icon(BasketIcon),
                    S.documentTypeListItem('activity').title('Activities').icon(RocketIcon),
                  ])
              ),
            S.divider(),

            // ── Settings ─────────────────────────
            S.listItem()
              .title('Settings')
              .icon(CogIcon)
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
                  .title('Site Settings')
              ),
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
