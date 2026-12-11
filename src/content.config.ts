import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories, series, type Category, type Series } from './data/blog';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      lang: z.enum(['en', 'vi']),
      category: z.enum(Object.keys(categories) as [Category, ...Category[]]),
      series: z.enum(Object.keys(series) as [Series, ...Series[]]).optional(),
      seriesOrder: z.number().int().positive().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    })
    .refine((d) => !d.series === !d.seriesOrder, 'series and seriesOrder must be set together'),
});

export const collections = { blog };
