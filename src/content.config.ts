import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        tags: z.array(z.string()).optional(),
        category: z.string().optional(),
        published: z.boolean().optional(),
        selected: z.boolean().optional(),
        publishedDate: z.date().optional(),
        updatedDate: z.date().optional(),
        imageFit: z.enum(['cover', 'contain']).optional(),
        image: image().optional(),
        imageAlt: z.string().optional(),
        imageSecond: image().optional(),
        imageSecondAlt: z.string().optional(),
      })
      .catchall(z.any()),
});

export const collections = {
  blog: blogCollection,
};
