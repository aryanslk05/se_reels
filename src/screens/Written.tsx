import { useEffect, useState } from 'preact/hooks';
import { Check, ChevronRight, Pause, Play, Timer } from 'lucide-preact';
import type { ExamQuestion } from '../content/types';
import { update, useProgress, addXp } from '../store';
import { useUnit } from '../useUnit';
import { Failed, Loading, QTag, TopBar, toast } from '../components/ui';
import { ModelAnswer, QuestionHead } from '../components/Answer';

const minutesFor = (marks: number) => Math.max(4, Math.round(marks * 1.8));

export function Written({ n, qid }: { n: number; qid: string | null }) {
  const { data: unit, error, retry } = useUnit(n);
  const p = useProgress();
  const [filter, setFilter] = useState<'all' | 'cie' | 'likely'>('all');
  if (error) return <main class="page"><Failed retry={retry} /></main>;
  if (!unit) return <Loading />;
  const all = unit.topics.flatMap((t) => t.questions.map((q) => ({ q, t })));
  const found = qid ? all.find((x) => x.q.id === qid) : undefined;
  if (found) return <WriteOne q={found.q} unit={n} topic={found.t.title} />;
  const list = all.filter((x) => filter === 'all' || x.q.tag === filter);
  return (
    <main class="page">
      <TopBar title={`Unit ${n} questions`} sub="Written answers" fallback="#/practice" />
      <div class="chips" role="group" aria-label="Filter questions">
        {(['all', 'cie', 'likely'] as const).map((f) => (
          <button key={f} class="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f === 'cie' ? 'Asked in CIE' : 'Likely'}
          </button>
        ))}
      </div>
      <div class="list" style={{ marginTop: '16px' }}>
        {list.map(({ q, t }) => (
          <a key={q.id} class="tile q-tile" href={`#/written/${n}?q=${q.id}`}>
            <span class="grow">
              <span class="row" style={{ gap: '6px', flexWrap: 'wrap' }}>
                <QTag tag={q.tag} paper={q.paper} />
                <span class="tag">{q.marks} marks</span>
                {p.written[q.id] && (
                  <span class="tag">
                    <Check size={12} /> {p.written[q.id].got}/{p.written[q.id].of}
                  </span>
                )}
              </span>
              <b class="tile-t" style={{ marginTop: '6px' }}>
                {q.q}
              </b>
              <span class="muted small">{t.title}</span>
            </span>
            <ChevronRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </main>
  );
}

function WriteOne({ q, unit, topic }: { q: ExamQuestion; unit: number; topic: string }) {
  const total = minutesFor(q.marks) * 60;
  const [left, setLeft] = useState(total);
  const [run, setRun] = useState(false);
  const [shown, setShown] = useState(false);
  const [ticks, setTicks] = useState<boolean[]>(() => q.marking.map(() => false));
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setLeft((l) => (l <= 1 ? (setRun(false), 0) : l - 1)), 1000);
    return () => clearInterval(id);
  }, [run]);
  useEffect(() => {
    const vis = () => document.hidden && setRun(false);
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  }, []);
  const got = Math.round((ticks.filter(Boolean).length / q.marking.length) * q.marks * 2) / 2;
  const save = () => {
    update((p) => {
      p.written[q.id] = { got, of: q.marks, at: Date.now() };
    });
    addXp(Math.round(got * 2));
    toast(`Saved: ${got} / ${q.marks}`);
  };
  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  return (
    <main class="page">
      <TopBar title="Write your answer" sub={topic} fallback={`#/written/${unit}`} />
      <div class="stack">
        <div class="card">
          <QuestionHead q={q} />
        </div>
        <div class={'timer card row' + (left === 0 ? ' timer-up' : '')}>
          <Timer aria-hidden="true" />
          <div class="grow">
            <b class="display timer-n" role="timer" aria-live="off">
              {mm}:{ss}
            </b>
            <span class="muted small">{left === 0 ? 'Time is up. Finish your last point.' : `Suggested: ${minutesFor(q.marks)} min for ${q.marks} marks`}</span>
          </div>
          <button class="btn" onClick={() => setRun(!run)} disabled={left === 0}>
            {run ? <Pause size={18} /> : <Play size={18} />} {run ? 'Pause' : left < total ? 'Resume' : 'Start'}
          </button>
        </div>
        <p class="muted small">Write the answer on paper first: definition, diagram, bold-keyword points, example, conclusion.</p>
        {!shown ? (
          <button class="btn primary block" onClick={() => (setShown(true), setRun(false))}>
            Show model answer and score myself
          </button>
        ) : (
          <>
            <div class="card">
              <h2 style={{ marginBottom: '12px' }}>Model answer</h2>
              <ModelAnswer q={q} />
            </div>
            <div class="card stack">
              <h2>Score yourself</h2>
              <p class="muted small">Tick each point your answer has.</p>
              <ul class="checklist">
                {q.marking.map((m, i) => (
                  <li key={m}>
                    <label class="check">
                      <input type="checkbox" checked={ticks[i]} onChange={() => setTicks(ticks.map((t, k) => (k === i ? !t : t)))} />
                      <span>{m}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <div class="row between">
                <b class="display score">
                  {got} / {q.marks}
                </b>
                <button class="btn primary" onClick={save}>
                  Save score
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
