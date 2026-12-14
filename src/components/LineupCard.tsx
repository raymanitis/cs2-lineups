import type { Lineup } from '../types';
import { MOVEMENT_LABEL, TYPE_COLOR, TYPE_LABEL } from '../labels';

interface Props {
  l: Lineup;
  active: boolean;
  onOpen: () => void;
  onHover: (id: string | null) => void;
}

export function LineupCard({ l, active, onOpen, onHover }: Props) {
  const thumb = l.images.aim ?? l.images.result ?? l.images.position;
  return (
    <button
      className={`card ${active ? 'active' : ''}`}
      onClick={onOpen}
      onMouseEnter={() => onHover(l.id)}
      onMouseLeave={() => onHover(null)}
      style={{ ['--type' as string]: TYPE_COLOR[l.type] }}
    >
      <div className="thumb">
        {thumb ? <img src={thumb} alt="" loading="lazy" /> : <span className={`type-icon ${l.type}`} />}
        <span className="type-pill">{TYPE_LABEL[l.type]}</span>
      </div>
      <div className="card-body">
        <div className="card-title">{l.name}</div>
        <div className="route">
          {l.from} <span>→</span> {l.to}
        </div>
        <div className="chips">
          <span className={`chip side-${l.side}`}>{l.side}</span>
          <span className="chip">{l.site}</span>
          {l.movement !== 'unknown' && <span className="chip">{MOVEMENT_LABEL[l.movement]}</span>}
          {l.builtin ? <span className="chip muted">Catalog</span> : <span className="chip mine">Mine</span>}
        </div>
      </div>
    </button>
  );
}
