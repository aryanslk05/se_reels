import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Bookmark, BookmarkCheck, Captions, CaptionsOff, ChevronDown, ChevronUp, Gamepad2, Music, Pause, Play, RotateCcw, Volume2, VolumeX, X, ArrowRight, Lightbulb } from 'lucide-preact';
import type { Topic, Unit } from '../content/types';
import { audioPath, estimateTiming, parseLine, timingMatches, type ReelTiming } from '../content/reelText';
import { ReelEngine, type EngineState, isUnlocked, unlockAudio } from './engine';
import { musicDuck, musicPlay, musicStop, unlockMusic } from './music';
import { ChaiSir, Toasty } from './Characters';
import type { Scene } from './sceneKit';
import { loadTiming, reelHasAudio } from '../offline';
import { get, markSeen, recordQuiz, setLast, setSetting, toggleSaved, useProgress } from '../store';
import { seededOrder, toast } from '../components/ui';
import { DiagramSvg, HowToDraw } from '../components/Diagram';
import { GameStrip } from './GameStrip';

const sceneModules = import.meta.glob<{ scenes: Record<string, Scene> }>('./scenes/u*.tsx');
export function loadScenes(unit: number) {
  const f = sceneModules[`./scenes/u${unit}.tsx`];
  return f ? f().then((m) => m.scenes) : Promise.resolve({} as Record<string, Scene>);
}

const SPEEDS = [0.8, 1, 1.25, 1.5];

type ReelTopic = Topic & { reel: NonNullable<Topic['reel']> };
/** Scene for a topic: its own animated scene, or (speed-mode units) its diagram drawn step by step. */
function sceneOf(t: Topic, scenes: Record<string, Scene> | null): Scene | undefined {
  if (t.reel?.scene === 'diagram') return ({ step }) => <DiagramSvg d={t.diagram} upto={Math.min(step, t.diagram.steps.length)} />;
  return t.reel ? scenes?.[t.reel.scene] : undefined;
}
const POS_KEY = 'reel-pos';

/** Break a line into caption chunks of up to 6 words, preferring breaks after punctuation. */
function chunks(words: string[]): [number, number][] {
  const out: [number, number][] = [];
  let s = 0;
  for (let i = 0; i < words.length; i++) {
    const len = i - s + 1;
    const punct = /[.,!?;:]$/.test(words[i]);
    if ((punct && len >= 3) || len >= 6 || i === words.length - 1) {
      out.push([s, i]);
      s = i + 1;
    }
  }
  // avoid a lonely 1-word last chunk
  if (out.length > 1 && out[out.length - 1][1] === out[out.length - 1][0] && out[out.length - 2][1] - out[out.length - 2][0] < 5) {
    const last = out.pop()!;
    out[out.length - 1][1] = last[1];
  }
  return out;
}

