import type { CollectionEntry } from 'astro:content';

export const topikLabel = {
  huruf: 'Huruf',
  kosakata: 'Kosakata',
  'tata-bahasa': 'Tata bahasa',
  jlpt: 'JLPT',
  kerja: 'Kerja',
} as const;

export type Topik = keyof typeof topikLabel;

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function byDateDesc(a: CollectionEntry<'materi'>, b: CollectionEntry<'materi'>): number {
  return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
}

export function isMateriPath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  return path === '/materi' || path.startsWith('/materi/');
}
