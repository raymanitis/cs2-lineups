import { useEffect, useMemo, useRef, useState } from 'react';
import type { Lineup, Side, Site, UtilType } from './types';
import { MAPS, mapById } from './data/maps';
import { TYPE_COLOR, TYPE_LABEL } from './labels';
import { newId, useLineups } from './store';
import { Radar } from './components/Radar';
import { LineupCard } from './components/LineupCard';
import { LineupDetail } from './components/LineupDetail';
import { LineupEditor } from './components/LineupEditor';
import { Practice } from './components/Practice';

const ORDERED_MAPS = [...MAPS].sort((a, b) => Number(b.pool) - Number(a.pool));

function useRoute() {
  const read = () => location.hash.replace(/^#\/?/, '') || ORDERED_MAPS[0].id;
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

type Source = 'all' | 'mine' | 'catalog';

export default function App() {
  const route = useRoute();
  const store = useLineups();
  const map = mapById(route);

  const [types, setTypes] = useState<UtilType[]>([]);
  const [side, setSide] = useState<Side | 'all'>('all');
  const [site, setSite] = useState<Site | 'all'>('all');
  const [source, setSource] = useState<Source>('all');
  const [q, setQ] = useState('');
  const [hover, setHover] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [editing, setEditing] = useState<Lineup | null>(null);
  const importRef = useRef<HTMLInputElement>(null);

  const forMap = useMemo(() => store.all.filter((l) => l.map === map?.id), [store.all, map]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const l of store.all) c[l.map] = (c[l.map] ?? 0) + 1;
    return c;
  }, [store.all]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return forMap
      .filter((l) => !types.length || types.includes(l.type))
      .filter((l) => side === 'all' || l.side === side)
      .filter((l) => site === 'all' || l.site === site)
      .filter((l) => source === 'all' || (source === 'mine' ? !l.builtin : l.builtin))
      .filter((l) => !needle || `${l.name} ${l.from} ${l.to} ${l.purpose ?? ''}`.toLowerCase().includes(needle))
      .sort((a, b) => Number(!!a.builtin) - Number(!!b.builtin) || a.site.localeCompare(b.site) || a.name.localeCompare(b.name));
  }, [forMap, types, side, site, source, q]);

  const open = store.all.find((l) => l.id === openId);

  const startNew = () =>
    setEditing({
      id: newId(),
      map: map?.id ?? MAPS[0].id,
      name: '',
      type: types[0] ?? 'smoke',
      side: side === 'all' ? 'T' : side,
      site: site === 'all' ? 'A' : site,
      from: '',
      to: '',
      movement: 'stand',
      click: 'left',
      images: {},
      updatedAt: 0,
    });

  const toggleType = (t: UtilType) => setTypes((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  return (
    <div className="app">
      <header className="top">
        <a className="brand" href="#/">
          <span className="logo" /> CS2 Lineups
        </a>
        <nav className="maps">
          {ORDERED_MAPS.map((m) => (
            <a key={m.id} href={`#/${m.id}`} className={`map-tab ${m.id === route ? 'on' : ''} ${m.pool ? '' : 'off-pool'}`}>
              {m.name}
              <small>{counts[m.id] ?? 0}</small>
            </a>
          ))}
          <a href="#/practice" className={`map-tab ${route === 'practice' ? 'on' : ''}`}>
            Practice cfg
          </a>
        </nav>
      </header>

      {store.error && (
        <div className="banner" onClick={() => store.setError(null)}>
          {store.error} <u>Dismiss</u>
        </div>
      )}

      {route === 'practice' && <Practice />}

      {route !== 'practice' && !map && (
        <section className="practice">
          <h1>Map not found</h1>
          <a href={`#/${ORDERED_MAPS[0].id}`}>Go to {ORDERED_MAPS[0].name}</a>
        </section>
      )}

      {map && (
        <main className="layout">
          <aside className="side">
            <Radar map={map} lineups={shown} highlight={hover} onSelect={setOpenId} onHover={setHover} />
            <p className="hint">
              Dots show lineups with saved radar spots. Add spots by editing a lineup.
            </p>
            <div className="data-tools">
              <button className="btn small" onClick={store.exportJson} disabled={!store.user.length}>
                Export mine ({store.user.length})
              </button>
              <button className="btn small" onClick={() => importRef.current?.click()}>
                Import
              </button>
              {store.hiddenCount > 0 && (
                <button className="btn small" onClick={store.restoreBuiltins}>
                  Restore hidden ({store.hiddenCount})
                </button>
              )}
              <input
                ref={importRef}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (f) {
                    const n = await store.importJson(f);
                    if (n) alert(`Imported ${n} lineups.`);
                  }
                }}
              />
            </div>
          </aside>

          <section className="content">
            <div className="toolbar">
              <h1>{map.name}</h1>
              <input className="search" placeholder="Search window, CT, jungle…" value={q} onChange={(e) => setQ(e.target.value)} />
              <button className="btn primary" onClick={startNew}>
                + Add lineup
              </button>
            </div>

            <div className="filters">
              <div className="group">
                {(Object.keys(TYPE_LABEL) as UtilType[]).map((t) => (
                  <button
                    key={t}
                    className={`pill ${types.includes(t) ? 'on' : ''}`}
                    style={{ ['--type' as string]: TYPE_COLOR[t] }}
                    onClick={() => toggleType(t)}
                  >
                    <i /> {TYPE_LABEL[t]}
                  </button>
                ))}
              </div>
              <Seg value={side} set={setSide} options={['all', 'T', 'CT']} />
              <Seg value={site} set={setSite} options={['all', 'A', 'Mid', 'B', 'Other']} />
              <Seg value={source} set={setSource} options={['all', 'mine', 'catalog']} />
            </div>

            {shown.length ? (
              <div className="grid">
                {shown.map((l) => (
                  <LineupCard key={l.id} l={l} active={hover === l.id} onOpen={() => setOpenId(l.id)} onHover={setHover} />
                ))}
              </div>
            ) : (
              <div className="empty">
                No lineups match. <button className="link" onClick={startNew}>Add one</button>
              </div>
            )}
          </section>
        </main>
      )}

      {open && mapById(open.map) && !editing && (
        <LineupDetail
          l={open}
          map={mapById(open.map)!}
          onClose={() => setOpenId(null)}
          onEdit={() => setEditing(open)}
          onDelete={() => {
            store.remove(open.id);
            setOpenId(null);
          }}
        />
      )}

      {editing && (
        <LineupEditor
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={(l) => {
            store.save(l);
            setEditing(null);
            setOpenId(l.id);
            if (l.map !== route) location.hash = `#/${l.map}`;
          }}
        />
      )}

      <footer className="foot">
        Lineups are saved in this browser only. Export them to back up or share. Not affiliated with Valve or FACEIT.
      </footer>
    </div>
  );
}

function Seg<T extends string>({ value, set, options }: { value: T; set: (v: T) => void; options: T[] }) {
  return (
    <div className="seg">
      {options.map((o) => (
        <button key={o} className={value === o ? 'on' : ''} onClick={() => set(o)}>
          {o === 'all' ? 'All' : o[0].toUpperCase() + o.slice(1)}
        </button>
      ))}
    </div>
  );
}
