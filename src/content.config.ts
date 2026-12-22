import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    intro: z.string(),               // two extra lines on the home page
    date: z.string(),
    tools: z.string(),
    image: image().optional(),       // leave out to show the pipeline diagram
    imageAlt: z.string().optional(),
    gallery: z.array(z.object({ image: image(), alt: z.string(), caption: z.string() })).default([]),
    live: z.string().url().optional(),
    liveNote: z.string().optional(),
    code: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});
export const collections = { projects };
