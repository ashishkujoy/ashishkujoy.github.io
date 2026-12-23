import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { entryUrl, getArticles, getVideos } from '../lib/content';
import { site } from '../site';

export async function GET(context: APIContext) {
  const entries = [...(await getArticles()), ...(await getVideos())].sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      categories: entry.data.tags,
      link: entryUrl(entry),
    })),
  });
}
