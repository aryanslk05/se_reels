/* Soft original background music, generated in code (WebAudio). Ducks while someone speaks. */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let timer = 0;
let step = 0;
let on = false;
let ducked = false;

const BASE = 0.07; // music level with nobody speaking
const DUCK = 0.022; // level under speech
// A gentle I–vi–IV–V style loop (MIDI notes), original.
const CHORDS = [
  [57, 60, 64, 67],
  [55, 59, 62, 66],
  [53, 57, 60, 64],
  [55, 59, 62, 65],
];
const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

function ensure() {
  if (ctx) return ctx;
  const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!C) return null;
  ctx = new C();
  master = ctx.createGain();
  master.gain.value = 0;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 1800;
  master.connect(lp);
  lp.connect(ctx.destination);
  return ctx;
}

function note(freq: number, at: number, len: number, vol: number, type: OscillatorType) {
  if (!ctx || !master) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.linearRampToValueAtTime(vol, at + Math.min(0.4, len / 3));
  g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  o.connect(g);
  g.connect(master);
  o.start(at);
  o.stop(at + len + 0.05);
}

function bar() {
  if (!ctx) return;
  const t = ctx.currentTime + 0.05;
  const ch = CHORDS[step % CHORDS.length];
  // pad
  ch.forEach((n) => note(midi(n), t, 3.1, 0.05, 'sine'));
  note(midi(ch[0] - 12), t, 3.1, 0.07, 'triangle');
  // soft plucks
  [0, 0.75, 1.5, 2.25].forEach((d, i) => note(midi(ch[(i + step) % 4] + 12), t + d, 0.6, 0.025, 'triangle'));
  step++;
}

function level() {
  if (!ctx || !master) return;
  const target = on ? (ducked ? DUCK : BASE) : 0;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(target, ctx.currentTime, ducked ? 0.08 : 0.4);
}

export function unlockMusic() {
  const c = ensure();
  if (c && c.state === 'suspended') c.resume().catch(() => {});
}

export function musicPlay() {
  const c = ensure();
  if (!c) return;
  if (c.state === 'suspended') c.resume().catch(() => {});
  if (on) return;
  on = true;
  level();
  bar();
  timer = window.setInterval(bar, 3000);
}

export function musicStop() {
  if (!on) return;
  on = false;
  clearInterval(timer);
  level();
}

export function musicDuck(d: boolean) {
  if (d === ducked) return;
  ducked = d;
  level();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) musicStop();
});
