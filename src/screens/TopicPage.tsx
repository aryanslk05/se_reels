import { useState } from 'preact/hooks';
import { ChevronDown, Lightbulb, PencilLine, Play, TriangleAlert } from 'lucide-preact';
import { unitOfTopic } from '../content/units';
import type { ExamQuestion } from '../content/types';
import { useUnit } from '../useUnit';
import { useProgress } from '../store';
import { Failed, Loading, Stars, TopBar } from '../components/ui';
import { HowToDraw } from '../components/Diagram';
import { ModelAnswer, QuestionHead } from '../components/Answer';

export function TopicPage({ id }: { id: string }) {
  const n = unitOfTopic(id);
  const { data: unit, error, retry } = useUnit(n);
  const p = useProgress();
  if (error) return <main class="page"><Failed retry={retry} /></main>;
  if (!unit) return <Loading />;
  const index = unit.topics.findIndex((t) => t.id === id);
  const t = unit.topics[index];
  if (!t)
    return (
      <main class="page stack">
        <TopBar title="Topic not found" />
        <a class="btn primary" href={`#/unit/${n}`}>
          Back to Unit {n}
        </a>
      </main>
    );
  return (
    <main class="page">
      <TopBar title={t.title} sub={`Unit ${n} · Topic ${index + 1}`} fallback={`#/unit/${n}`} />
      <div class="stack">
        <div class="row" style={{ gap: '10px', flexWrap: 'wrap' }}>
          <Stars n={t.importance} />
          <span class="muted small">{t.importance === 3 ? 'Must do' : t.importance === 2 ? 'Should do' : 'Read once'}</span>
          {p.seen[t.id] && <span class="tag">Reel watched</span>}
        </div>
        <p class="idea">{t.idea}</p>
        {t.reel && (
          <a class="btn primary block" href={`#/reel/${n}/${index}`}>
            <Play size={20} fill="currentColor" /> Watch the reel
          </a>
        )}

        <h2 class="section-title">Exam points</h2>
        <ul class="points">
          {t.points.map((pt) => (
            <li key={pt.k}>
              <b>{pt.k}:</b> {pt.t}
            </li>
          ))}
        </ul>

        <h2 class="section-title">Diagram</h2>
        <div class="card">
          <HowToDraw d={t.diagram} />
        </div>

        <div class="callout">
          <div class="row" style={{ gap: '6px' }}>
            <Lightbulb size={18} aria-hidden="true" /> <b>Memory trick</b>
          </div>
          <p>{t.trick}</p>
        </div>
        <div class="callout warn">
          <div class="row" style={{ gap: '6px' }}>
            <TriangleAlert size={18} aria-hidden="true" /> <b>Common mistake</b>
          </div>
          <p>{t.mistake}</p>
        </div>

        {t.questions.length > 0 && (
          <>
            <h2 class="section-title">Exam questions</h2>
            <div class="list">
              {t.questions.map((q) => (
                <QuestionItem key={q.id} q={q} unit={n} />
              ))}
            </div>
          </>
        )}

        {t.cards.length > 0 && (
          <>
            <h2 class="section-title">Flashcards</h2>
            <div class="list">
              {t.cards.map((c) => (
                <details key={c.front} class="card fc-mini">
                  <summary>
                    <b>{c.front}</b>
                  </summary>
                  <p>{c.back}</p>
                </details>
              ))}
            </div>
          </>
        )}
        {(t.quiz.length > 0 || t.cards.length > 0) && (
          <div class="row">
            {t.quiz.length > 0 && (
              <a class="btn grow" href={`#/quiz/${n}?t=${t.id}`}>
                Quiz this topic
              </a>
            )}
            {t.cards.length > 0 && (
              <a class="btn grow" href={`#/cards/${n}`}>
                Flashcards
              </a>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

function QuestionItem({ q, unit }: { q: ExamQuestion; unit: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div class="card q-item" id={q.id}>
      <QuestionHead q={q} />
      <div class="row" style={{ marginTop: '10px' }}>
        <button class="btn grow" aria-expanded={open} onClick={() => setOpen(!open)}>
          <ChevronDown size={18} style={{ transform: open ? 'rotate(180deg)' : 'none' }} /> {open ? 'Hide answer' : 'Model answer'}
        </button>
        <a class="btn ghost" href={`#/written/${unit}?q=${q.id}`} aria-label="Practise writing this answer">
          <PencilLine size={18} /> Practise
        </a>
      </div>
      {open && (
        <div class="q-answer">
          <ModelAnswer q={q} />
          <div class="marking">
            <div class="eyebrow">Marking points</div>
            <ul>
              {q.marking.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
