import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faqItem = z.object({
  question: z.string().min(8),
  answer: z.string().min(24),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().max(70),
    h1: z.string().min(10).max(85),
    description: z.string().min(120).max(170),
    // The URL slug stays in frontmatter for editorial clarity. Astro's content
    // layer derives the entry id from the filename, and both are checked in
    // scripts/audit-content.mjs.
    primaryKeyword: z.string().min(3),
    secondaryKeywords: z.array(z.string()).min(2).max(3),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    faq: z.array(faqItem).min(3),
    ogImage: z.string().startsWith('/'),
    schemaType: z.enum(['Article', 'Book']),
    bookNumber: z.number().int().min(1).max(3).optional(),
    releaseDate: z.string().optional(),
    excerpt: z.string().min(60).max(240),
    breadcrumbLabel: z.string().min(2),
  }),
});

export const collections = { pages };
