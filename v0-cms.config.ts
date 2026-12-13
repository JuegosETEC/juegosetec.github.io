import { defineCollection, defineConfig } from 'v0-cms/config'
import { z } from 'zod'

export default defineConfig({
  collections: {
    docs: defineCollection({
      label: 'TIC-80 documentation',
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        order: z.number().int().nonnegative(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
