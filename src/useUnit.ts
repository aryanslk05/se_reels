import { useEffect, useState } from 'preact/hooks';
import type { Topic, Unit } from './content/types';
import { loadReadyUnits, loadUnit, unitMeta, unitOfTopic } from './content/units';
import { cacheUnitAudio } from './offline';

export function unitStyle(n: number): Record<string, string> {
  const m = unitMeta(n);
  return m ? { '--u': m.color, '--u-ink': m.ink } : {};
}

type State<T> = { data?: T; error?: unknown; retry: () => void };

export function useUnit(n: number): State<Unit> {
  const [s, set] = useState<{ data?: Unit; error?: unknown }>({});
  const [k, setK] = useState(0);
  useEffect(() => {
    let live = true;
    set({});
    loadUnit(n).then(
      (data) => {
        if (!live) return;
        set({ data });
        // Opening a unit caches its audio for offline use (brief: on open or on "Save unit offline").
        cacheUnitAudio(n, data.topics.length);
      },
      (error) => live && set({ error })
    );
    return () => void (live = false);
  }, [n, k]);
  return { ...s, retry: () => setK((x) => x + 1) };
}

export function useAllUnits(): State<Unit[]> {
  const [s, set] = useState<{ data?: Unit[]; error?: unknown }>({});
  const [k, setK] = useState(0);
  useEffect(() => {
    let live = true;
    loadReadyUnits().then((data) => live && set({ data }), (error) => live && set({ error }));
    return () => void (live = false);
  }, [k]);
  return { ...s, retry: () => setK((x) => x + 1) };
}

export function findTopic(units: Unit[] | undefined, id: string): { unit: Unit; topic: Topic; index: number } | undefined {
  const u = units?.find((x) => x.n === unitOfTopic(id));
  const index = u ? u.topics.findIndex((t) => t.id === id) : -1;
  return u && index >= 0 ? { unit: u, topic: u.topics[index], index } : undefined;
}
