/* Service worker registration and per-unit offline audio. */
import { audioPath, type ReelTiming } from './content/reelText';

export function registerSW() {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;
  addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      /* offline support unavailable; the app still works online */
    });
  });
}

const indexCache = new Map<number, Promise<Set<string>>>();

/** Which reels of a unit have generated audio (public/audio/uN/index.json). */
export function audioIndex(unit: number): Promise<Set<string>> {
  let p = indexCache.get(unit);
  if (!p) {
    p = fetch(`audio/u${unit}/index.json`)
      .then((r) => (r.ok ? r.json() : { reels: [] }))
      .then((j: { reels: string[] }) => new Set(j.reels))
      .catch(() => new Set<string>());
    p.then((s) => {
      if (!s.size) indexCache.delete(unit); // retry later (e.g. when back online)
    });
    indexCache.set(unit, p);
  }
  return p;
}

export async function reelHasAudio(unit: number, index: number) {
  const s = await audioIndex(unit);
  return s.has(audioPath(unit, index).split('/').pop()!);
}

const timingCache = new Map<string, Promise<ReelTiming | null>>();
export function loadTiming(unit: number, index: number): Promise<ReelTiming | null> {
  const key = audioPath(unit, index);
  let p = timingCache.get(key);
  if (!p) {
    p = reelHasAudio(unit, index).then((has) =>
      has
        ? fetch(key + '.json')
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null)
        : null
    );
    p.then((t) => !t && timingCache.delete(key));
    timingCache.set(key, p);
  }
  return p;
}

async function unitUrls(unit: number): Promise<string[]> {
  const have = await audioIndex(unit);
  const urls = [`audio/u${unit}/index.json`];
  for (const r of have) urls.push(`audio/u${unit}/${r}.mp3`, `audio/u${unit}/${r}.json`);
  return urls;
}

function ask<T>(msg: object): Promise<T | null> {
  return new Promise((resolve) => {
    const ctl = navigator.serviceWorker?.controller;
    if (!ctl) return resolve(null);
    const ch = new MessageChannel();
    ch.port1.onmessage = (e) => resolve(e.data as T);
    ctl.postMessage(msg, [ch.port2]);
    setTimeout(() => resolve(null), 20000);
  });
}

/** Cache a unit's audio. Called when the unit is opened, or by "Save unit offline". */
export async function cacheUnitAudio(unit: number, _count?: number, onProgress?: (done: number, total: number) => void): Promise<boolean> {
  const ctl = navigator.serviceWorker?.controller;
  if (!ctl) return false;
  const urls = await unitUrls(unit);
  return new Promise((resolve) => {
    const ch = new MessageChannel();
    ch.port1.onmessage = (e) => {
      const { done, total, failed } = e.data;
      onProgress?.(done, total);
      if (done === total) resolve(failed === 0);
    };
    ctl.postMessage({ type: 'cache-unit', unit: 'u' + unit, urls }, [ch.port2]);
  });
}

export async function unitOfflineStatus(unit: number): Promise<{ have: number; total: number } | null> {
  const urls = await unitUrls(unit);
  return ask({ type: 'unit-status', unit: 'u' + unit, urls });
}

export const swActive = () => !!navigator.serviceWorker?.controller;
