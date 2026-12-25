import type { ExamQuestion } from '../content/types';
import { HowToDraw } from './Diagram';
import { QTag } from './ui';

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div class="tbl-wrap">
      <table class="tbl">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function QuestionHead({ q }: { q: ExamQuestion }) {
  return (
    <div class="qhead">
      <div class="row" style={{ flexWrap: 'wrap', gap: '6px' }}>
        <QTag tag={q.tag} paper={q.paper} />
        <span class="tag">{q.marks} marks</span>
      </div>
      <p class="qtext">{q.q}</p>
    </div>
  );
}

/** Exam format: definition, diagram, bold-keyword points, example, conclusion. */
export function ModelAnswer({ q }: { q: ExamQuestion }) {
  const a = q.answer;
  return (
    <div class="answer stack">
      <div>
        <div class="eyebrow">Definition</div>
        <p>{a.definition}</p>
      </div>
      {a.diagram && <HowToDraw d={a.diagram} />}
      {a.table && <Table head={a.table.head} rows={a.table.rows} />}
      <div>
        <div class="eyebrow">Points</div>
        <ul class="points">
          {a.points.map((p) => (
            <li key={p.k}>
              <b>{p.k}:</b> {p.t}
            </li>
          ))}
        </ul>
      </div>
      {a.pros && (
        <div>
          <div class="eyebrow">Advantages</div>
          <ul>{a.pros.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      )}
      {a.cons && (
        <div>
          <div class="eyebrow">Disadvantages</div>
          <ul>{a.cons.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      )}
      {a.when && (
        <div>
          <div class="eyebrow">When to use</div>
          <p>{a.when}</p>
        </div>
      )}
      <div class="callout">
        <div class="eyebrow">Example</div>
        <p>{a.example}</p>
      </div>
      <p>
        <b>Conclusion:</b> {a.conclusion}
      </p>
    </div>
  );
}
