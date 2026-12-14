import { useState } from 'react';
import type { Lineup, MapInfo } from '../types';
import { CLICK_LABEL, MOVEMENT_LABEL, TYPE_COLOR, TYPE_LABEL, parseYouTube, videoUrl, youTubeEmbed } from '../labels';
import { Modal } from './Modal';
import { Radar } from './Radar';

interface Props {
  l: Lineup;
  map: MapInfo;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const SHOTS: { key: keyof Lineup['images']; label: string }[] = [
  { key: 'position', label: '1. Stand here' },
  { key: 'aim', label: '2. Aim here' },
  { key: 'result', label: '3. Lands here' },
];

export function LineupDetail({ l, map, onClose, onEdit, onDelete }: Props) {
  const [copied, setCopied] = useState(false);
  const [zoom, setZoom] = useState<string | null>(null);
  const shots = SHOTS.filter((s) => l.images[s.key]);
  const yt = parseYouTube(l.video);
  const practice = [`map ${map.file}`, l.setpos].filter(Boolean).join('\n');

  const copy = async () => {
    await navigator.clipboard.writeText(l.setpos ?? '');
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Modal onClose={onClose} wide>
      <div className="detail" style={{ ['--type' as string]: TYPE_COLOR[l.type] }}>
        <header className="detail-head">
          <span className="type-pill static">{TYPE_LABEL[l.type]}</span>
          <h2>{l.name}</h2>
          <div className="route big">
            {l.from} <span>→</span> {l.to}
          </div>
          <div className="chips">
            <span className={`chip side-${l.side}`}>{l.side} side</span>
            <span className="chip">{l.site === 'Other' ? 'Other' : `${l.site}${l.site === 'Mid' ? '' : ' site'}`}</span>
            <span className="chip">{map.name}</span>
          </div>
        </header>

        {l.purpose && <p className="purpose">{l.purpose}</p>}

        <div className="how">
          <div>
            <label>Movement</label>
            <strong>{MOVEMENT_LABEL[l.movement]}</strong>
          </div>
          <div>
            <label>Click</label>
            <strong>{CLICK_LABEL[l.click]}</strong>
          </div>
          {l.aim && (
            <div className="wide-cell">
              <label>Aim</label>
              <strong>{l.aim}</strong>
            </div>
          )}
        </div>

        {yt && (
          <div className={`pov ${yt.vertical ? 'vertical' : ''}`}>
            <label>POV video</label>
            <iframe
              src={youTubeEmbed(yt)}
              title={`${l.name} POV video`}
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              loading="lazy"
            />
          </div>
        )}

        {shots.length > 0 ? (
          <div className="shots">
            {shots.map((s) => (
              <figure key={s.key} onClick={() => setZoom(l.images[s.key]!)}>
                <img src={l.images[s.key]} alt={s.label} />
                <figcaption>{s.label}</figcaption>
              </figure>
            ))}
          </div>
        ) : yt ? null : (
          <div className="no-shots">
            No screenshots yet. Watch a video, check it in a practice server, then press <b>Edit</b> to add your own
            stand / aim / land screenshots and your <code>getpos</code>.
          </div>
        )}

        {(l.fromPt || l.toPt) && (
          <div className="detail-radar">
            <Radar map={map} lineups={[l]} highlight={l.id} />
          </div>
        )}

        {l.setpos && (
          <div className="setpos">
            <label>Practice: paste in console (needs sv_cheats 1)</label>
            <pre>{practice}</pre>
            <button className="btn small" onClick={copy}>
              {copied ? 'Copied' : 'Copy setpos'}
            </button>
          </div>
        )}

        {l.notes && <p className="notes">{l.notes}</p>}

        <footer className="detail-actions">
          <a className="btn primary" href={videoUrl(l)} target="_blank" rel="noreferrer">
            {yt ? 'Open on YouTube' : l.video ? 'Watch video' : 'Find video'}
          </a>
          <button className="btn" onClick={onEdit}>
            {l.builtin ? 'Edit and save as mine' : 'Edit'}
          </button>
          <button
            className="btn danger"
            onClick={() => {
              if (confirm(l.builtin ? 'Hide this catalog lineup? You can restore it later.' : 'Delete this lineup?')) onDelete();
            }}
          >
            {l.builtin ? 'Hide' : 'Delete'}
          </button>
        </footer>
      </div>
      {zoom && (
        <div className="zoom" onClick={() => setZoom(null)}>
          <img src={zoom} alt="" />
        </div>
      )}
    </Modal>
  );
}
