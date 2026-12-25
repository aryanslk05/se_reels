import { useEffect, useMemo, useState } from 'preact/hooks';
import { ChevronDown, Pause, Play, Timer } from 'lucide-preact';
import { UNITS } from '../content/units';
import { buildCie, buildSee, type FullQ } from '../mock';
import { addXp, update } from '../store';
import { useAllUnits } from '../useUnit';
import { Loading, QTag, TopBar, toast } from '../components/ui';
import { ModelAnswer } from '../components/Answer';

export function Mock({ kind }: { kind: string }) {
  const { data: units } = useAllUnits();
  const see = kind === 'see';
  const [seed, setSeed] = useState(() => Math.floor(Date.now() / 1000));
  const paper = useMemo<FullQ[]>(() => (units ? (see ? buildSee(units, seed) : buildCie(units, seed)) : []), [units, seed, see]);
  const [phase, setPhase] = useState<'intro' | 'write' | 'mark' | 'done'>('intro');
  const minutes = see ? 180 : 60;
  const [left, setLeft] = useState(minutes * 60);
  const [run, setRun] = useState(false);
  const [chosen, setChosen] = useState<number[]>([]);
  const [ticks, setTicks] = useState<Record<string, boolean[]>>({});
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(id);
  }, [run]);
  useEffect(() => {
    if (left === 0 && phase === 'write') {
      setRun(false);
      toast('Time is up');
    }
  }, [left]);
  if (!units) return <Loading />;
  if (see && !UNITS.every((u) => u.ready))
    return (
      <main class="page stack">
        <TopBar title="Semester-end mock" fallback="#/practice" />
        <p class="muted">This mock needs all five units.</p>
      </main>
    );
  const need = see ? Math.ceil(paper.length / 2) : 2;
  const title = see ? 'Semester-end mock' : 'CIE mock';
  const outOf = see ? 100 : 30;
  const partScore = (fq: FullQ) =>
    fq.parts.reduce((s, pt) => {
      const t = ticks[pt.q.id] || [];
      return s + (t.filter(Boolean).length / pt.q.marking.length) * pt.q.marks;
    }, 0);
  const total = Math.round(chosen.reduce((s, n) => s + partScore(paper[n - 1]), 0) * 2) / 2;

  if (phase === 'intro')
    return (
      <main class="page stack">
        <TopBar title={title} fallback="#/practice" />
        <div class="card stack">
          <h2>{see ? '100 marks · 3 hours' : '30 marks · 1 hour'}</h2>
          <ul>
            {see ? (
              <li>Two full questions from each unit. Answer one from each unit.</li>
            ) : (
              <li>Three full questions of 15 marks. Answer any two.</li>
            )}
            <li>Write on paper. Use the exam format: definition, diagram, points, example, conclusion.</li>
            <li>When you finish, mark yourself with the model answers and marking points.</li>
          </ul>
        </div>
        <button class="btn primary block" onClick={() => (setPhase('write'), setRun(true))}>
          <Play size={18} /> Start the test
        </button>
        <button class="btn block" onClick={() => setSeed(seed + 1)}>
          New paper
        </button>
        <PaperPreview paper={paper} />
      </main>
    );

  if (phase === 'write')
    return (
      <main class="page">
        <TopBar title={title} fallback="#/practice" />
        <div class="timer card row sticky-timer">
          <Timer aria-hidden="true" />
          <b class="display timer-n grow" role="timer">
            {String(Math.floor(left / 3600))}:{String(Math.floor((left % 3600) / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}
          </b>
          <button class="btn" onClick={() => setRun(!run)}>
            {run ? <Pause size={18} /> : <Play size={18} />} {run ? 'Pause' : 'Resume'}
          </button>
        </div>
        <p class="muted small" style={{ margin: '12px 0' }}>
          Tick the full questions you answer ({need} needed).
        </p>
        <div class="list">
          {paper.map((fq) => (
            <div key={fq.n} class="card paper-q">
              <label class="check">
                <input
                  type="checkbox"
                  checked={chosen.includes(fq.n)}
                  onChange={() => setChosen(chosen.includes(fq.n) ? chosen.filter((x) => x !== fq.n) : [...chosen, fq.n])}
                />
                <b>
                  Question {fq.n} ({fq.marks} marks){see ? ` · Unit ${fq.parts[0].unit}` : ''}
                </b>
              </label>
              <ol class="parts">
                {fq.parts.map((pt) => (
                  <li key={pt.q.id}>
                    <span class="part-l">{pt.label}.</span> {pt.q.q} <span class="tag">{pt.q.marks}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <button class="btn primary block" style={{ marginTop: '16px' }} disabled={chosen.length === 0} onClick={() => (setRun(false), setPhase('mark'))}>
          I have finished: mark my answers
        </button>
      </main>
    );

  if (phase === 'mark')
    return (
      <main class="page">
        <TopBar title="Mark yourself" sub={title} fallback="#/practice" />
        <div class="stack">
          {chosen
            .sort((a, b) => a - b)
            .map((n) => paper[n - 1])
            .map((fq) => (
              <div key={fq.n} class="stack">
                <h2>Question {fq.n}</h2>
                {fq.parts.map((pt) => {
                  const t = ticks[pt.q.id] || pt.q.marking.map(() => false);
                  return (
                    <div key={pt.q.id} class="card stack">
                      <div class="row" style={{ gap: '6px', flexWrap: 'wrap' }}>
                        <b>{pt.label}.</b>
                        <QTag tag={pt.q.tag} paper={pt.q.paper} />
                        <span class="tag">{pt.q.marks} marks</span>
                      </div>
                      <p>{pt.q.q}</p>
                      <details class="model">
                        <summary>
                          <ChevronDown size={16} /> Model answer
                        </summary>
                        <ModelAnswer q={pt.q} />
                      </details>
                      <ul class="checklist">
                        {pt.q.marking.map((m, i) => (
                          <li key={m}>
                            <label class="check">
                              <input type="checkbox" checked={t[i]} onChange={() => setTicks({ ...ticks, [pt.q.id]: t.map((x, k) => (k === i ? !x : x)) })} />
                              <span>{m}</span>
                            </label>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ))}
          <div class="card row between sticky-score">
            <b class="display score">
              {Math.min(total, outOf)} / {outOf}
            </b>
            <button
              class="btn primary"
              onClick={() => {
                update((p) => p.mocks.push({ at: Date.now(), kind, got: Math.min(total, outOf), of: outOf }));
                addXp(Math.round(total));
                setPhase('done');
              }}
            >
              Save result
            </button>
          </div>
        </div>
      </main>
    );

  return (
    <main class="page stack">
      <TopBar title={title} fallback="#/practice" />
      <div class="card stack">
        <h2>
          You scored {Math.min(total, outOf)} / {outOf}
        </h2>
        <p class="muted">Time used: {Math.round((minutes * 60 - left) / 60)} min of {minutes}.</p>
        {chosen.length > need && <p class="muted small">You marked {chosen.length} questions; in the real exam only {need} count.</p>}
      </div>
      <button
        class="btn primary block"
        onClick={() => {
          setSeed(seed + 1);
          setPhase('intro');
          setLeft(minutes * 60);
          setChosen([]);
          setTicks({});
        }}
      >
        Take another mock
      </button>
      <a class="btn block" href="#/practice">
        Back to practice
      </a>
    </main>
  );
}

function PaperPreview({ paper }: { paper: FullQ[] }) {
  return (
    <details class="card">
      <summary>
        <b>Preview the paper</b>
      </summary>
      {paper.map((fq) => (
        <div key={fq.n} style={{ marginTop: '12px' }}>
          <b>
            Q{fq.n} ({fq.marks})
          </b>
          <ol class="parts">
            {fq.parts.map((pt) => (
              <li key={pt.q.id}>
                <span class="part-l">{pt.label}.</span> {pt.q.q}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </details>
  );
}
