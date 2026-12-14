import { useCallback, useMemo, useState } from 'react';
import type { Lineup } from './types';
import { SEED } from './data/seed';

const USER_KEY = 'cs2lu.user.v1';
const HIDDEN_KEY = 'cs2lu.hidden.v1';

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function persist(key: string, value: unknown): string | null {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return null;
  } catch {
    return 'Browser storage is full. Export your lineups, then use smaller screenshots or delete some.';
  }
}

export function useLineups() {
  // Saved user lineups. One with a seed's id replaces that seed.
  const [user, setUser] = useState<Lineup[]>(() => load(USER_KEY, []));
  const [hidden, setHidden] = useState<string[]>(() => load(HIDDEN_KEY, []));
  const [error, setError] = useState<string | null>(null);

  const all = useMemo(() => {
    const byId = new Map<string, Lineup>();
    for (const l of SEED) if (!hidden.includes(l.id)) byId.set(l.id, l);
    for (const l of user) byId.set(l.id, l);
    return [...byId.values()];
  }, [user, hidden]);

  const save = useCallback((l: Lineup) => {
    setUser((prev) => {
      const next = [...prev.filter((p) => p.id !== l.id), { ...l, builtin: false, updatedAt: Date.now() }];
      setError(persist(USER_KEY, next));
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setUser((prev) => {
      const next = prev.filter((p) => p.id !== id);
      persist(USER_KEY, next);
      return next;
    });
    if (SEED.some((s) => s.id === id)) {
      setHidden((prev) => {
        const next = [...new Set([...prev, id])];
        persist(HIDDEN_KEY, next);
        return next;
      });
    }
  }, []);

  const restoreBuiltins = useCallback(() => {
    setHidden([]);
    persist(HIDDEN_KEY, []);
  }, []);

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify({ version: 1, lineups: user }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `cs2-lineups-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }, [user]);

  const importJson = useCallback(async (file: File) => {
    try {
      const data = JSON.parse(await file.text());
      const incoming: Lineup[] = Array.isArray(data) ? data : data.lineups;
      if (!Array.isArray(incoming)) throw new Error('no lineups array');
      const valid = incoming.filter((l) => l && typeof l.id === 'string' && typeof l.map === 'string' && l.name);
      setUser((prev) => {
        const byId = new Map(prev.map((p) => [p.id, p]));
        for (const l of valid) byId.set(l.id, { ...l, images: l.images ?? {}, builtin: false });
        const next = [...byId.values()];
        setError(persist(USER_KEY, next));
        return next;
      });
      return valid.length;
    } catch {
      setError('That file is not a lineup export.');
      return 0;
    }
  }, []);

  return { all, user, hiddenCount: hidden.length, error, setError, save, remove, restoreBuiltins, exportJson, importJson };
}

/** Shrinks a screenshot so many of them fit in browser storage. */
export function compressImage(file: File, maxW = 1280, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxW / img.width);
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/jpeg', quality));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

export const newId = () => `u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
