import { defineType, defineField, defineArrayMember } from 'sanity'
import { CalendarIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'programPage',
  title: 'Program Page',
  type: 'document',
  icon: CalendarIcon,
  fieldsets: [
    { name: 'hero', title: 'Hero' },
    { name: 'grid', title: 'Program Grid Layout' },
  ],
  preview: {
    prepare() {
      return { title: 'Program Page / Page programmation' }
    },
  },
  fields: [
    ...heroFields,
    defineField({
      name: 'edition',
      title: 'Current Edition',
      description: 'Select the active edition to display on the program page and homepage',
      type: 'reference',
      to: [{ type: 'edition' }],
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      description: 'Drag to reorder sections on the program page. Remove a section to hide it.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'programSection',
          fields: [
            defineField({
              name: 'key',
              title: 'Section',
              type: 'string',
              options: {
                list: [
                  { title: 'Program Schedule', value: 'program' },
                  { title: 'Artists', value: 'artists' },
                  { title: 'Venues', value: 'venues' },
                  { title: 'FAQ', value: 'faqs' },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { key: 'key' },
            prepare(selection) {
              const labels: Record<string, string> = {
                program: 'Program Schedule',
                artists: 'Artists',
                venues: 'Venues',
                faqs: 'FAQ',
              }
              return { title: labels[selection.key as string] || (selection.key as string) }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'previousEditionsDisplay',
      title: 'Previous Editions Display',
      description: 'How to show previous editions on the program page',
      type: 'string',
      options: {
        list: [
          { title: 'Button (link to archives page)', value: 'button' },
          { title: 'List (show all archived editions inline)', value: 'list' },
          { title: 'Hidden', value: 'hidden' },
        ],
        layout: 'radio',
      },
      initialValue: 'button',
    }),
    defineField({
      name: 'testDateTime',
      title: 'Test Date/Time',
      description: 'Override the current time for testing event status (past/live/upcoming). Leave empty to use real time.',
      type: 'datetime',
      fieldset: 'grid',
    }),
    defineField({
      name: 'maxColumns',
      title: 'Max Columns',
      description: 'Maximum number of day columns on the program grid (default 4)',
      type: 'number',
      fieldset: 'grid',
      initialValue: 4,
      validation: (Rule) => Rule.min(1).max(6).integer(),
    }),
    defineField({
      name: 'mergeThreshold',
      title: 'Merge Threshold',
      description: 'Days with this many events or fewer will be merged into an adjacent column (default 3)',
      type: 'number',
      fieldset: 'grid',
      initialValue: 3,
      validation: (Rule) => Rule.min(1).max(10).integer(),
    }),
  ],
})
