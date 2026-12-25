import { useEffect, useState } from 'preact/hooks';
import { readyUnits } from '../content/units';
import { resetProgress, setSetting, storageOk, useProgress } from '../store';
import { cacheUnitAudio, swActive, unitOfflineStatus } from '../offline';
import { TopBar, toast } from '../components/ui';

function Toggle({ label, on, set, hint }: { label: string; on: boolean; set: (v: boolean) => void; hint?: string }) {
  return (
    <label class="setting">
      <span class="grow">
        <b>{label}</b>
        {hint && <span class="muted small">{hint}</span>}
      </span>
      <input type="checkbox" role="switch" class="switch" checked={on} onChange={() => set(!on)} />
    </label>
  );
}

export function Settings() {
  const p = useProgress();
  const s = p.settings;
  const [off, setOff] = useState<Record<number, string>>({});
  useEffect(() => {
    readyUnits().forEach((u) => unitOfflineStatus(u.n).then((r) => r && setOff((o) => ({ ...o, [u.n]: r.have === r.total && r.total ? 'Saved' : `${r.have}/${r.total} files` }))));
  }, []);
  const save = async (n: number) => {
    if (!swActive()) return toast('Offline saving works in the published app');
    setOff((o) => ({ ...o, [n]: 'Saving…' }));
    const ok = await cacheUnitAudio(n, 0, (d, t) => setOff((o) => ({ ...o, [n]: `${d}/${t}` })));
    setOff((o) => ({ ...o, [n]: ok ? 'Saved' : 'Failed, try again' }));
  };
  return (
    <main class="page">
      <TopBar title="Settings" />
      <div class="list">
        <Toggle label="Light mode" on={s.theme === 'light'} set={(v) => setSetting('theme', v ? 'light' : 'dark')} />
        <Toggle label="Captions" on={s.captions} set={(v) => setSetting('captions', v)} hint="Word-by-word captions in reels" />
        <Toggle label="Voice" on={s.voice} set={(v) => setSetting('voice', v)} hint="Turn off to read captions in silence" />
        <Toggle label="Background music" on={s.music} set={(v) => setSetting('music', v)} hint="Soft music, quieter while someone speaks" />
        <Toggle label="Background game" on={s.game} set={(v) => setSetting('game', v)} hint="A tiny runner game between the characters" />
        <div class="setting">
          <span class="grow">
            <b>Reel speed</b>
          </span>
          <div class="chips">
            {[0.8, 1, 1.25, 1.5].map((v) => (
              <button key={v} class="chip" aria-pressed={s.speed === v} onClick={() => setSetting('speed', v)}>
                {v}x
              </button>
            ))}
          </div>
        </div>
      </div>
      <h2 class="section-title">Offline</h2>
      <p class="muted small">The app itself works offline after the first visit. Reel audio is saved per unit when you open it, or here.</p>
      <div class="list" style={{ marginTop: '12px' }}>
        {readyUnits().map((u) => (
          <div key={u.n} class="setting">
            <span class="grow">
              <b>Unit {u.n} audio</b>
              <span class="muted small">{off[u.n] || 'Not saved'}</span>
            </span>
            <button class="btn" onClick={() => save(u.n)}>
              Save unit offline
            </button>
          </div>
        ))}
      </div>
      <h2 class="section-title">Progress</h2>
      {!storageOk && <p class="callout warn">Your browser is blocking storage, so progress will be lost when you close this tab.</p>}
      <button
        class="btn ghost block"
        onClick={() => {
          if (confirm('Reset all progress? Settings stay.')) {
            resetProgress();
            toast('Progress reset');
          }
        }}
      >
        Reset progress
      </button>
      <h2 class="section-title">About</h2>
      <p class="muted small">
        Written in simple words for Software Engineering (24IS52), following Ian Sommerville, Software Engineering, 10th edition. Characters, music, scenes and text are original. "Asked in CIE" marks questions from the
        college's CIE papers.
      </p>
    </main>
  );
}
