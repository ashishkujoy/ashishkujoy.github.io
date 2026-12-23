const ID = /^[\w-]{11}$/;
// Playlists people create. Leaves out auto-generated mixes, which cannot be embedded reliably.
const PLAYLIST = /^PL[\w-]+$/;

export interface YouTubeVideo {
  /** Missing when the URL is for a playlist as a whole. */
  id?: string;
  playlist?: string;
  start: number;
}

/** Reads the video or playlist from any common YouTube URL. Returns null for anything else. */
export function parseYouTubeUrl(value: string): YouTubeVideo | null {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^(www|m|music)\./, '');
  let id: string | null | undefined;
  if (host === 'youtu.be') {
    id = url.pathname.split('/')[1];
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const [, kind, pathId] = url.pathname.split('/');
    id = kind === 'watch' ? url.searchParams.get('v')
      : ['embed', 'shorts', 'live'].includes(kind) ? pathId
      : null;
  }
  const list = url.searchParams.get('list');
  const playlist = list && PLAYLIST.test(list) ? list : undefined;
  if (host === 'youtube.com' && url.pathname === '/playlist') {
    return playlist ? { playlist, start: 0 } : null;
  }
  if (!id || !ID.test(id)) return null;

  return { id, playlist, start: parseStart(url.searchParams.get('t') ?? url.searchParams.get('start')) };
}

/** Accepts "90", "90s" and "1h2m3s". */
function parseStart(value: string | null): number {
  const match = value?.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
  if (!match) return 0;
  const [, h = 0, m = 0, s = 0] = match;
  return Number(h) * 3600 + Number(m) * 60 + Number(s);
}

/** Attributes for the player. The nocookie host sets no cookies until playback. */
export function playerAttributes({ id, playlist, start }: YouTubeVideo, title: string) {
  const params = new URLSearchParams();
  if (playlist) params.set('list', playlist);
  if (start) params.set('start', String(start));
  const query = params.size ? `?${params}` : '';
  return {
    src: `https://www.youtube-nocookie.com/embed/${id ?? 'videoseries'}${query}`,
    title,
    loading: 'lazy' as const,
    allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
    // YouTube refuses to play embeds that arrive without a referrer.
    referrerpolicy: 'strict-origin-when-cross-origin' as const,
    allowfullscreen: true,
  };
}

/** The preview image, or undefined for a playlist URL that names no video. */
export const thumbnailUrl = ({ id }: YouTubeVideo) =>
  id && `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
