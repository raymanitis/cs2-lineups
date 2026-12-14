import type { Click, Lineup, Movement, UtilType } from './types';
import { mapById } from './data/maps';

export const TYPE_LABEL: Record<UtilType, string> = {
  smoke: 'Smoke',
  flash: 'Flash',
  molotov: 'Molotov',
  he: 'HE',
};

export const TYPE_COLOR: Record<UtilType, string> = {
  smoke: '#b8c2cc',
  flash: '#f5d547',
  molotov: '#ff6b35',
  he: '#6bcf63',
};

export const MOVEMENT_LABEL: Record<Movement, string> = {
  stand: 'Stand still',
  crouch: 'Crouch',
  walk: 'Walk + throw',
  run: 'Run + throw',
  jumpthrow: 'Jumpthrow',
  runjumpthrow: 'Run + jumpthrow',
  unknown: 'Not set',
};

export const CLICK_LABEL: Record<Click, string> = {
  left: 'Left click',
  right: 'Right click',
  both: 'Left + right',
  unknown: 'Not set',
};

export function videoUrl(l: Lineup): string {
  if (l.video) return l.video;
  const map = mapById(l.map)?.name ?? l.map;
  const q = `cs2 ${map} ${l.name} ${l.from} ${l.side === 'T' ? 't side' : 'ct side'} lineup`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
}

export interface YouTubeRef {
  id: string;
  start: number;
  vertical: boolean;
}

/** Reads a YouTube link (watch, youtu.be, shorts, embed) and its start time. */
export function parseYouTube(url?: string): YouTubeRef | null {
  if (!url) return null;
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\.|^m\./, '');
  let id: string | null = null;
  if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (u.pathname === '/watch') id = u.searchParams.get('v');
    else {
      const m = u.pathname.match(/^\/(shorts|embed|live)\/([\w-]{6,})/);
      if (m) id = m[2];
    }
  }
  if (!id || !/^[\w-]{6,}$/.test(id)) return null;
  const t = u.searchParams.get('t') ?? u.searchParams.get('start') ?? '';
  const hms = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
  const start = hms ? Number(hms[1] ?? 0) * 3600 + Number(hms[2] ?? 0) * 60 + Number(hms[3] ?? 0) : 0;
  return { id, start, vertical: u.pathname.startsWith('/shorts/') };
}

export const youTubeEmbed = (y: YouTubeRef) =>
  `https://www.youtube-nocookie.com/embed/${y.id}?rel=0&modestbranding=1${y.start ? `&start=${y.start}` : ''}`;

export const youTubeThumb = (y: YouTubeRef) => `https://i.ytimg.com/vi/${y.id}/hqdefault.jpg`;

export const radarUrl =(file: string) => `${import.meta.env.BASE_URL}radars/${file}.png`;
