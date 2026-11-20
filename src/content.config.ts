import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ─── Documentações & Conteúdo de Cursos, Guias e Glossário ───
const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    template: z.string().optional(),
    hero: z.any().optional(),
    tableOfContents: z.boolean().optional(),
    pagefind: z.boolean().optional(),
    tags: z.array(z.string()).default([]),

    // Campos de módulo de curso (opcionais, usados na grade em /cursos/)
    order: z.number().optional(),
    topics: z.array(z.string()).default([]),
    duration: z.string().optional(),
    videoStart: z.number().optional(),
  }),
});

// ─── Artigos (video + independente) ───
const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(['video', 'independent']),
    category: z.string(),
    tags: z.array(z.string()).default([]),

    // Campos para type: 'video'
    youtubeTitle: z.string().optional(),
    youtubeUrl: z.string().url().optional(),
    youtubeId: z.string().optional(),
    youtubeThumbnail: z.string().url().optional(),
    videoPublishedAt: z.coerce.date().optional(),

    // Campos comuns
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    author: z.string().default('Dark Sem Filtro'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),

    // Relações
    tools: z.array(z.string()).default([]),
    relatedArticles: z.array(z.string()).default([]),

    // Materiais complementares do vídeo (Gists, prompts, links citados)
    gists: z.array(
      z.object({
        title: z.string(),
        url: z.string().url(),
        description: z.string().optional(),
        filesCount: z.number().optional(),
        kind: z.enum(['gist', 'prompt', 'repo']).default('gist'),
      })
    ).default([]),
    citedLinks: z.array(
      z.object({
        title: z.string(),
        url: z.string().url(),
        note: z.string().optional(),
        category: z.enum(['ferramenta', 'fonte', 'video', 'guia']).default('ferramenta'),
      })
    ).default([]),
  }),
});

// ─── Ferramentas próprias ───
const tools = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/tools' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(['active', 'beta', 'archived', 'planned']).default('active'),
    githubUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    category: z.enum(['dsf', 'geral']).default('geral'),
    tags: z.array(z.string()).default([]),
    language: z.string().optional(),
    featured: z.boolean().default(false),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
  }),
});

// ─── Recursos e links ───
const resources = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.string().url(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    free: z.boolean().default(true),
    featured: z.boolean().default(false),
  }),
});

export const collections = { docs, articles, tools, resources };
