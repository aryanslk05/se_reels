import { useMemo, useState } from 'preact/hooks';
import { Search as SearchIcon } from 'lucide-preact';
import { useAllUnits, unitStyle } from '../useUnit';
import { Loading, TopBar } from '../components/ui';

interface Hit {
  kind: 'Topic' | 'Point' | 'Question' | 'Flashcard';
  title: string;
  text: string;
  href: string;
  unit: number;
  score: number;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ');

export function Search() {
  const { data: units } = useAllUnits();
  const [q, setQ] = useState('');
  const index = useMemo(() => {
    if (!units) return [];
    const out: Omit<Hit, 'score'>[] = [];
    for (const u of units)
      for (const t of u.topics) {
        out.push({ kind: 'Topic', title: t.title, text: t.idea, href: `#/topic/${t.id}`, unit: u.n });
        for (const p of t.points) out.push({ kind: 'Point', title: p.k, text: `${p.t} (${t.title})`, href: `#/topic/${t.id}`, unit: u.n });
        for (const x of t.questions) out.push({ kind: 'Question', title: x.q, text: `${x.marks} marks · ${t.title}`, href: `#/written/${u.n}?q=${x.id}`, unit: u.n });
        for (const c of t.cards) out.push({ kind: 'Flashcard', title: c.front, text: c.back, href: `#/topic/${t.id}`, unit: u.n });
      }
    return out.map((h) => ({ ...h, hay: norm(h.title + ' ' + h.text), titleN: norm(h.title) }));
  }, [units]);
  const hits = useMemo<Hit[]>(() => {
    const words = norm(q).split(' ').filter((w) => w.length > 1);
    if (!words.length) return [];
    return index
      .filter((h) => words.every((w) => h.hay.includes(w)))
      .map((h) => ({ ...h, score: words.reduce((s, w) => s + (h.titleN.includes(w) ? 3 : 1), 0) + (h.kind === 'Topic' ? 2 : 0) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 40);
  }, [q, index]);
  if (!units) return <Loading />;
  return (
    <main class="page">
      <TopBar title="Search" />
      <label class="search-field">
        <SearchIcon size={20} aria-hidden="true" />
        <input type="search" placeholder="e.g. waterfall, scrum master, ethics" value={q} onInput={(e) => setQ((e.target as HTMLInputElement).value)} autoFocus aria-label="Search" />
      </label>
      {q.trim().length > 1 && (
        <p class="muted small" role="status" style={{ margin: '12px 0' }}>
          {hits.length ? `${hits.length} result${hits.length === 1 ? '' : 's'}` : 'No results. Try a shorter word.'}
        </p>
      )}
      <div class="list">
        {hits.map((h, i) => (
          <a key={i} class="tile hit" href={h.href} style={unitStyle(h.unit)}>
            <span class="grow">
              <span class="eyebrow">
                {h.kind} · Unit {h.unit}
              </span>
              <b class="tile-t">{h.title}</b>
              <span class="muted small hit-text">{h.text}</span>
            </span>
          </a>
        ))}
      </div>
    </main>
  );
}
