import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Ogni progetto è un file .md in src/content/projects/.
// La home usa i campi brevi, la pagina /progetti anche il testo completo.
const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		category: z.enum(['Mobile', 'Web', 'Backend', 'Cloud']),
		tech: z.array(z.string()),
		year: z.number(),
		order: z.number(),
		emoji: z.string(),
		github: z.string().url().optional(),
		demo: z.string().url().optional(),
	}),
});

export const collections = { projects };
