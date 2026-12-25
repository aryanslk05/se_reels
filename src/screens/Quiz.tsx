import { useMemo, useState } from 'preact/hooks';
import { ArrowRight, RotateCcw } from 'lucide-preact';
import type { QuizQ, Topic } from '../content/types';
import { useRoute } from '../router';
import { get, recordQuiz, weakness } from '../store';
import { useAllUnits } from '../useUnit';
import { Loading, Ring, TopBar, seededOrder } from '../components/ui';

interface Item {
  t: Topic;
  q: QuizQ;
  unit: number;
  key: string;
}

export function Quiz({ which }: { which: string }) {
  const { data: units } = useAllUnits();
  const r = useRoute();
  const only = r.query.get('t');
  const [round, setRound] = useState(0);
  const items = useMemo<Item[]>(() => {
    if (!units) return [];
    const p = get();
    let pool = units.flatMap((u) => u.topics.flatMap((t) => t.quiz.map((q, i) => ({ t, q, unit: u.n, key: `${t.id}-${i}` }))));
    if (only) pool = pool.filter((x) => x.t.id === only);
    else if (which === 'weak') pool = pool.filter((x) => weakness(p, x.t.id) > 0);
    else if (which !== 'mixed') pool = pool.filter((x) => x.unit === Number(which));
    const ord = seededOrder(pool.length, `${which}-${round}-${Date.now() >> 16}`);
    return ord.map((i) => pool[i]).slice(0, only ? 3 : 10);
  }, [units, which, only, round]);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  if (!units) return <Loading />;
  const title = only ? 'Topic quiz' : which === 'mixed' ? 'Mixed quiz' : which === 'weak' ? 'Weak topics' : `Unit ${which} quiz`;
  if (!items.length)
    return (
      <main class="page stack">
        <TopBar title={title} fallback="#/practice" />
        <p class="muted">No questions here yet. Answer a few quizzes first, then weak topics will show up.</p>
      </main>
    );
  if (i >= items.length) {
    return (
      <main class="page stack">
        <TopBar title={title} fallback="#/practice" />
        <div class="card result">
          <Ring value={score / items.length} size={110} stroke={10}>
            <b class="display" style={{ fontSize: '26px' }}>
              {score}/{items.length}
            </b>
          </Ring>
          <h2>{score === items.length ? 'Full marks.' : score >= items.length * 0.7 ? 'Good. Review the ones you missed.' : 'Watch the reels for the topics you missed.'}</h2>
        </div>
        <button class="btn primary block" onClick={() => (setRound(round + 1), setI(0), setScore(0), setPick(null))}>
          <RotateCcw size={18} /> New round
        </button>
        <a class="btn block" href="#/practice">
          Back to practice
        </a>
      </main>
    );
  }
  const it = items[i];
  const ord = seededOrder(it.q.options.length, it.key + round);
  const answer = (k: number) => {
    if (pick !== null) return;
    setPick(k);
    const ok = k === it.q.a;
    if (ok) setScore(score + 1);
    recordQuiz(it.t.id, ok);
  };
  return (
    <main class="page">
      <TopBar title={title} sub={`Question ${i + 1} of ${items.length}`} fallback="#/practice" />
      <div class="bar" aria-hidden="true">
        <i style={{ transform: `scaleX(${i / items.length})` }} />
      </div>
      <div class="stack" style={{ marginTop: '20px' }}>
        <div class="eyebrow">
          Unit {it.unit} · {it.t.title}
        </div>
        <h2 class="quiz-q">{it.q.q}</h2>
        <div class="list">
          {ord.map((k) => (
            <button key={k} class={'opt' + (pick !== null && k === it.q.a ? ' right burst' : '') + (pick === k && k !== it.q.a ? ' wrong shake' : '')} disabled={pick !== null} onClick={() => answer(k)}>
              {it.q.options[k]}
            </button>
          ))}
        </div>
        {pick !== null && (
          <div class={'callout' + (pick === it.q.a ? '' : ' warn')} role="status">
            <b>{pick === it.q.a ? 'Correct.' : 'Not quite.'}</b> {it.q.why}
          </div>
        )}
        <button class="btn primary block" disabled={pick === null} onClick={() => (setI(i + 1), setPick(null))}>
          {i + 1 < items.length ? 'Next question' : 'See score'} <ArrowRight size={18} />
        </button>
      </div>
    </main>
  );
}
