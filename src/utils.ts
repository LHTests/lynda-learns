import type { CollectionEntry } from 'astro:content';

export const SITE_TITLE = 'Lynda Learns';
export const SITE_DESCRIPTION =
  'Notes on AI, test automation and quality engineering: event write-ups, things I am learning, and what I am investigating.';

/** Build a site-relative URL that respects the configured `base` path. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Rough reading time, in whole minutes (minimum 1). */
export function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function sortedPosts(posts: CollectionEntry<'writing'>[]) {
  return posts
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
