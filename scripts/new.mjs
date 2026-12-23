// Usage: npm run new article "My title"
import { mkdirSync, writeFileSync } from 'node:fs';

const [kind, ...words] = process.argv.slice(2);
const title = words.join(' ').trim();
const date = new Date().toLocaleDateString('en-CA');
const fields = {
  article: [`date: ${date}`, 'tags: []'],
  video: [`date: ${date}`, 'youtube: https://www.youtube.com/watch?v=REPLACE_ME', 'tags: []'],
  project: ['stack: []', '# repo: https://github.com/you/project', '# url: https://example.com'],
};
const slug = title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

if (!Object.hasOwn(fields, kind ?? '') || !slug) {
  console.error('Usage: npm run new <article|video|project> "Title"');
  process.exit(1);
}

const dir = `src/content/${kind}s`;
const file = `${dir}/${slug}.md`;
const text = ['---', `title: ${JSON.stringify(title)}`, 'description: ""', ...fields[kind], 'draft: true', '---', '', ''].join('\n');

mkdirSync(dir, { recursive: true });
try {
  writeFileSync(file, text, { flag: 'wx' });
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.error(`${file} already exists.`);
  process.exit(1);
}
console.log(`Created ${file}`);
