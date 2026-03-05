'use client'

import { defineConfig, type DocumentActionsResolver } from 'sanity'
import { structureTool } from 'sanity/structure'
import { presentationTool } from 'sanity/presentation'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './src/sanity/schemas'
import { projectId, dataset } from './src/sanity/env'
import { translateAction } from './src/sanity/actions/translateAction'

const resolveDocumentActions: DocumentActionsResolver = (prev) => {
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
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site Settings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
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
                      ),
                    S.listItem()
                      .title('Our Team')
                      .child(
                        S.document()
                          .schemaType('teamPage')
                          .documentId('teamPage')
                      ),
                    S.listItem()
                      .title('Plan Your Visit')
                      .child(
                        S.document()
                          .schemaType('visitPage')
                          .documentId('visitPage')
                      ),
                    S.listItem()
                      .title('Media Kit')
                      .child(
                        S.document()
                          .schemaType('mediaKitPage')
                          .documentId('mediaKitPage')
                      ),
                  ])
              ),
            S.listItem()
              .title('Get Involved')
              .child(
                S.document()
                  .schemaType('getInvolvedPage')
                  .documentId('getInvolvedPage')
              ),
            S.divider(),
            S.documentTypeListItem('edition').title('Editions'),
            S.documentTypeListItem('event').title('Events'),
            S.documentTypeListItem('artist').title('Artists'),
            S.documentTypeListItem('venue').title('Venues'),
            S.divider(),
            S.documentTypeListItem('newsArticle').title('News'),
            S.documentTypeListItem('page').title('Pages'),
            S.divider(),
            S.documentTypeListItem('partner').title('Partners'),
            S.documentTypeListItem('faqItem').title('FAQ'),
            S.documentTypeListItem('lodging').title('Lodging'),
            S.documentTypeListItem('dining').title('Dining'),
          ]),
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
  },
  document: {
    actions: resolveDocumentActions,
  },
})
