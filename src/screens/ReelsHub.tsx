import { Bookmark, Check, Play } from 'lucide-preact';
import { readyUnits } from '../content/units';
import { useProgress } from '../store';
import { useAllUnits, unitStyle } from '../useUnit';
import { Loading, Stars } from '../components/ui';

export function ReelsHub() {
  const { data: units } = useAllUnits();
  const p = useProgress();
  if (!units) return <Loading />;
  return (
    <main class="page">
      <h1>Reels</h1>
      <p class="muted">One idea per reel, under a minute each. Swipe up for the next one.</p>
      {readyUnits().map((m) => {
        const u = units.find((x) => x.n === m.n)!;
        if (!u.topics.some((t) => t.reel)) return null;
        const saved = u.topics.map((t, i) => ({ t, i })).filter((x) => p.saved.includes(x.t.id));
        return (
          <section key={m.n} style={unitStyle(m.n)} aria-labelledby={`ru${m.n}`}>
            <div class="row between section-title">
              <h2 id={`ru${m.n}`}>
                Unit {m.n}: {m.short}
              </h2>
              <a class="btn primary" href={`#/reel/${m.n}/${Math.max(u.topics.findIndex((t) => t.reel), u.topics.findIndex((t) => t.reel && !p.seen[t.id]))}`}>
                <Play size={18} fill="currentColor" /> Play
              </a>
            </div>
            {saved.length > 0 && (
              <a class="tile" href={`#/reel/${m.n}/${saved[0].i}?list=saved`} style={{ marginBottom: '12px' }}>
                <Bookmark size={20} aria-hidden="true" />
                <span class="grow">
                  <b class="tile-t">Saved reels</b>
                  <span class="muted small">{saved.length} saved</span>
                </span>
              </a>
            )}
            <ol class="reel-grid">
              {u.topics.map((t, i) => t.reel && (
                <li key={t.id}>
                  <a class="reel-tile press" href={`#/reel/${m.n}/${i}`}>
                    <span class="reel-tile-n">{String(i + 1).padStart(2, '0')}</span>
                    <b>{t.title}</b>
                    <span class="row between" style={{ marginTop: 'auto' }}>
                      <Stars n={t.importance} />
                      {p.seen[t.id] && <Check size={18} aria-label="Watched" color="var(--ok)" strokeWidth={3} />}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </main>
  );
}
