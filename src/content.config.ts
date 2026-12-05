import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { eventKeys } from './data/events';

// Shared event key: records about the same event link to each other.
const event = z.enum(eventKeys).optional();

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    linkText: z.string().optional(),
    linkHref: z.string().optional(),
    event,
    order: z.number(),
  }),
});

const activities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/activities' }),
  schema: z.object({
    title: z.string(),
    dateLabel: z.string(),
    photos: z.array(z.string()).min(1),
    summary: z.string(),
    stats: z
      .array(
        z.object({
          num: z.string(),
          label: z.string(),
        })
      )
      .optional(),
    linkText: z.string().optional(),
    linkHref: z.string().optional(),
    event,
    order: z.number(),
  }),
});

const achievements = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/achievements' }),
  schema: z.object({
    // Which section of the achievements page this record renders in —
    // each category maps to a distinct hand-built layout block, since the
    // page shows four visually different kinds of record rather than one
    // uniform list (see achievements.astro).
    category: z.enum(['competition', 'robot', 'academic', 'milestone']),
    title: z.string(),
    subtitle: z.string().optional(), // tile eyebrow (competition/academic) / robot's robot-sub
    date: z.string().optional(), // competition/academic — free-text date pill, e.g. "2025年12月6日"
    rank: z.string().optional(), // academic only — the rank/award shown big on its tile
    // Homepage 競賽成就 tile: one line per award. Records without it are left off the homepage.
    awards: z.array(z.string()).optional(),
    tags: z.array(z.string()).optional(), // robot only
    body: z.string().optional(), // may contain simple HTML (e.g. <strong>)
    photo: z.string().optional(), // competition tile / robot / academic image
    video: z.string().optional(), // robot only — id of a video in src/data/videos.ts; makes the photo link to it
    event,
    wide: z.boolean().optional(), // robot only — photo is a 16:9 video cover
    photoStyle: z.string().optional(), // optional inline object-position override
    // order is scoped within a section: competition and academic records
    // share one tile grid (工程/學術 tabs), so they share one ordering;
    // robot and milestone records are each ordered on their own.
    order: z.number(),
  }),
});

export const collections = { news, activities, achievements };
