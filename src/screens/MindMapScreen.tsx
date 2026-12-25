import { useMemo, useState } from 'preact/hooks';
import { Clapperboard, FileText, Target } from 'lucide-preact';
import type { Unit } from '../content/types';
import { unitMeta } from '../content/units';
import { useProgress } from '../store';
import { findTopic, useAllUnits } from '../useUnit';
import { Loading, Sheet, Stars, TopBar } from '../components/ui';
import { MindMap, type MNode } from '../components/MindMap';

// One hue per topic, spread around the colour wheel.
const hueFor = (i: number, n: number) => Math.round((i * 360) / n + 20) % 360;

function unitNode(u: Unit, withPoints: boolean): MNode {
  const m = unitMeta(u.n)!;
  return {
    id: `u${u.n}`,
    label: `Unit ${u.n}: ${m.short}`,
    kind: 'branch',
    color: m.color,
    children: u.topics.map((t, i) => ({
      id: t.id,
      label: t.title,
      kind: 'branch',
      hue: hueFor(i, u.topics.length),
      stars: t.importance,
      children: withPoints ? t.points.map((p, j) => ({ id: `${t.id}#${j}`, label: p.k, kind: 'leaf' as const })) : undefined,
    })),
  };
}

export function MindMapScreen({ which }: { which: string }) {
  const { data: units } = useAllUnits();
  const p = useProgress();
  const [sheet, setSheet] = useState<string | null>(null);
  const root = useMemo<MNode | null>(() => {
    if (!units) return null;
    if (which === 'all') {
      return { id: 'root', label: 'Software Engineering', kind: 'root', color: '#f4f2ed', children: units.map((u) => unitNode(u, true)) };
    }
    const u = units.find((x) => x.n === Number(which));
    if (!u) return null;
    const n = unitNode(u, true);
    return { ...n, id: 'root', kind: 'root', label: u.title };
  }, [units, which]);
  if (!units) return <Loading />;
  if (!root)
    return (
      <main class="page">
        <TopBar title="Map not found" fallback="#/maps" />
      </main>
    );
  const info = sheet ? findTopic(units, sheet) : undefined;
  const n = which === 'all' ? 0 : Number(which);
  const title = n ? `Unit ${n} mind map` : 'Software Engineering mind map';
  return (
    <main class="page wide mm-page">
      <TopBar title={n ? `Unit ${n}` : 'Whole subject'} sub="Mind map" fallback="#/maps" />
      <MindMap root={root} light={p.settings.theme === 'light'} title={title} onInfo={setSheet} fileName={n ? `se-unit${n}-mindmap.png` : 'se-mindmap.png'} />
      <p class="muted small mm-legend">
        Drag to move · pinch or scroll to zoom · tap <b>i</b> for the topic sheet
      </p>
      <Sheet open={!!info} onClose={() => setSheet(null)} label={info?.topic.title || 'Topic'}>
        {info && (
          <div class="stack">
            <div class="eyebrow">Unit {info.unit.n}</div>
            <h2>{info.topic.title}</h2>
            <Stars n={info.topic.importance} />
            <p>{info.topic.idea}</p>
            <ul class="points">
              {info.topic.points.map((pt) => (
                <li key={pt.k}>
                  <b>{pt.k}:</b> {pt.t}
                </li>
              ))}
            </ul>
            <div class="sheet-actions">
              {info.topic.reel && (
                <a class="btn primary" href={`#/reel/${info.unit.n}/${info.index}`}>
                  <Clapperboard size={18} /> Reel
                </a>
              )}
              <a class="btn" href={`#/topic/${info.topic.id}`}>
                <FileText size={18} /> Questions
              </a>
              <a class="btn" href={`#/quiz/${info.unit.n}?t=${info.topic.id}`}>
                <Target size={18} /> Quiz
              </a>
            </div>
          </div>
        )}
      </Sheet>
    </main>
  );
}
