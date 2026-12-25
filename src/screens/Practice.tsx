import { Brain, ChevronRight, ClipboardList, Layers, PencilLine, Shuffle, Target, TriangleAlert } from 'lucide-preact';
import { readyUnits, UNITS } from '../content/units';
import { useProgress, weakness } from '../store';
import { useAllUnits, unitStyle } from '../useUnit';

export function Practice() {
  const p = useProgress();
  const { data: units } = useAllUnits();
  const ready = readyUnits();
  const now = Date.now();
  const cards = (units || []).flatMap((u) => u.topics.flatMap((t) => t.cards.map((_, i) => `${t.id}#${i}`)));
  const due = cards.filter((id) => !p.cards[id] || p.cards[id].due <= now).length;
  const weakCount = (units || []).flatMap((u) => u.topics).filter((t) => weakness(p, t.id) > 0).length;
  const allReady = UNITS.every((u) => u.ready);
  return (
    <main class="page">
      <h1>Practice</h1>
      <p class="muted">Quiz, flashcards, written answers and mock tests.</p>

      <h2 class="section-title row" style={{ gap: '8px' }}>
        <Target size={22} aria-hidden="true" /> Quick quiz
      </h2>
      <div class="chips">
        {ready.filter((u) => units?.find((x) => x.n === u.n)?.topics.some((t) => t.quiz.length)).map((u) => (
          <a key={u.n} class="chip" href={`#/quiz/${u.n}`} style={unitStyle(u.n)}>
            Unit {u.n}
          </a>
        ))}
        {ready.length > 1 && (
          <a class="chip" href="#/quiz/mixed">
            <Shuffle size={16} /> Mixed
          </a>
        )}
        {weakCount > 0 && (
          <a class="chip" href="#/quiz/weak">
            <TriangleAlert size={16} /> Weak topics ({weakCount})
          </a>
        )}
      </div>

      <h2 class="section-title row" style={{ gap: '8px' }}>
        <Layers size={22} aria-hidden="true" /> Flashcards
      </h2>
      <a class="tile" href="#/cards/all">
        <Brain aria-hidden="true" />
        <span class="grow">
          <b class="tile-t">Review cards</b>
          <span class="muted small">
            {due} due now · forgotten cards come back sooner
          </span>
        </span>
        <ChevronRight aria-hidden="true" />
      </a>

      <h2 class="section-title row" style={{ gap: '8px' }}>
        <PencilLine size={22} aria-hidden="true" /> Written answers
      </h2>
      <div class="list">
        {ready.map((u) => {
          const qs = (units?.find((x) => x.n === u.n)?.topics || []).flatMap((t) => t.questions);
          const done = qs.filter((q) => p.written[q.id]).length;
          return (
            <a key={u.n} class="tile" href={`#/written/${u.n}`} style={unitStyle(u.n)}>
              <span class="dot big" />
              <span class="grow">
                <b class="tile-t">Unit {u.n} questions</b>
                <span class="muted small">
                  {qs.length} questions · {done} self-scored · timer + model answer
                </span>
              </span>
              <ChevronRight aria-hidden="true" />
            </a>
          );
        })}
      </div>

      <h2 class="section-title row" style={{ gap: '8px' }}>
        <ClipboardList size={22} aria-hidden="true" /> Mock tests
      </h2>
      <div class="list">
        <a class="tile" href="#/mock/cie">
          <span class="grow">
            <b class="tile-t">CIE style</b>
            <span class="muted small">30 marks · 1 hour · answer any 2 of 3 full questions · Units {ready.map((u) => u.n).join(', ')}</span>
          </span>
          <ChevronRight aria-hidden="true" />
        </a>
        {allReady && (
          <a class="tile" href="#/mock/see">
            <span class="grow">
              <b class="tile-t">Semester-end style</b>
              <span class="muted small">100 marks · 3 hours · two questions per unit, answer one from each</span>
            </span>
            <ChevronRight aria-hidden="true" />
          </a>
        )}
      </div>
      {p.mocks.length > 0 && (
        <p class="muted small" style={{ marginTop: '12px' }}>
          Last mock: {p.mocks[p.mocks.length - 1].got} / {p.mocks[p.mocks.length - 1].of}
        </p>
      )}
    </main>
  );
}
