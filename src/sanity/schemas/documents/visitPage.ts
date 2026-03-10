import { defineType, defineField, defineArrayMember } from 'sanity'
import { PinIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'visitPage',
  title: 'Plan Your Visit',
  type: 'document',
  icon: PinIcon,
  fieldsets: [
    { name: 'hero', title: 'Hero' },
    { name: 'sections', title: 'Sections' },
    { name: 'map', title: 'Map' },
  ],
  preview: {
    prepare() {
      return { title: 'Plan Your Visit / Planifier votre visite' }
    },
  },
  fields: [
    ...heroFields,
    defineField({
      name: 'mapEmbedUrl',
      title: 'Google Maps Embed URL',
      type: 'url',
      fieldset: 'map',
      initialValue: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11240.5!2d-71.9444!3d45.2833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cb63b8c11b1b1b1%3A0x1b1b1b1b1b1b1b1b!2sNorth%20Hatley%2C%20QC!5e0!3m2!1sfr!2sca!4v1',
      description: "URL d'intégration Google Maps pour North Hatley",
    }),

    // ── Sections ─────────────────────────────────────────
    defineField({
      name: 'visitPageSections',
      title: 'Page Sections',
      type: 'array',
      description: 'Drag to reorder sections. Remove a section to hide it. Each section contains its own content.',
      fieldset: 'sections',
      of: [
        {
          type: 'object',
          name: 'visitPageSection',
          fields: [
            defineField({
              name: 'key',
              title: 'Section',
              type: 'string',
              options: {
                list: [
                  { title: 'Getting There + Map', value: 'gettingThere' },
                  { title: 'Where to Stay', value: 'whereToStay' },
                  { title: 'Where to Eat', value: 'whereToEat' },
                  { title: 'Where to Shop', value: 'whereToShop' },
                  { title: 'Things to Do', value: 'thingsToDo' },
                  { title: 'Announcement', value: 'announcement' },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'title_en',
              title: 'Title Override (English)',
              type: 'string',
            }),
            defineField({
              name: 'title_fr',
              title: 'Title Override (French)',
              type: 'string',
            }),
            defineField({
              name: 'content_fr',
              title: 'Content (French)',
              type: 'array',
              of: [defineArrayMember({ type: 'block' })],
            }),
            defineField({
              name: 'content_en',
              title: 'Content (English)',
              type: 'array',
              of: [defineArrayMember({ type: 'block' })],
            }),
            defineField({
              name: 'showListings',
              title: 'Show Listings',
              type: 'boolean',
              description: 'Show the listing cards (lodging, dining, etc.) below the rich text content.',
              initialValue: true,
              hidden: ({ parent }) => parent?.key === 'gettingThere' || parent?.key === 'announcement',
            }),
            // Announcement-specific fields
            defineField({
              name: 'buttonLabel_fr',
              title: 'Button Label (French)',
              type: 'string',
              description: 'e.g. "Nous joindre". Leave empty to hide the button.',
              hidden: ({ parent }) => parent?.key !== 'announcement',
            }),
            defineField({
              name: 'buttonLabel_en',
              title: 'Button Label (English)',
              type: 'string',
              description: 'e.g. "Contact Us". Leave empty to hide the button.',
              hidden: ({ parent }) => parent?.key !== 'announcement',
            }),
            defineField({
              name: 'buttonUrl',
              title: 'Button URL',
              type: 'url',
              description: 'e.g. "/contact" (locale prefix added automatically) or "https://example.com".',
              hidden: ({ parent }) => parent?.key !== 'announcement',
              validation: (Rule) => Rule.uri({ allowRelative: true, scheme: ['http', 'https', 'mailto'] }),
            }),
          ],
          preview: {
            select: { key: 'key', title_en: 'title_en' },
            prepare(selection) {
              const labels: Record<string, string> = {
                gettingThere: 'Getting There + Map',
                whereToStay: 'Where to Stay',
                whereToEat: 'Where to Eat',
                whereToShop: 'Where to Shop',
                thingsToDo: 'Things to Do',
                announcement: 'Announcement',
              }
              const label = labels[selection.key as string] || (selection.key as string)
              const custom = selection.title_en ? ` → "${selection.title_en}"` : ''
              return { title: `${label}${custom}` }
            },
          },
        },
      ],
    }),
  ],
})
