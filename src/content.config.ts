import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parseYouTubeUrl } from './lib/youtube';

const entry = {
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  // Drafts show up in `npm run dev` but are left out of the published site.
  draft: z.boolean().default(false),
};

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.md' }),
  schema: z.object({ ...entry, updated: z.coerce.date().optional() }),
});

const videos = defineCollection({
  loader: glob({ base: './src/content/videos', pattern: '**/*.md' }),
  schema: z.object({
    ...entry,
    youtube: z.string().refine((url) => parseYouTubeUrl(url) !== null, {
      message: 'Must be a YouTube video or playlist URL, such as https://www.youtube.com/watch?v=...',
    }),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    stack: z.array(z.string()).default([]),
    repo: z.url().optional(),
    url: z.url().optional(),
    // An excerpt shown on the project page.
    code: z
      .object({
        path: z.string(),
        lang: z.string(),
        source: z.string(),
        // First line number of the excerpt, and the commit it came from, for the link to the source.
        line: z.number().default(1),
        commit: z.string().default('HEAD'),
      })
      .optional(),
    // Lower numbers come first.
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, videos, projects };