function fmt(t: number) {
  const s = Math.max(0, Math.floor(t));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

interface Props {
  unit: Unit;
  order: number[]; // topic indexes to play, in order
  start: number; // position in `order`
  onExit: () => void;
  onIndex?: (pos: number) => void;
}

export function ReelPlayer({ unit, order, start, onExit, onIndex }: Props) {
  const p = useProgress();
  const st = p.settings;
  const [pos, setPos] = useState(Math.max(0, Math.min(order.length - 1, start)));
  const [scenes, setScenes] = useState<Record<string, Scene> | null>(null);
  const [es, setEs] = useState<EngineState | null>(null);
  const [timing, setTiming] = useState<ReelTiming | null>(null);
  const [phase, setPhase] = useState<'play' | 'quiz' | 'points'>('play');
  const [needTap, setNeedTap] = useState(!isUnlocked());
  const engine = useRef<ReelEngine | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const seek = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const charT = useRef<HTMLDivElement>(null);
  const charC = useRef<HTMLDivElement>(null);
  const busy = useRef(false); // a swipe animation is running

  const topic = unit.topics[order[pos]] as ReelTopic;
  const next = pos + 1 < order.length ? unit.topics[order[pos + 1]] : null;
  const prev = pos > 0 ? unit.topics[order[pos - 1]] : null;
  const lines = useMemo(() => topic.reel.lines.map((l) => parseLine(l.t)), [topic]);

  useEffect(() => {
    loadScenes(unit.n).then(setScenes);
  }, [unit.n]);

  // engine lifetime = this screen
  useEffect(() => {
    const e = new ReelEngine();
    engine.current = e;
    e.onChange = (s) => setEs(s);
    return () => {
      e.destroy();
      musicStop();
      try {
        speechSynthesis?.cancel();
      } catch {
        /* none */
      }
    };
  }, []);

  // frame updates without re-render: mouth, progress bar, clock
  useEffect(() => {
    const e = engine.current!;
    let lastSave = 0;
    e.onFrame = (t, level, who) => {
      const d = e.duration || 1;
      if (fill.current) fill.current.style.transform = `scaleX(${Math.min(1, t / d)})`;
      if (seek.current && document.activeElement !== seek.current) seek.current.value = String(t);
      if (clock.current) clock.current.textContent = `${fmt(t)} / ${fmt(d)}`;
      charT.current?.style.setProperty('--m', who === 'T' ? level.toFixed(2) : '0');
      charC.current?.style.setProperty('--m', who === 'C' ? level.toFixed(2) : '0');
      const now = performance.now();
      if (now - lastSave > 2000) {
        lastSave = now;
        try {
          sessionStorage.setItem(POS_KEY, JSON.stringify({ k: topic.id, t }));
        } catch {
          /* blocked */
        }
      }
    };
  }, [topic.id]);

  // load the current reel
  useEffect(() => {
    let live = true;
    const e = engine.current!;
    setPhase('play');
    onIndex?.(pos);
    const idx = order[pos];
    setLast(`#/reel/${unit.n}/${idx}`, `Unit ${unit.n} · ${topic.title}`);
    let startAt = 0;
    try {
      const saved = JSON.parse(sessionStorage.getItem(POS_KEY) || 'null');
      if (saved?.k === topic.id) startAt = Math.max(0, saved.t - 1);
    } catch {
      /* ignore */
    }
    (async () => {
      const real = await loadTiming(unit.n, idx);
      if (!live) return;
      const ok = real && timingMatches(real, topic.reel.lines);
      const tm = ok ? real! : estimateTiming(topic.reel.lines);
      if (startAt > tm.dur - 3) startAt = 0;
      const steps: { t: number; step: number }[] = [];
      lines.forEach((pl, i) => pl.cues.forEach((c) => steps.push({ t: tm.lines[i].words[Math.min(c.w, tm.lines[i].words.length - 1)]?.[0] ?? tm.lines[i].start, step: c.step })));
      e.setRate(get().settings.speed);
      e.setVoice(get().settings.voice);
      e.load(tm, ok ? audioPath(unit.n, idx) + '.mp3' : null, steps, lines.map((l) => l.plain), startAt);
      setTiming(tm);
      if (seek.current) seek.current.max = String(tm.dur);
      if (isUnlocked()) e.play();
      // preload only the next reel's audio
      const n = order[pos + 1];
      if (n !== undefined && (await reelHasAudio(unit.n, n))) {
        loadTiming(unit.n, n);
        fetch(audioPath(unit.n, n) + '.mp3', { priority: 'low' } as RequestInit).catch(() => {});
      }
    })();
    return () => {
      live = false;
    };
  }, [pos, unit.n]);

  // end of reel → quick question
  useEffect(() => {
    if (es?.ended && phase === 'play') {
      markSeen(topic.id);
      try {
        sessionStorage.removeItem(POS_KEY);
      } catch {
        /* ignore */
      }
      setPhase(topic.quiz.length ? 'quiz' : 'points');
    }
  }, [es?.ended]);

  // music follows playback, ducks under speech
  useEffect(() => {
    if (es?.playing && st.music) musicPlay();
    else musicStop();
  }, [es?.playing, st.music]);
  useEffect(() => musicDuck(!!es?.speaking), [es?.speaking]);
  useEffect(() => engine.current?.setRate(st.speed), [st.speed]);
  useEffect(() => engine.current?.setVoice(st.voice), [st.voice]);

  /* ---------- navigation ---------- */
  const goTo = (dir: 1 | -1) => {
    if (busy.current) return;
    const target = pos + dir;
    if (target < 0 || target >= order.length) {
      if (dir === 1 && phase === 'play') {
        engine.current?.pause();
        setPhase(topic.quiz.length ? 'quiz' : 'points');
      }
      snapBack();
      return;
    }
    engine.current?.pause(); // stop this voice now: never two voices together
    const el = track.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduce) {
      setPos(target);
      return;
    }
    busy.current = true;
    el.style.transition = 'transform 0.26s cubic-bezier(.2,.8,.2,1)';
    el.style.transform = `translateY(${dir === 1 ? '-100%' : '100%'})`;
    const done = () => {
      el.removeEventListener('transitionend', done);
      el.style.transition = 'none';
      el.style.transform = 'translateY(0)';
      busy.current = false;
      setPos(target);
    };
    el.addEventListener('transitionend', done);
    setTimeout(() => busy.current && done(), 400);
  };
  const snapBack = () => {
    const el = track.current;
    if (!el) return;
    el.style.transition = 'transform 0.2s ease';
    el.style.transform = 'translateY(0)';
  };

  const firstTap = () => {
    unlockAudio();
    unlockMusic();
    setNeedTap(false);
    engine.current?.play();
  };

  /* ---------- gestures: swipe, tap, double tap ---------- */
  const g = useRef({ y: 0, x: 0, t: 0, drag: false, id: -1, lastTap: 0, tapTimer: 0 });
  const onDown = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, input, a, .reel-end')) return;
    g.current = { ...g.current, y: e.clientY, x: e.clientX, t: performance.now(), drag: false, id: e.pointerId };
  };
  const onMove = (e: PointerEvent) => {
    const s = g.current;
    if (s.id !== e.pointerId) return;
    const dy = e.clientY - s.y;
    const dx = e.clientX - s.x;
    if (!s.drag && Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
      s.drag = true;
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    }
    if (s.drag && track.current && !busy.current) {
      const resist = (dy > 0 && !prev) || (dy < 0 && !next) ? 0.3 : 1;
      track.current.style.transition = 'none';
      track.current.style.transform = `translateY(${dy * resist}px)`;
    }
  };
  const onUp = (e: PointerEvent) => {
    const s = g.current;
    if (s.id !== e.pointerId) return;
    s.id = -1;
    const dy = e.clientY - s.y;
    const dt = performance.now() - s.t;
    if (s.drag) {
      const v = dy / Math.max(1, dt);
      if (dy < -70 || v < -0.6) goTo(1);
      else if (dy > 70 || v > 0.6) goTo(-1);
      else snapBack();
      return;
    }
    if (Math.abs(dy) > 10) return;
    // tap or double tap
    const now = performance.now();
    if (now - s.lastTap < 300) {
      clearTimeout(s.tapTimer);
      s.lastTap = 0;
      const saved = toggleSaved(topic.id);
      toast(saved ? 'Saved reel' : 'Removed from saved');
      return;
    }
    s.lastTap = now;
    s.tapTimer = window.setTimeout(() => {
      if (needTap) return firstTap();
      const eng = engine.current;
      if (!eng || phase !== 'play') return;
      eng.toggle();
    }, 260);
  };

  // keyboard + wheel (desktop)
  useEffect(() => {
    let lastWheel = 0;
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea')) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') (e.preventDefault(), goTo(1));
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') (e.preventDefault(), goTo(-1));
      else if (e.key === ' ' && phase === 'play' && !(e.target as HTMLElement).closest('button')) {
        e.preventDefault();
        if (needTap) firstTap();
        else engine.current?.toggle();
      } else if (e.key === 'Escape') onExit();
    };
    const wheel = (e: WheelEvent) => {
      if ((e.target as HTMLElement).closest('.reel-end, .reel-side')) return;
      if (Math.abs(e.deltaY) < 25 || Date.now() - lastWheel < 700) return;
      lastWheel = Date.now();
      goTo(e.deltaY > 0 ? 1 : -1);
    };
    addEventListener('keydown', key);
    addEventListener('wheel', wheel, { passive: true });
    return () => {
      removeEventListener('keydown', key);
      removeEventListener('wheel', wheel);
    };
  });

  /* ---------- render ---------- */
  const SceneC = useMemo(() => sceneOf(topic, scenes), [topic, scenes]);
  const step = es?.step ?? 1;
  const li = es?.line ?? -1;
  const line = li >= 0 ? topic.reel.lines[li] : null;
  const words = li >= 0 ? lines[li].words : [];
  const wi = es?.word ?? -1;
  const ch = chunks(words).find(([a, b]) => wi >= a && wi <= b) || chunks(words)[0];
  const speaker = es?.speaking && line ? line.s : null;
  const exprT = line?.s === 'T' ? line.x : speaker === 'C' ? 'neutral' : 'neutral';
  const exprC = line?.s === 'C' ? line.x : 'neutral';
  const saved = p.saved.includes(topic.id);
  const playing = !!es?.playing;
  const speedIdx = SPEEDS.indexOf(st.speed);

  return (
    <div class="reel-screen">
      <div class="reel-wrap">
        <button class="icon-btn reel-nav up desk-only" aria-label="Previous reel" disabled={!prev} onClick={() => goTo(-1)}>
          <ChevronUp />
        </button>
        <div class="reel-frame" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => (snapBack(), (g.current.id = -1))}>
          <div class="reel-track" ref={track}>
            {prev && (
              <div class="slide poster above" aria-hidden="true">
                <Poster topic={prev} scene={sceneOf(prev, scenes)} />
              </div>
            )}
            <div class="slide" aria-roledescription="reel" aria-label={topic.title}>
              <div class="reel-top">
                <div class="reel-segs" aria-hidden="true">
                  {order.map((_, i) => (
                    <i key={i} class={i < pos ? 'done' : i === pos ? 'now' : ''} />
                  ))}
                </div>
                <div class="row">
                  <button class="icon-btn" aria-label="Close reels" onClick={onExit}>
                    <X />
                  </button>
                  <div class="grow reel-title">
                    <span class="eyebrow">
                      Unit {unit.n} · Reel {order[pos] + 1} of {unit.topics.length}
                    </span>
                    <b>{topic.title}</b>
                  </div>
                  <button class="icon-btn" aria-label={saved ? 'Remove from saved' : 'Save reel'} aria-pressed={saved} onClick={() => toast(toggleSaved(topic.id) ? 'Saved reel' : 'Removed from saved')}>
                    {saved ? <BookmarkCheck color="var(--u)" /> : <Bookmark />}
                  </button>
                </div>
              </div>

              <div class="reel-scene">
                <svg viewBox="0 0 360 300" class="scene-svg" role="img" aria-label={`${topic.title}: ${topic.idea}`}>
                  {SceneC && <SceneC step={step} />}
                </svg>
                {!playing && phase === 'play' && !needTap && li >= 0 && !es?.ended && (
                  <div class="reel-paused" aria-hidden="true">
                    <Play size={40} fill="currentColor" />
                  </div>
                )}
              </div>

              <div class="reel-cap" aria-live="off">
                {st.captions && line && ch && (
                  <p class={'cap cap-' + line.s}>
                    <span class="cap-who">{line.s === 'T' ? 'Toasty' : 'Chai Sir'}</span>
                    {words.slice(ch[0], ch[1] + 1).map((w, i) => (
                      <span key={ch[0] + i} class={'w' + (ch[0] + i === wi ? ' now' : ch[0] + i < wi ? ' past' : '')}>
                        {w}{' '}
                      </span>
                    ))}
                  </p>
                )}
              </div>

              <div class="reel-chars">
                <div class="char-wrap" ref={charT}>
                  <Toasty expr={exprT} active={speaker === 'T'} />
                </div>
                {st.game && <GameStrip running={playing} />}
                <div class="char-wrap" ref={charC}>
                  <ChaiSir expr={exprC} active={speaker === 'C'} />
                </div>
              </div>

              <div class="reel-ctl">
                <div class="row">
                  <button class="icon-btn" aria-label={playing ? 'Pause' : 'Play'} onClick={() => (needTap ? firstTap() : engine.current?.toggle())}>
                    {playing ? <Pause /> : <Play />}
                  </button>
                  <div class="seek grow">
                    <div class="seek-bar" aria-hidden="true">
                      <div class="seek-fill" ref={fill} />
                    </div>
                    <input
                      ref={seek}
                      type="range"
                      min={0}
                      max={timing?.dur || 60}
                      step={0.1}
                      defaultValue="0"
                      aria-label="Seek"
                      onInput={(e) => engine.current?.seek(Number((e.target as HTMLInputElement).value))}
                    />
                  </div>
                  <span class="clock" ref={clock}>
                    0:00
                  </span>
                </div>
                <div class="row reel-toggles">
                  <button class="tbtn" aria-label={`Speed ${st.speed}x`} onClick={() => setSetting('speed', SPEEDS[(speedIdx + 1) % SPEEDS.length])}>
                    {st.speed}x
                  </button>
                  <button class="tbtn" aria-pressed={st.voice} aria-label="Voice" onClick={() => setSetting('voice', !st.voice)}>
                    {st.voice ? <Volume2 size={20} /> : <VolumeX size={20} />}
                  </button>
                  <button class="tbtn" aria-pressed={st.music} aria-label="Music" onClick={() => setSetting('music', !st.music)}>
                    <Music size={20} />
                  </button>
                  <button class="tbtn" aria-pressed={st.captions} aria-label="Captions" onClick={() => setSetting('captions', !st.captions)}>
                    {st.captions ? <Captions size={20} /> : <CaptionsOff size={20} />}
                  </button>
                  <button class="tbtn" aria-pressed={st.game} aria-label="Background game" onClick={() => setSetting('game', !st.game)}>
                    <Gamepad2 size={20} />
                  </button>
                </div>
              </div>

              {phase !== 'play' && (
                <EndCard
                  topic={topic}
                  phase={phase}
                  onAnswered={() => setPhase('points')}
                  onNext={() => (next ? goTo(1) : onExit())}
                  hasNext={!!next}
                  onReplay={() => {
                    setPhase('play');
                    engine.current?.seek(0);
                    engine.current?.play();
                  }}
                />
              )}

              {needTap && phase === 'play' && (
                <button class="reel-start" onClick={firstTap}>
                  <span class="reel-start-btn">
                    <Play size={34} fill="currentColor" />
                  </span>
                  <b>Tap to play</b>
                  <span class="small">Swipe up for the next reel · double tap to save</span>
                </button>
              )}
            </div>
            {next && (
              <div class="slide poster below" aria-hidden="true">
                <Poster topic={next} scene={sceneOf(next, scenes)} />
              </div>
            )}
          </div>
        </div>
        <button class="icon-btn reel-nav down desk-only" aria-label="Next reel" disabled={!next} onClick={() => goTo(1)}>
          <ChevronDown />
        </button>
      </div>
      <aside class="reel-side" aria-label="Exam points for this reel">
        <div class="eyebrow">Write this in exam</div>
        <h2>{topic.title}</h2>
        <p class="muted">{topic.idea}</p>
        <ul class="points">
          {topic.points.map((pt) => (
            <li key={pt.k}>
              <b>{pt.k}:</b> {pt.t}
            </li>
          ))}
        </ul>
        <HowToDraw d={topic.diagram} />
        <div class="callout">
          <div class="eyebrow">Memory trick</div>
          <p>{topic.trick}</p>
        </div>
      </aside>
    </div>
  );
}

