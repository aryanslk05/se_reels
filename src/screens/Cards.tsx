import { useMemo, useState } from 'preact/hooks';
import { Check, RotateCcw, X } from 'lucide-preact';
import { get, gradeCard } from '../store';
import { useAllUnits } from '../useUnit';
import { Loading, TopBar } from '../components/ui';

interface C {
  id: string;
  front: string;
  back: string;
  topic: string;
  unit: number;
}

const SESSION = 20;

/** Leitner flashcards: due cards first, then new ones. "Forgot" puts the card back 3 places later. */
export function Cards({ which }: { which: string }) {
  const { data: units } = useAllUnits();
  const [round, setRound] = useState(0);
  const initial = useMemo<C[]>(() => {
    if (!units) return [];
    const p = get();
    const now = Date.now();
    const all = units
      .filter((u) => which === 'all' || u.n === Number(which))
      .flatMap((u) => u.topics.flatMap((t) => t.cards.map((c, i) => ({ id: `${t.id}#${i}`, ...c, topic: t.title, unit: u.n }))));
    const due = all.filter((c) => p.cards[c.id] && p.cards[c.id].due <= now).sort((a, b) => p.cards[a.id].box - p.cards[b.id].box);
    const fresh = all.filter((c) => !p.cards[c.id]);
    return [...due, ...fresh].slice(0, SESSION);
  }, [units, which, round]);
  const [queue, setQueue] = useState<C[] | null>(null);
  const [flip, setFlip] = useState(false);
  const [stats, setStats] = useState({ knew: 0, forgot: 0 });
  if (!units) return <Loading />;
  const q = queue ?? initial;
  const title = which === 'all' ? 'Flashcards' : `Unit ${which} flashcards`;
  if (!q.length) {
    const next = Object.values(get().cards).filter((c) => c.due > Date.now()).sort((a, b) => a.due - b.due)[0];
    return (
      <main class="page stack">
        <TopBar title={title} fallback="#/practice" />
        <div class="card stack">
          <h2>{stats.knew + stats.forgot ? 'Session done.' : 'Nothing due right now.'}</h2>
          {stats.knew + stats.forgot > 0 && (
            <p>
              Knew {stats.knew} · Forgot {stats.forgot}
            </p>
          )}
          {next && <p class="muted">Next card is due {new Date(next.due).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' })}.</p>}
        </div>
        <button class="btn block" onClick={() => (setQueue(null), setRound(round + 1), setStats({ knew: 0, forgot: 0 }))}>
          <RotateCcw size={18} /> Check again
        </button>
      </main>
    );
  }
  const c = q[0];
  const grade = (knew: boolean) => {
    gradeCard(c.id, knew);
    const rest = q.slice(1);
    if (!knew) rest.splice(Math.min(3, rest.length), 0, c); // comes back sooner
    setQueue(rest);
    setFlip(false);
    setStats((s) => (knew ? { ...s, knew: s.knew + 1 } : { ...s, forgot: s.forgot + 1 }));
  };
  return (
    <main class="page">
      <TopBar title={title} sub={`${q.length} left`} fallback="#/practice" />
      <button class={'flash press' + (flip ? ' flipped' : '')} onClick={() => setFlip(!flip)} aria-label={flip ? 'Show question' : 'Show answer'}>
        <span class="eyebrow">
          Unit {c.unit} · {c.topic}
        </span>
        <span class="flash-text">{flip ? c.back : c.front}</span>
        <span class="muted small">{flip ? 'Answer' : 'Tap to see the answer'}</span>
      </button>
      <div class="row" style={{ marginTop: '16px' }}>
        <button class="btn grow forgot" onClick={() => grade(false)} disabled={!flip}>
          <X size={20} /> Forgot
        </button>
        <button class="btn primary grow" onClick={() => grade(true)} disabled={!flip}>
          <Check size={20} /> Knew it
        </button>
      </div>
    </main>
  );
}
