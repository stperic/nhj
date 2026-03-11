import { defineType } from 'sanity'
import { UsersIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'partnersPage',
  title: 'Partners Page',
  type: 'document',
  icon: UsersIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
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
