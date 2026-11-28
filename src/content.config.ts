import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects/. The file name is the URL slug.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Only set this once the link has been checked and loads.
      url: z.url().optional(),
      // Text on the link button, e.g. "Play today's arena". Defaults to "Visit <host>".
      linkLabel: z.string().optional(),
      // One or two sentences, shown on the home page.
      summary: z.string(),
      // Lower numbers appear first.
      order: z.number(),
      year: z.number().optional(),
      tools: z.array(z.string()).default([]),
      // Featured projects get a big card on the home page. Everything else goes in "Also made".
      featured: z.boolean().default(false),
      // Small badge on the card. Leave it out for finished projects.
      status: z.enum(['live', 'in progress']).optional(),
      // Card color, from the palette in src/styles/global.css.
      color: z.enum(['orange', 'green', 'red', 'blue', 'yellow', 'purple']).default('yellow'),
      // The card's picture, in order of preference: phone screenshots, a chart, or a big number.
      // Phone screenshots: 1 or 2 portrait images (about 780 x 1690), each with real alt text.
      shots: z.array(z.object({ src: image(), alt: z.string().min(1) })).max(2).default([]),
      // A line chart: the name of a JSON file in src/data/charts/ (without .json).
      chart: z.string().optional(),
      // A big number with a label. `squares` draws that many small tiles under it.
      stat: z
        .object({ value: z.string(), label: z.string(), squares: z.number().int().max(40).optional() })
        .optional(),
      // Small facts shown with a chart or a big number, e.g. { value: "0", label: "crashes" }.
      facts: z.array(z.object({ value: z.string(), label: z.string() })).max(3).default([]),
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
