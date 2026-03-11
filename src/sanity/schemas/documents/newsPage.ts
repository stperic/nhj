import { defineType } from 'sanity'
import { ComposeIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'newsPage',
  title: 'News Page',
  type: 'document',
  icon: ComposeIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
  ],
  preview: {
    prepare() {
      return { title: 'News Landing Page / Page nouvelles' }
    },
  },
  fields: [
    ...heroFields,
  ],
})
