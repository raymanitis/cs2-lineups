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

export const radarUrl = (file: string) => `${import.meta.env.BASE_URL}radars/${file}.png`;
