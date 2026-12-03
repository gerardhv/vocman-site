import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Voorbeeldverhalen (fictieve organisaties, echte werkwijze) in NL en EN.
// Een verhaal in beide talen deelt dezelfde `key`, zodat de taalwissel naar de vertaling wijst.
const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    key: z.string(),
    lang: z.enum(['nl', 'en']),
    order: z.number(),
    title: z.string(),
    sector: z.string(),
    summary: z.string(),
    application: z.string(),
    concepts: z.array(z.object({ label: z.string(), alt: z.array(z.string()).default([]), note: z.string().optional() })),
  }),
});

export const collections = { stories };
