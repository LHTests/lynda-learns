import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_TITLE, SITE_DESCRIPTION, sortedPosts, url } from '../utils';

/** @type {import('astro').APIRoute} */
export async function GET(context) {
  if (!context.site) throw new Error('RSS requires the Astro site URL');
  const posts = sortedPosts(await getCollection('writing'));

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: new URL(url(), context.site),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: url(`writing/${post.id}/`),
    })),
  });
}
