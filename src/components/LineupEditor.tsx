import { useState } from 'react';
import type { Click, Lineup, MapInfo, Movement, Point, Side, Site, UtilType } from '../types';
import { CLICK_LABEL, MOVEMENT_LABEL, TYPE_LABEL } from '../labels';
import { compressImage } from '../store';
import { MAPS } from '../data/maps';
import { Modal } from './Modal';
import { Radar } from './Radar';

interface Props {
  initial: Lineup;
  onSave: (l: Lineup) => void;
  onClose: () => void;
}

const SHOTS: { key: keyof Lineup['images']; label: string }[] = [
  { key: 'position', label: 'Stand here' },
  { key: 'aim', label: 'Aim here' },
  { key: 'result', label: 'Lands here' },
];

/** Keeps only the setpos/setang part of what `getpos` prints. */
function cleanSetpos(raw: string) {
  const t = raw.trim();
  const i = t.indexOf('setpos');
  return (i >= 0 ? t.slice(i) : t).replace(/\s+/g, ' ');
}

export function LineupEditor({ initial, onSave, onClose }: Props) {
  const [l, setL] = useState<Lineup>(initial);
  const [pickStep, setPickStep] = useState<'from' | 'to'>(initial.fromPt ? 'to' : 'from');
  const [busy, setBusy] = useState(false);
  const map = MAPS.find((m) => m.id === l.map) as MapInfo;

  const set = <K extends keyof Lineup>(k: K, v: Lineup[K]) => setL((p) => ({ ...p, [k]: v }));

  const pick = (p: Point) => {
    if (pickStep === 'from') {
      set('fromPt', p);
      setPickStep('to');
    } else {
      set('toPt', p);
      setPickStep('from');
    }
  };

  const addShot = async (key: keyof Lineup['images'], file?: File) => {
    if (!file) return;
    setBusy(true);
    try {
      const data = await compressImage(file);
      setL((p) => ({ ...p, images: { ...p.images, [key]: data } }));
    } finally {
      setBusy(false);
    }
  };

  const paste = (key: keyof Lineup['images']) => (e: React.ClipboardEvent) => {
    const file = [...e.clipboardData.files].find((f) => f.type.startsWith('image/'));
    if (file) {
      e.preventDefault();
      addShot(key, file);
    }
  };

  const valid = l.name.trim() && l.from.trim() && l.to.trim();

  return (
    <Modal onClose={onClose} wide>
      <form
        className="editor"
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) onSave({ ...l, name: l.name.trim(), setpos: l.setpos ? cleanSetpos(l.setpos) : undefined });
        }}
      >
        <h2>{initial.builtin ? 'Save catalog lineup as mine' : initial.updatedAt ? 'Edit lineup' : 'New lineup'}</h2>

        <div className="editor-grid">
          <div className="fields">
            <label className="field">
              <span>Name</span>
              <input value={l.name} onChange={(e) => set('name', e.target.value)} placeholder="Window smoke" required />
            </label>

            <div className="row">
              <label className="field">
                <span>Map</span>
                <select value={l.map} onChange={(e) => setL((p) => ({ ...p, map: e.target.value, fromPt: undefined, toPt: undefined }))}>
                  {MAPS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Type</span>
                <select value={l.type} onChange={(e) => set('type', e.target.value as UtilType)}>
                  {Object.entries(TYPE_LABEL).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Side</span>
                <select value={l.side} onChange={(e) => set('side', e.target.value as Side)}>
                  <option>T</option>
                  <option>CT</option>
                </select>
              </label>
              <label className="field">
                <span>Site</span>
                <select value={l.site} onChange={(e) => set('site', e.target.value as Site)}>
                  <option>A</option>
                  <option>B</option>
                  <option>Mid</option>
                  <option>Other</option>
                </select>
              </label>
            </div>

            <datalist id="callouts">
              {map.callouts.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
            <div className="row">
              <label className="field">
                <span>Throw from</span>
                <input list="callouts" value={l.from} onChange={(e) => set('from', e.target.value)} required />
              </label>
              <label className="field">
                <span>Lands on</span>
                <input list="callouts" value={l.to} onChange={(e) => set('to', e.target.value)} required />
              </label>
            </div>

            <div className="row">
              <label className="field">
                <span>Movement</span>
                <select value={l.movement} onChange={(e) => set('movement', e.target.value as Movement)}>
                  {Object.entries(MOVEMENT_LABEL).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Click</span>
                <select value={l.click} onChange={(e) => set('click', e.target.value as Click)}>
                  {Object.entries(CLICK_LABEL).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="field">
              <span>Aim (text)</span>
              <input value={l.aim ?? ''} onChange={(e) => set('aim', e.target.value)} placeholder="Top of antenna, left edge of the roof line" />
            </label>
            <label className="field">
              <span>Purpose</span>
              <input value={l.purpose ?? ''} onChange={(e) => set('purpose', e.target.value)} placeholder="What it blocks or clears" />
            </label>
            <label className="field">
              <span>
                setpos <em>(stand on the spot, type <code>getpos</code> in console, paste the output)</em>
              </span>
              <input
                value={l.setpos ?? ''}
                onChange={(e) => set('setpos', e.target.value)}
                placeholder="setpos -1234.00 567.00 -100.00;setang 2.00 179.00 0.00"
                className="mono"
              />
            </label>
            <label className="field">
              <span>Video link</span>
              <input type="url" value={l.video ?? ''} onChange={(e) => set('video', e.target.value)} placeholder="https://youtube.com/..." />
            </label>
            <label className="field">
              <span>Notes</span>
              <textarea rows={2} value={l.notes ?? ''} onChange={(e) => set('notes', e.target.value)} />
            </label>

            <div className="shot-inputs">
              {SHOTS.map((s) => (
                <div key={s.key} className="shot-input" tabIndex={0} onPaste={paste(s.key)}>
                  {l.images[s.key] ? (
                    <>
                      <img src={l.images[s.key]} alt={s.label} />
                      <button
                        type="button"
                        className="btn small danger"
                        onClick={() => setL((p) => ({ ...p, images: { ...p.images, [s.key]: undefined } }))}
                      >
                        Remove
                      </button>
                    </>
                  ) : (
                    <label className="drop">
                      <b>{s.label}</b>
                      <span>Click to choose, or focus and Ctrl+V</span>
                      <input type="file" accept="image/*" hidden onChange={(e) => addShot(s.key, e.target.files?.[0])} />
                    </label>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="editor-radar">
            <Radar
              map={map}
              lineups={[l]}
              highlight={l.id}
              onPick={pick}
              pickLabel={pickStep === 'from' ? 'Click where you throw from' : 'Click where it lands'}
            />
            <div className="pick-tools">
              <button type="button" className={`btn small ${pickStep === 'from' ? 'primary' : ''}`} onClick={() => setPickStep('from')}>
                Set throw spot
              </button>
              <button type="button" className={`btn small ${pickStep === 'to' ? 'primary' : ''}`} onClick={() => setPickStep('to')}>
                Set landing spot
              </button>
              <button type="button" className="btn small" onClick={() => setL((p) => ({ ...p, fromPt: undefined, toPt: undefined }))}>
                Clear
              </button>
            </div>
          </div>
        </div>

        <footer className="detail-actions">
          <button className="btn primary" type="submit" disabled={!valid || busy}>
            {busy ? 'Processing image…' : 'Save'}
          </button>
          <button className="btn" type="button" onClick={onClose}>
            Cancel
          </button>
        </footer>
      </form>
    </Modal>
  );
}
