import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    visibility: z.enum(['public', 'private']).default('public'),
    status: z.string().default('Active'),
    date: z.coerce.date(),
    stack: z.array(z.string()).default([]),
    repoUrl: z.string().url().optional(),
    featured: z.boolean().default(true),
    order: z.number().default(10),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Paper Note', 'Study', 'Engineering']).default('Study'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, notes };