function Poster({ topic, scene: S }: { topic: Topic; scene?: Scene }) {
  return (
    <div class="poster-in">
      <div class="reel-top">
        <div class="grow reel-title">
          <b>{topic.title}</b>
        </div>
      </div>
      <div class="reel-scene">
        <svg viewBox="0 0 360 300" class="scene-svg">
          {S && <S step={1} />}
        </svg>
      </div>
    </div>
  );
}

function EndCard({ topic, phase, onAnswered, onNext, onReplay, hasNext }: { topic: Topic; phase: 'quiz' | 'points'; onAnswered: () => void; onNext: () => void; onReplay: () => void; hasNext: boolean }) {
  // rotate through the topic's 3 questions on each viewing
  const qi = useMemo(() => {
    const q = get().quiz[topic.id];
    return q ? (q.r + q.w) % topic.quiz.length : 0;
  }, [topic.id]);
  const q = topic.quiz[qi];
  const ord = useMemo(() => seededOrder(q.options.length, topic.id + qi), [q]);
  const [pick, setPick] = useState<number | null>(null);
  const answer = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    recordQuiz(topic.id, i === q.a);
  };
  return (
    <div class="reel-end" role="region" aria-label="After the reel">
      {phase === 'quiz' && (
        <div class="stack">
          <div class="eyebrow">Quick check</div>
          <h2>{q.q}</h2>
          <div class="list">
            {ord.map((i) => (
              <button
                key={i}
                class={'opt' + (pick !== null && i === q.a ? ' right burst' : '') + (pick === i && i !== q.a ? ' wrong shake' : '')}
                disabled={pick !== null}
                onClick={() => answer(i)}
              >
                {q.options[i]}
              </button>
            ))}
          </div>
          {pick !== null && (
            <div class={'callout' + (pick === q.a ? '' : ' warn')} role="status">
              <b>{pick === q.a ? 'Correct.' : 'Not quite.'}</b> {q.why}
            </div>
          )}
          <button class="btn primary block" disabled={pick === null} onClick={onAnswered}>
            Write this in exam <ArrowRight size={18} />
          </button>
        </div>
      )}
      {phase === 'points' && (
        <div class="stack">
          <div class="eyebrow">Write this in exam</div>
          <h2>{topic.title}</h2>
          <ul class="points">
            {topic.points.slice(0, 5).map((pt) => (
              <li key={pt.k}>
                <b>{pt.k}:</b> {pt.t}
              </li>
            ))}
          </ul>
          <div class="callout">
            <div class="row" style={{ gap: '6px' }}>
              <Lightbulb size={18} /> <b>Memory trick</b>
            </div>
            <p>{topic.trick}</p>
          </div>
          <p class="muted small">{topic.reel?.recap}</p>
          <div class="row">
            <button class="btn ghost" onClick={onReplay}>
              <RotateCcw size={18} /> Watch again
            </button>
            <button class="btn primary grow" onClick={onNext}>
              {hasNext ? 'Next reel' : 'Done'} <ArrowRight size={18} />
            </button>
          </div>
          <a class="btn ghost block" href={`#/topic/${topic.id}`}>
            Full topic and model answers
          </a>
        </div>
      )}
    </div>
  );
}
