import { defineArrayMember, defineField, defineType } from 'sanity'
import { HelpCircleIcon } from '@sanity/icons'

export default defineType({
  name: 'faqItem',
  title: 'FAQ Item',
  icon: HelpCircleIcon,
  type: 'document',
  fields: [
    defineField({
      name: 'pages',
      title: 'Show on pages',
      description: 'Select which pages this FAQ should appear on',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Program', value: 'program' },
          { title: 'Visit', value: 'visit' },
          { title: 'Get Involved', value: 'get-involved' },
          { title: 'Festival', value: 'festival' },
        ],
      },
    }),
    defineField({
      name: 'category_en',
      title: 'Category (English)',
      type: 'string',
    }),
    defineField({
      name: 'category_fr',
      title: 'Category (French)',
      type: 'string',
    }),
    defineField({
      name: 'question_en',
      title: 'Question (English)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'question_fr',
      title: 'Question (French)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'answer_en',
      title: 'Answer (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'answer_fr',
      title: 'Answer (French)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
  ],
  preview: {
    select: {
      title: 'question_en',
      subtitle: 'category_en',
    },
  },
})
