import { ChevronRight, Printer } from 'lucide-preact';
import { readyUnits } from '../content/units';
import { useUnit, unitStyle } from '../useUnit';
import { Failed, Loading, QTag, Stars, TopBar } from '../components/ui';
import { DiagramSvg } from '../components/Diagram';
import { Table } from '../components/Answer';

export function CheatHub() {
  return (
    <main class="page">
      <h1>Cheat sheets</h1>
      <p class="muted">One page per unit. Prints cleanly in black and white, or save as PDF.</p>
      <div class="list" style={{ marginTop: '20px' }}>
        {readyUnits().map((m) => (
          <a key={m.n} class="tile" href={`#/cheat/${m.n}`} style={unitStyle(m.n)}>
            <span class="dot big" />
            <span class="grow">
              <b class="tile-t">Unit {m.n}</b>
              <span class="muted small">{m.title}</span>
            </span>
            <ChevronRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </main>
  );
}

export function CheatSheet({ n }: { n: number }) {
  const { data: unit, error, retry } = useUnit(n);
  if (error) return <main class="page"><Failed retry={retry} /></main>;
  if (!unit) return <Loading />;
  const qs = unit.topics
    .flatMap((t) => t.questions.map((q) => ({ q, t })))
    .sort((a, b) => {
      const rank = (x: typeof a) => (x.q.tag === 'cie' ? 0 : x.q.tag === 'likely' ? 10 : 20) - x.t.importance * 2;
      return rank(a) - rank(b);
    });
  const tables = unit.topics.flatMap((t) => t.questions.filter((q) => q.answer.table).map((q) => ({ q, t })));
  return (
    <main class="page cheat">
      <TopBar
        title={`Unit ${n} cheat sheet`}
        sub={unit.title}
        fallback="#/cheat"
        right={
          <button class="icon-btn no-print" aria-label="Print or save as PDF" onClick={() => print()}>
            <Printer />
          </button>
        }
      />
      <h1 class="print-only">
        Unit {n}: {unit.title}
      </h1>

      <section>
        <h2 class="section-title">Definitions and key points</h2>
        <div class="cheat-grid">
          {unit.topics.map((t, i) => (
            <article key={t.id} class="cheat-card">
              <h3>
                {i + 1}. {t.title} <Stars n={t.importance} />
              </h3>
              <p class="cheat-idea">{t.idea}</p>
              <ul>
                {t.points.slice(0, 4).map((p) => (
                  <li key={p.k}>
                    <b>{p.k}:</b> {p.t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section class="page-break">
        <h2 class="section-title">Diagrams to draw</h2>
        <div class="cheat-diagrams">
          {unit.topics.map((t) => (
            <figure key={t.id} class="cheat-fig">
              <DiagramSvg d={t.diagram} />
              <figcaption>{t.diagram.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {tables.length > 0 && (
        <section>
          <h2 class="section-title">Comparison tables</h2>
          <div class="stack">
            {tables.map(({ q }) => (
              <div key={q.id}>
                <h3 class="cheat-th">{q.q}</h3>
                <Table head={q.answer.table!.head} rows={q.answer.table!.rows} />
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 class="section-title">Memory tricks</h2>
        <ul class="cheat-list">
          {unit.topics.map((t) => (
            <li key={t.id}>
              <b>{t.title}:</b> {t.trick}
            </li>
          ))}
        </ul>
        <h2 class="section-title">Common mistakes</h2>
        <ul class="cheat-list">
          {unit.topics.map((t) => (
            <li key={t.id}>
              <b>{t.title}:</b> {t.mistake}
            </li>
          ))}
        </ul>
      </section>

      <section class="page-break">
        <h2 class="section-title">Important questions, in order</h2>
        <ol class="cheat-qs">
          {qs.map(({ q }) => (
            <li key={q.id}>
              <a href={`#/written/${n}?q=${q.id}`}>{q.q}</a> <span class="tag">{q.marks}m</span> <QTag tag={q.tag} paper={q.paper} />
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
