import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'category',
      title: 'Category Label',
      type: 'string',
      description: 'A short label shown above the project title.',
    }),
    defineField({
      name: 'linkLabel',
      title: 'Link Button Label',
      type: 'string',
      description: 'For example: Visit website or View on Google Play.',
    }),
    defineField({
      name: 'featured',
      title: 'Show on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'featuredOrder',
      title: 'Homepage Order',
      type: 'number',
      description: 'Lower numbers appear first among homepage projects.',
      hidden: ({ document }) => document?.featured !== true,
    }),
    defineField({
      name: 'image',
      title: 'Project Screenshot',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'link',
      title: 'Live Demo URL',
      type: 'url',
    }),
    defineField({
      name: 'github',
      title: 'GitHub Repo URL',
      type: 'url',
    }),
  ],
})
