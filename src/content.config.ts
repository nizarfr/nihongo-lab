import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const materi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/materi' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      topik: z.enum(['huruf', 'kosakata', 'tata-bahasa', 'jlpt', 'kerja']),
      contoh: z.boolean().default(false),
      catatan: z.string().optional(),
    })
    .refine((data) => !data.contoh || Boolean(data.catatan?.trim()), {
      message: 'Konten contoh perlu field catatan.',
      path: ['catatan'],
    }),
});

export const collections = { materi };
