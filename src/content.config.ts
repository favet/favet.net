import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects/.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      url: z.string().url().optional(),
      // One line shown on the home page list.
      summary: z.string(),
      // Lower numbers appear first.
      order: z.number(),
      year: z.number().optional(),
      tools: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Drafts are not built or listed.
      draft: z.boolean().default(false),
    }),
});

// Curated photos, listed in src/data/photos.yaml. Image files live in src/assets/photos/.
const photos = defineCollection({
  loader: file('./src/data/photos.yaml'),
  schema: ({ image }) =>
    z.object({
      src: image(),
      alt: z.string().min(1),
      caption: z.string().optional(),
      featured: z.boolean().default(false),
    }),
});

// Standalone pages such as the resume, in src/content/pages/.
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pdf: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, photos, pages };
