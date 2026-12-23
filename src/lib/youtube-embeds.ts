import { defineHastPlugin } from 'satteri';
import { parseYouTubeUrl, playerAttributes } from './youtube.ts';

/**
 * Turns a YouTube video or playlist URL on a line of its own into a player.
 * Links with their own text, and URLs inside a sentence, stay as links.
 */
export const youtubeEmbeds = defineHastPlugin({
  name: 'youtube-embeds',
  element: {
    filter: ['p'],
    visit(node, ctx) {
      const children = node.children.filter(
        (child) => !(child.type === 'text' && child.value.trim() === ''),
      );
      const [link] = children;
      if (children.length !== 1 || link.type !== 'element' || link.tagName !== 'a') return;
      if (!/^(https?:\/\/|www\.)/.test(ctx.textContent(link).trim())) return;

      const video = parseYouTubeUrl(String(link.properties.href ?? ''));
      if (!video) return;

      ctx.replaceNode(node, {
        type: 'element',
        tagName: 'div',
        properties: { className: ['player'] },
        children: [
          {
            type: 'element',
            tagName: 'iframe',
            properties: playerAttributes(video, 'YouTube video'),
            children: [],
          },
        ],
      });
    },
  },
});
