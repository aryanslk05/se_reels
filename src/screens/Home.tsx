import { useMemo, useState } from 'preact/hooks';
import { ArrowRight, Bookmark, CalendarClock, ChevronRight, Flame, Moon, Play, Search, Settings, Sun, Trophy, TriangleAlert } from 'lucide-preact';
import { COURSE, EXAM_DATE, EXAM_NAME } from '../config';
import { readyUnits, unitMeta } from '../content/units';
import { setSetting, useProgress, weakness } from '../store';
import { useAllUnits, unitStyle } from '../useUnit';
import { BUDGETS, buildPlan } from '../planner';
import { Ring, Stars } from '../components/ui';

function daysLeft(): number | null {
  if (!EXAM_DATE) return null;
  const d = new Date(EXAM_DATE + 'T09:00:00');
  if (isNaN(d.getTime())) return null;
  return Math.ceil((d.getTime() - Date.now()) / 864e5);
}

export function Home() {
  const p = useProgress();
  const { data: units } = useAllUnits();
  const [budget, setBudget] = useState<number | null>(null);
  const plan = useMemo(() => (units && budget ? buildPlan(units, p, budget) : []), [units, budget, p]);
  const left = daysLeft();
  const weak = useMemo(
    () =>
      (units || [])
        .flatMap((u) => u.topics.map((t) => ({ u, t, w: weakness(p, t.id) })))
        .filter((x) => x.w > 0)
        .sort((a, b) => b.w - a.w)
        .slice(0, 5),
    [units, p]
  );
  const first = readyUnits()[0];
  const cont = p.last || (first && { href: `#/reel/${first.n}/0`, label: `Unit ${first.n} · Reel 1` });
  const light = p.settings.theme === 'light';
  const badges = (units || []).filter((u) => u.topics.every((t) => p.seen[t.id]));

  return (
    <main class="page home">
      <header class="row between home-head">
        <div>
          <div class="eyebrow">{COURSE}</div>
          <h1 class="display brand">SE Exam Reels</h1>
        </div>
        <div class="row" style={{ gap: '2px' }}>
          <button class="icon-btn" aria-label={light ? 'Dark mode' : 'Light mode'} onClick={() => setSetting('theme', light ? 'dark' : 'light')}>
            {light ? <Moon /> : <Sun />}
          </button>
          <a class="icon-btn" href="#/settings" aria-label="Settings">
            <Settings />
          </a>
        </div>
      </header>

      <div class="row stats" aria-label="Your progress">
        <span class="stat">
          <Flame size={18} aria-hidden="true" /> {p.streak.count} day streak
        </span>
        <span class="stat">
          <Trophy size={18} aria-hidden="true" /> {p.xp} points
        </span>
        {badges.map((u) => (
          <span key={u.n} class="stat badge" style={unitStyle(u.n)}>
            Unit {u.n} done
          </span>
        ))}
      </div>

      {cont && (
        <a class="continue press" href={cont.href} style={unitStyle(Number(cont.href.split('/')[2]) || 1)}>
          <span class="continue-ic">
            <Play size={26} fill="currentColor" />
          </span>
          <span class="grow">
            <span class="continue-k">{p.last ? 'Continue where you left off' : 'Start here'}</span>
            <span class="continue-t">{cont.label}</span>
          </span>
          <ArrowRight />
        </a>
      )}

      <a class="searchbar press" href="#/search">
        <Search size={20} aria-hidden="true" />
        <span>Search topics, points, questions</span>
      </a>

      {left !== null && left >= 0 && (
        <div class="card countdown row">
          <CalendarClock size={28} aria-hidden="true" />
          <div class="grow">
            <div class="eyebrow">{EXAM_NAME}</div>
            <b class="display countdown-n">{left === 0 ? 'Today' : `${left} day${left === 1 ? '' : 's'} left`}</b>
          </div>
        </div>
      )}

      <section aria-labelledby="time-h">
        <h2 id="time-h" class="section-title">
          How much time do you have?
        </h2>
        <div class="chips time-chips">
          {BUDGETS.map((b) => (
            <button key={b.min} class="chip" aria-pressed={budget === b.min} onClick={() => setBudget(budget === b.min ? null : b.min)}>
              {b.label}
            </button>
          ))}
        </div>
        {budget && plan.length > 0 && (
          <ol class="plan list" aria-label="Your study list">
            {plan.map((it, i) => (
              <li key={i}>
                <a class={'tile' + (it.done ? ' is-done' : '')} href={it.href}>
                  <span class="plan-n">{i + 1}</span>
                  <span class="grow">
                    <b class="tile-t">{it.label}</b>
                    <span class="muted small">{it.sub}</span>
                  </span>
                  <span class="tag">{it.min} min</span>
                </a>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-labelledby="units-h">
        <h2 id="units-h" class="section-title">
          Units
        </h2>
        <div class="units-grid">
          {readyUnits().map((m) => {
            const u = units?.find((x) => x.n === m.n);
            const rt = u ? u.topics.filter((t) => t.reel) : [];
            const total = rt.length || 1;
            const seen = rt.filter((t) => p.seen[t.id]).length;
            return (
              <a key={m.n} class="unit-card press" href={`#/unit/${m.n}`} style={unitStyle(m.n)}>
                <Ring value={seen / total} size={64} stroke={7}>
                  <b>{Math.round((seen / total) * 100)}%</b>
                </Ring>
                <span class="grow">
                  <span class="eyebrow unit-eyebrow">Unit {m.n}</span>
                  <b class="unit-title">{m.title}</b>
                  <span class="muted small">
                    {!u ? '…' : rt.length ? `${seen} of ${total} reels watched` : `${u.topics.length} topics · notes and answers`}
                  </span>
                </span>
                <ChevronRight aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </section>

      {weak.length > 0 && (
        <section aria-labelledby="weak-h">
          <h2 id="weak-h" class="section-title row" style={{ gap: '8px' }}>
            <TriangleAlert size={20} aria-hidden="true" /> Weak topics
          </h2>
          <div class="list">
            {weak.map(({ u, t }) => (
              <a key={t.id} class="tile" href={`#/topic/${t.id}`} style={unitStyle(u.n)}>
                <span class="dot" />
                <span class="grow">
                  <b class="tile-t">{t.title}</b>
                  <span class="muted small">
                    Unit {u.n} · {p.quiz[t.id]?.w} wrong answer{p.quiz[t.id]?.w === 1 ? '' : 's'}
                  </span>
                </span>
                <Stars n={t.importance} />
              </a>
            ))}
          </div>
        </section>
      )}

      {p.saved.length > 0 && (
        <a class="tile" href={`#/reel/${unitMeta(Number(p.saved[0].slice(1, 2)))?.n || 1}/0?list=saved`} style={{ marginTop: '24px' }}>
          <Bookmark size={22} aria-hidden="true" />
          <span class="grow">
            <b class="tile-t">Saved reels</b>
            <span class="muted small">{p.saved.length} saved with a double tap</span>
          </span>
          <ChevronRight aria-hidden="true" />
        </a>
      )}
    </main>
  );
}
