import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const posts = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
	schema: z.object({
		title: z.string(),
		description: z.string().default(""),
		published: z.coerce.date(),
		updated: z.coerce.date().optional(),
		category: z.string().default("随笔"),
		tags: z.array(z.string()).default([]),
		image: z.string().optional(),
		draft: z.boolean().default(false),
	}),
});

export const collections = { posts };
