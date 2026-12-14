import { useState } from 'react';
import type { Lineup, MapInfo, Point } from '../types';
import { TYPE_COLOR, radarUrl } from '../labels';

interface Props {
  map: MapInfo;
  lineups: Lineup[];
  highlight?: string | null;
  onSelect?: (id: string) => void;
  onHover?: (id: string | null) => void;
  /** When set, clicks on the radar report a point instead of selecting lineups. */
  onPick?: (p: Point) => void;
  pickLabel?: string;
}

export function Radar({ map, lineups, highlight, onSelect, onHover, onPick, pickLabel }: Props) {
  const [missing, setMissing] = useState<string | null>(null);
  const noImage = missing === map.file;

  const pick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!onPick) return;
    const r = e.currentTarget.getBoundingClientRect();
    onPick({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
  };

  const placed = lineups.filter((l) => l.toPt);

  return (
    <div className={`radar ${onPick ? 'picking' : ''}`}>
      {!noImage && (
        <img src={radarUrl(map.file)} alt={`${map.name} radar`} onError={() => setMissing(map.file)} draggable={false} />
      )}
      {noImage && (
        <div className="radar-empty">
          <strong>{map.name}</strong>
          <span>
            No radar image yet. Put <code>{map.file}.png</code> in <code>public/radars/</code>.
          </span>
        </div>
      )}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" onClick={pick}>
        {placed.map((l) => {
          const c = TYPE_COLOR[l.type];
          const on = highlight === l.id;
          const to = l.toPt!;
          return (
            <g
              key={l.id}
              className={`marker ${on ? 'on' : ''} ${highlight && !on ? 'dim' : ''}`}
              onMouseEnter={() => onHover?.(l.id)}
              onMouseLeave={() => onHover?.(null)}
              onClick={(e) => {
                if (onPick) return;
                e.stopPropagation();
                onSelect?.(l.id);
              }}
            >
              {l.fromPt && (
                <>
                  <line
                    x1={l.fromPt.x * 100}
                    y1={l.fromPt.y * 100}
                    x2={to.x * 100}
                    y2={to.y * 100}
                    stroke={c}
                    strokeWidth={on ? 0.6 : 0.3}
                    strokeDasharray="1.2 0.8"
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle cx={l.fromPt.x * 100} cy={l.fromPt.y * 100} r={on ? 1.1 : 0.7} fill="#fff" stroke={c} strokeWidth={0.3} />
                </>
              )}
              <circle cx={to.x * 100} cy={to.y * 100} r={on ? 2.6 : 1.9} fill={c} fillOpacity={0.85} stroke="#0b0e12" strokeWidth={0.35} />
              <title>{l.name}</title>
            </g>
          );
        })}
      </svg>
      {pickLabel && <div className="radar-hint">{pickLabel}</div>}
    </div>
  );
}
