import { defineType } from 'sanity'
import { ComposeIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'newsPage',
  title: 'News Page',
  type: 'document',
  icon: ComposeIcon,
  fieldsets: [
    { name: 'hero', title: 'Hero' },
  ],
  preview: {
    prepare() {
      return { title: 'News Page / Page nouvelles' }
    },
  },
  fields: [
    ...heroFields,
  ],
})
