import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('writing'))
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');

  return rss({
    title: 'Lynda Learns',
    description:
      'Notes on AI, test automation and quality engineering: event write-ups, things I am learning, and what I am investigating.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `${base}/writing/${post.id}/`,
    })),
  });
}
