import { getCollection } from 'astro:content';

const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export const getArticles = async () => (await getCollection('articles', visible)).sort(newestFirst);

export const getVideos = async () => (await getCollection('videos', visible)).sort(newestFirst);

export const getProjects = async () =>
  (await getCollection('projects', visible)).sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );

export const tagSlug = (tag: string) =>
  tag.toLowerCase().trim().replace(/[^\p{L}\p{N}+#]+/gu, '-').replace(/#/g, 'sharp').replace(/\+/g, 'plus');

export const entryUrl = (entry: { collection: string; id: string }) =>
  `/${entry.collection}/${entry.id}/`;

/** Links to the exact lines of an excerpt on GitHub. */
export function sourceUrl(repo: string, code: { path: string; commit: string; line: number; source: string }) {
  const last = code.line + code.source.trimEnd().split('\n').length - 1;
  return `${repo}/blob/${code.commit}/${code.path}#L${code.line}-L${last}`;
}
