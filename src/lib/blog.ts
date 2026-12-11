import { getCollection, type CollectionEntry } from 'astro:content';
import type { Series } from '../data/blog';

export type Post = CollectionEntry<'blog'>;

export const localeParams = [
  { locale: undefined, lang: 'en' },
  { locale: 'vi', lang: 'vi' },
] as const;

/** Newest first. Drafts show in `npm run dev` only. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (p) => import.meta.env.DEV || !p.data.draft);
  const seen = new Set<string>();
  for (const { id, data } of posts) {
    if (!data.series) continue;
    const key = `${data.series} #${data.seriesOrder}`;
    if (seen.has(key)) throw new Error(`Duplicate seriesOrder: ${key} (${id})`);
    seen.add(key);
  }
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const inSeries = (posts: Post[], key: Series) =>
  posts.filter((p) => p.data.series === key).sort((a, b) => a.data.seriesOrder! - b.data.seriesOrder!);
