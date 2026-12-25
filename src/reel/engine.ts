/* Reel playback engine.
   - ONE audio element for the whole app, unlocked by the first tap (iPhone).
   - Each load() gets a token; anything from an older load is ignored, so fast swiping
     can never play two voices together.
   - If there is no audio (not generated, offline, error), a virtual clock runs the same
     timeline with estimated timings, and the browser voice speaks as a fallback.
   - Mouth and progress bar are driven by onFrame (no re-render); captions/steps by onChange. */
import type { ReelTiming } from '../content/reelText';

export interface EngineState {
  playing: boolean;
  ended: boolean;
  line: number; // current line index (-1 before first)
  word: number; // current word index in line (-1 = between words)
  step: number; // current scene step
  speaking: boolean;
  mode: 'audio' | 'virtual';
  blocked: boolean; // autoplay was refused; needs a tap
}

let voiceEl: HTMLAudioElement | null = null;
export function voice(): HTMLAudioElement {
  if (!voiceEl) {
    voiceEl = new Audio();
    voiceEl.preload = 'auto';
    (voiceEl as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
    voiceEl.setAttribute('playsinline', '');
    (window as unknown as { __seVoice: HTMLAudioElement }).__seVoice = voiceEl; // used by the e2e tests
  }
  return voiceEl;
}

// 0.1 s of silence, used once to unlock audio on the first tap.
const SILENT = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABwAAA2AAVVVVVVVVVVVVVVVVVVVxcXFxcXFxcXFxcXFxcY6Ojo6Ojo6Ojo6Ojo6Oqqqqqqqqqqqqqqqqqqqqx8fHx8fHx8fHx8fHx8fj4+Pj4+Pj4+Pj4+Pj4///////////////////AAAAAExhdmM2Mi4yOAAAAAAAAAAAAAAAACQEIAAAAAAAAANgmVDIXAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
let unlocked = false;
export function unlockAudio() {
  if (unlocked) return;
  unlocked = true;
  const a = voice();
  if (!a.src) {
    a.src = SILENT;
    a.play().then(() => a.pause()).catch(() => (unlocked = false));
  }
  try {
    speechSynthesis?.getVoices();
  } catch {
    /* no speech synthesis */
  }
}
export const isUnlocked = () => unlocked;

interface Load {
  timing: ReelTiming;
  src: string | null; // null = no audio file, use virtual clock
  steps: { t: number; step: number }[];
  texts: string[]; // plain line text for the browser voice fallback
}

type Change = (s: EngineState) => void;
type Frame = (t: number, level: number, speaker: 'T' | 'C' | null) => void;

export class ReelEngine {
  private token = 0;
  private cur: Load | null = null;
  private raf = 0;
  private vStart = 0; // virtual clock origin (performance.now based)
  private vTime = 0;
  private rate = 1;
  private voiceOn = true;
  private spoken = -1; // line index last given to speechSynthesis
  private holdUntilSpoken = false;
  state: EngineState = { playing: false, ended: false, line: -1, word: -1, step: 0, speaking: false, mode: 'virtual', blocked: false };
  onChange: Change = () => {};
  onFrame: Frame = () => {};

  constructor() {
    const a = voice();
    a.onended = () => this.cur && this.state.mode === 'audio' && this.finish();
    a.onerror = () => {
      // audio missing or broken: continue on the virtual clock
      if (this.cur?.src && this.state.mode === 'audio') {
        const t = a.currentTime || 0;
        this.cur.src = null;
        this.set({ mode: 'virtual' });
        this.vTime = t;
        this.vStart = performance.now();
        if (this.state.playing) this.loop();
      }
    };
    document.addEventListener('visibilitychange', this.onVis);
  }

  private onVis = () => {
    if (document.hidden && this.state.playing) this.pause();
  };

  load(timing: ReelTiming, src: string | null, steps: Load['steps'], texts: string[], startAt = 0) {
    this.token++;
    this.stopAll();
    this.cur = { timing, src, steps, texts };
    this.vTime = startAt;
    this.spoken = -1;
    const a = voice();
    if (src) {
      a.src = src;
      a.playbackRate = this.rate;
      a.muted = !this.voiceOn;
      try {
        a.currentTime = startAt;
      } catch {
        /* not loaded yet; set again on play */
      }
    } else {
      a.removeAttribute('src');
      a.load();
    }
    this.set({ playing: false, ended: false, line: -1, word: -1, step: this.stepAt(startAt), speaking: false, mode: src ? 'audio' : 'virtual', blocked: false });
    this.emitFrame(startAt);
  }

  get duration() {
    return this.cur?.timing.dur || 0;
  }

  time(): number {
    if (!this.cur) return 0;
    if (this.state.mode === 'audio') return voice().currentTime || 0;
    return this.state.playing ? this.vTime + ((performance.now() - this.vStart) / 1000) * this.rate : this.vTime;
  }

  play() {
    if (!this.cur) return;
    const my = this.token;
    if (this.state.ended) this.seek(0);
    if (this.state.mode === 'audio') {
      const a = voice();
      a.playbackRate = this.rate;
      a.muted = !this.voiceOn;
      const p = a.play();
      this.set({ playing: true, blocked: false });
      this.loop();
      p?.catch((e: Error) => {
        if (my !== this.token) return;
        if (e.name === 'NotAllowedError') {
          this.set({ playing: false, blocked: true });
          cancelAnimationFrame(this.raf);
        } else if (e.name !== 'AbortError') {
          // unsupported/missing: fall back to the virtual clock
          this.cur!.src = null;
          this.set({ mode: 'virtual' });
          this.play();
        }
      });
    } else {
      this.vStart = performance.now();
      this.set({ playing: true, blocked: false });
      this.loop();
    }
  }

  pause() {
    if (!this.state.playing) return;
    if (this.state.mode === 'audio') voice().pause();
    else this.vTime = this.time();
    this.cancelSpeech();
    cancelAnimationFrame(this.raf);
    this.set({ playing: false, speaking: false });
  }

  toggle() {
    if (this.state.playing) this.pause();
    else this.play();
  }

  seek(t: number) {
    if (!this.cur) return;
    t = Math.max(0, Math.min(this.duration - 0.05, t));
    if (this.state.mode === 'audio') {
      try {
        voice().currentTime = t;
      } catch {
        /* ignore */
      }
    }
    this.vTime = t;
    this.vStart = performance.now();
    this.cancelSpeech();
    this.spoken = this.lineAt(t).line; // don't re-speak a line we jumped into
    this.set({ ended: false });
    this.tick(t);
  }

  setRate(r: number) {
    this.vTime = this.time();
    this.vStart = performance.now();
    this.rate = r;
    voice().playbackRate = r;
  }

  setVoice(on: boolean) {
    this.voiceOn = on;
    voice().muted = !on;
    if (!on) this.cancelSpeech();
  }

  destroy() {
    this.token++;
    this.stopAll();
    this.cur = null;
    document.removeEventListener('visibilitychange', this.onVis);
    const a = voice();
    a.onended = null;
    a.onerror = null;
  }

  /* ---------- internals ---------- */
  private stopAll() {
    cancelAnimationFrame(this.raf);
    const a = voice();
    a.pause();
    this.cancelSpeech();
  }

  private cancelSpeech() {
    this.holdUntilSpoken = false;
    try {
      if ('speechSynthesis' in window) speechSynthesis.cancel();
    } catch {
      /* ignore */
    }
  }

  private set(p: Partial<EngineState>) {
    let changed = false;
    for (const k in p) {
      const key = k as keyof EngineState;
      if (this.state[key] !== p[key]) {
        changed = true;
        break;
      }
    }
    if (!changed) return;
    this.state = { ...this.state, ...p };
    this.onChange(this.state);
  }

  private loop = () => {
    cancelAnimationFrame(this.raf);
    const my = this.token;
    const f = () => {
      if (my !== this.token || !this.state.playing) return;
      let t = this.time();
      // Browser-voice fallback: wait at the end of a line until the voice has finished it.
      if (this.state.mode === 'virtual' && this.holdUntilSpoken && this.cur) {
        const l = this.cur.timing.lines[this.spoken];
        if (l && t > l.end) {
          t = l.end;
          this.vTime = t;
          this.vStart = performance.now();
        }
      }
      this.tick(t);
      if (this.state.mode === 'virtual' && t >= this.duration) return this.finish();
      this.raf = requestAnimationFrame(f);
    };
    this.raf = requestAnimationFrame(f);
  };

  private finish() {
    cancelAnimationFrame(this.raf);
    this.vTime = this.duration;
    this.cancelSpeech();
    this.set({ playing: false, ended: true, speaking: false, word: -1 });
  }

  private stepAt(t: number) {
    let s = 1; // the hook picture is visible from the very start

    for (const c of this.cur?.steps || []) if (c.t <= t + 0.02) s = c.step;
    return s;
  }

  private lineAt(t: number): { line: number; word: number } {
    const lines = this.cur?.timing.lines || [];
    let line = -1;
    for (let i = 0; i < lines.length; i++) if (lines[i].start <= t + 0.01) line = i;
    let word = -1;
    if (line >= 0) {
      const ws = lines[line].words;
      for (let i = 0; i < ws.length; i++) if (ws[i][0] <= t + 0.03) word = i;
      if (t > lines[line].end + 0.05) word = ws.length - 1; // keep last word lit in the pause
    }
    return { line, word };
  }

  private emitFrame(t: number) {
    const tm = this.cur?.timing;
    if (!tm) return;
    const { line } = this.lineAt(t);
    const l = tm.lines[line];
    const inLine = !!l && t <= l.end;
    let level = 0;
    if (inLine) {
      if (tm.env && this.state.mode === 'audio') level = Number(tm.env[Math.floor(t * 25)] || 0) / 9;
      else {
        // estimated: open/close on each word
        const w = l.words.find((x) => t >= x[0] && t <= x[1]);
        level = w ? 0.35 + 0.55 * Math.abs(Math.sin(((t - w[0]) / Math.max(0.12, w[1] - w[0])) * Math.PI * 1.6)) : 0;
      }
    }
    this.onFrame(t, this.state.playing ? level : 0, inLine ? l.s : null);
  }

  private tick(t: number) {
    if (!this.cur) return;
    const { line, word } = this.lineAt(t);
    const l = this.cur.timing.lines[line];
    const speaking = !!l && t <= l.end;
    this.set({ line, word, step: this.stepAt(t), speaking });
    this.emitFrame(t);
    // Browser voice fallback (only when there is no audio file)
    if (this.state.mode === 'virtual' && this.voiceOn && this.state.playing && line >= 0 && line !== this.spoken && speaking) {
      this.spoken = line;
      this.speak(this.cur.texts[line], l.s);
    }
  }

  private speak(text: string, s: 'T' | 'C') {
    if (!('speechSynthesis' in window)) return;
    try {
      const my = this.token;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const vs = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
      const pick = vs.find((v) => /IN/i.test(v.lang)) || vs[0];
      if (pick) u.voice = pick;
      u.lang = pick?.lang || 'en-IN';
      u.rate = Math.min(2, 1.02 * this.rate);
      u.pitch = s === 'T' ? 1.35 : 0.85;
      this.holdUntilSpoken = true;
      u.onend = u.onerror = () => {
        if (my === this.token) this.holdUntilSpoken = false;
      };
      speechSynthesis.speak(u);
    } catch {
      this.holdUntilSpoken = false;
    }
  }
}
