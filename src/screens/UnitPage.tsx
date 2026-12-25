import { useEffect, useState } from 'preact/hooks';
import { Check, Clapperboard, CloudDownload, Network, Play, ScrollText, Target } from 'lucide-preact';
import { unitMeta } from '../content/units';
import { useProgress } from '../store';
import { useUnit } from '../useUnit';
import { Failed, Loading, Ring, Stars, TopBar, toast } from '../components/ui';
import { cacheUnitAudio, swActive, unitOfflineStatus } from '../offline';

export function UnitPage({ n }: { n: number }) {
  const meta = unitMeta(n);
  const { data: unit, error, retry } = useUnit(n);
  const p = useProgress();
  const [off, setOff] = useState<{ have: number; total: number } | null>(null);
  const [saving, setSaving] = useState<string | null>(null);
  useEffect(() => {
    unitOfflineStatus(n).then(setOff);
  }, [n, unit]);
  if (!meta?.ready) return <NotReady />;
  if (error) return <main class="page"><Failed retry={retry} /></main>;
  if (!unit) return <Loading />;
  const rt = unit.topics.filter((t) => t.reel);
  const seen = rt.filter((t) => p.seen[t.id]).length;
  const nextIdx = Math.max(0, unit.topics.findIndex((t) => t.reel && !p.seen[t.id]), unit.topics.findIndex((t) => t.reel));
  const saveOffline = async () => {
    if (!swActive()) return toast('Offline saving needs the installed or published app');
    setSaving('Saving…');
    const ok = await cacheUnitAudio(n, unit.topics.length, (d, t) => setSaving(`Saving ${d}/${t}`));
    setSaving(null);
    setOff(await unitOfflineStatus(n));
    toast(ok ? `Unit ${n} saved for offline` : 'Some files could not be saved. Try again online.');
  };
  return (
    <main class="page">
      <TopBar title={`Unit ${n}`} sub={meta.short} />
      <section class="unit-hero">
        <Ring value={rt.length ? seen / rt.length : 0} size={76} stroke={8}>
          <b>
            {rt.length ? `${seen}/${rt.length}` : unit.topics.length}
          </b>
        </Ring>
        <div class="grow">
          <h1 class="unit-h1">{unit.title}</h1>
          <p class="muted small">{unit.topics.length} topics{rt.length ? ` · ${rt.length} reels` : ''}</p>
        </div>
      </section>
      {rt.length > 0 ? (
        <a class="btn primary block" href={`#/reel/${n}/${nextIdx}`}>
          <Play size={20} fill="currentColor" /> {seen ? 'Continue reels' : 'Play reels'}
        </a>
      ) : (
        <a class="btn primary block" href={`#/cheat/${n}`}>
          Open the cheat sheet
        </a>
      )}
      <div class="quick-links">
        <a class="ql press" href={`#/map/${n}`}>
          <Network aria-hidden="true" />
          Mind map
        </a>
        <a class="ql press" href={`#/quiz/${n}`}>
          <Target aria-hidden="true" />
          Practice
        </a>
        <a class="ql press" href={`#/cheat/${n}`}>
          <ScrollText aria-hidden="true" />
          Cheat sheet
        </a>
        <button class="ql press" onClick={saveOffline} disabled={!!saving}>
          <CloudDownload aria-hidden="true" />
          {saving || (off && off.total > 0 && off.have === off.total ? 'Saved offline' : 'Save offline')}
        </button>
      </div>
      <h2 class="section-title">Topics in syllabus order</h2>
      <ol class="topics list">
        {unit.topics.map((t, i) => (
          <li key={t.id} class="topic-row">
            <a class="tile grow" href={`#/topic/${t.id}`}>
              <span class={'topic-n' + (p.seen[t.id] ? ' done' : '')} aria-label={p.seen[t.id] ? 'Done' : `Topic ${i + 1}`}>
                {p.seen[t.id] ? <Check size={18} strokeWidth={3} /> : i + 1}
              </span>
              <span class="grow">
                <b class="tile-t">{t.title}</b>
                <Stars n={t.importance} />
              </span>
            </a>
            {t.reel && (
              <a class="icon-btn play-mini" href={`#/reel/${n}/${i}`} aria-label={`Play reel: ${t.title}`}>
                <Clapperboard size={20} />
              </a>
            )}
          </li>
        ))}
      </ol>
    </main>
  );
}

function NotReady() {
  return (
    <main class="page stack">
      <TopBar title="Unit not available" />
      <p class="muted">This unit is not in the app yet.</p>
      <a class="btn primary" href="#/">
        Go home
      </a>
    </main>
  );
}
