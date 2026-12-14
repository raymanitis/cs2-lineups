export type UtilType = 'smoke' | 'flash' | 'molotov' | 'he';
export type Side = 'T' | 'CT';
export type Site = 'A' | 'B' | 'Mid' | 'Other';
export type Movement =
  | 'stand'
  | 'crouch'
  | 'walk'
  | 'run'
  | 'jumpthrow'
  | 'runjumpthrow'
  | 'unknown';
export type Click = 'left' | 'right' | 'both' | 'unknown';

/** Position on the radar, 0..1 from the top-left corner. */
export interface Point {
  x: number;
  y: number;
}

export interface LineupImages {
  position?: string; // where to stand
  aim?: string; // crosshair placement
  result?: string; // where it lands
}

export interface Lineup {
  id: string;
  map: string;
  name: string;
  type: UtilType;
  side: Side;
  site: Site;
  from: string; // callout you throw from
  to: string; // callout it lands on
  purpose?: string;
  movement: Movement;
  click: Click;
  aim?: string; // text instructions for the crosshair
  setpos?: string; // output of `getpos` in console
  video?: string; // full URL (YouTube, Medal, ...)
  notes?: string;
  images: LineupImages;
  fromPt?: Point;
  toPt?: Point;
  builtin?: boolean;
  updatedAt: number;
}

export interface MapInfo {
  id: string; // short id used in urls, e.g. "mirage"
  file: string; // engine name, e.g. "de_mirage"
  name: string;
  pool: boolean; // in the current competitive / FACEIT pool
  callouts: string[];
}
