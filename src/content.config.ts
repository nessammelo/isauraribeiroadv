import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['pensao', 'guarda', 'divorcio', 'inventario', 'bpc-loas', 'direitos-das-maes']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
