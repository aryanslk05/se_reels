import { ChevronRight, Network } from 'lucide-preact';
import { readyUnits } from '../content/units';
import { unitStyle } from '../useUnit';

export function MapsHub() {
  return (
    <main class="page">
      <h1>Mind maps</h1>
      <p class="muted">Unit in the centre, then topics, then key points. Tap to open a branch.</p>
      <div class="list" style={{ marginTop: '20px' }}>
        <a class="tile" href="#/map/all">
          <Network aria-hidden="true" />
          <span class="grow">
            <b class="tile-t">Whole subject</b>
            <span class="muted small">All units on one map</span>
          </span>
          <ChevronRight aria-hidden="true" />
        </a>
        {readyUnits().map((m) => (
          <a key={m.n} class="tile" href={`#/map/${m.n}`} style={unitStyle(m.n)}>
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
