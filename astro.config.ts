import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { codeThemes } from './src/lib/code-themes.ts';
import { youtubeEmbeds } from './src/lib/youtube-embeds.ts';

// The public address, used for RSS, the sitemap and social links.
// Set SITE_URL to override it, for example with a custom domain.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site =
  process.env.SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : 'https://ashishkujoy.github.io');

export default defineConfig({
  site,
  integrations: [sitemap()],
  markdown: {
    processor: satteri({ hastPlugins: [youtubeEmbeds] }),
    shikiConfig: { themes: codeThemes, defaultColor: false },
  },
});
