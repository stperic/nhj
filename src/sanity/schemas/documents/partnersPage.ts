import { defineType } from 'sanity'
import { UsersIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'partnersPage',
  title: 'Partners Page',
  type: 'document',
  icon: UsersIcon,
  fieldsets: [
    { name: 'hero', title: 'Hero' },
  ],
  preview: {
    prepare() {
      return { title: 'Partners Page / Page partenaires' }
    },
  },
  fields: [
    ...heroFields,
  ],
})
