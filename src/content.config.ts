import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

/** How much of the wording was AI-assisted, shown in every post's footer. */
const aiAssist = z.object({
  /** Share of the final wording that was AI-assisted, e.g. "~40%" or "0%". */
  share: z
    .string()
    .regex(/^~?\d{1,3}%$/, 'Use a percentage like "~40%" or "0%"'),
  /** One or two sentences on how AI was used. */
  note: z.string().min(10),
});

/** A primary source the post links to. */
const source = z.object({
  title: z.string(),
  url: z.url(),
});

const metric = z.object({
  name: z.string(),
  value: z.union([z.number(), z.string()]),
  unit: z.string(),
  baseline: z.union([z.number(), z.string()]).optional(),
});

/**
 * Present only on experiments. Experiments live in
 * src/content/posts/experiments/ so their URL is /posts/experiments/<slug>.
 */
const experiment = z.object({
  hypothesis: z.string(),
  setup: z.object({
    tool: z.string(),
    model: z.string(),
    harness: z.string(),
    /** e.g. { aiterm: "2.3.0", "claude-code": "2.1.4" } */
    versions: z.record(z.string(), z.string()).default({}),
  }),
  metrics: z.array(metric).min(1),
  runs: z.number().int().nonnegative(),
  cost: z
    .object({
      amount: z.number().nonnegative(),
      currency: z.string().default("USD"),
      note: z.string().optional(),
    })
    .optional(),
  /** Link to the code or data, usually notebooks/<slug> in this repo. */
  repo: z.url().optional(),
  status: z.enum(["running", "concluded", "abandoned"]),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      hideToc: z.boolean().optional(),
      // An empty value means "not set", so the site timezone applies.
      timezone: z
        .string()
        .optional()
        .transform(tz => tz || undefined),
      aiAssist,
      sources: z.array(source).default([]),
      experiment: experiment.optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, pages };
